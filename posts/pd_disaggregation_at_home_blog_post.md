---
title: pd disaggregation at home
date: 2026-12-13
summary: hosting pd disaggregation at home (together with bottlenecks and showcases along the way)
---

### running prefill-decode disaggregation on two laptops at home

![alt text](/posts/post_five/pd_setup.png "setup")

Reading about prefill-decode disaggregation in large clusters is one thing; wiring it up across two laptops on a desk over a 1 Gbps Ethernet link is where every assumption gets tested immediately.

In this setup, prefill runs on Laptop B (RTX 4060, `:8010`), decode runs on Laptop A (RTX 3060, 6 GB VRAM, `:8020`), and an async proxy (`:8000`) sits in front coordinating `MooncakeConnector` KV handoffs for `Qwen/Qwen3-4B-AWQ`.

When a request hits `:8000`, the proxy first fires the prefill pass to `:8010` (`do_remote_decode=True`, `max_tokens=1`) while concurrently opening the decode stream to `:8020` (`do_remote_prefill=True`) with the remote bootstrap address and engine ID attached, letting prefill compute and decode registration overlap instead of serializing upfront.

In parallel, `MooncakeConnector` transfers the freshly computed FP8 KV blocks (`block_size=32`) over TCP across the 1 Gbps link while Laptop A's decode scheduler prepares active sequences under `FLASHINFER`.

Once the KV blocks land on `:8020`, the decode engine folds the transferred context into its active batch and streams tokens back through the proxy, shifting steady-state generation off the prefill GPU.

Most of the real work wasn't exotic kernel math—it was eliminating host bottlenecks, finding the real hardware ceilings, and building observability to actually see the pipeline bubbles.

1. stripping hot-path overhead out of the proxy


```

The smallest bugs always stall distributed pipelines first. An empty API key turning into a malformed `Authorization: Bearer ` header triggered `httpx.LocalProtocolError` mid-stream, while per-request access logs and stdout flushes added host jitter right on the critical path.

By disabling access logs (`access_log=False`), running `uvloop` + `httptools` with `OMP_NUM_THREADS=1`, and recording request milestones (`recv`, `prefill_done`, `first_chunk`, `done`) into an in-memory ring buffer (`collections.deque`) instead of printing to stdout, the proxy stays completely off the hot path.

```

2. unpinned OS scheduling beats tight CPU core pinning at concurrency 8


```

Pinning the decoder and proxy to narrow CPU slices via `taskset` looked clean on paper, but in practice it starved helper and I/O threads once 8 requests ran concurrently—pushing mean TPOT/ITL up to `17.45 ms`.

Letting `vLLM`, `MooncakeConnector` workers, and the async proxy schedule freely across all 16 logical CPUs (with `OMP_NUM_THREADS=1` to prevent OpenMP oversubscription) brought mean TPOT/ITL down to `12.52 ms` (`11.88 ms` median ITL) while completing 24 prompts (`832` input / `128` output tokens) in `24.51 s` (`117.48 tok/s` output throughput, vs `51.36 s` and `56.08 tok/s` on a single monolithic node).

```

3. decode admission gating trades TTFT against per-token latency


```

Adding `--max-decode-in-flight` to gate how many streams enter `:8020` simultaneously shifts the bottleneck rather than eliminating it. Capping decode in-flight at `4` trimmed wall time to `24.14 s` (`119.29 tok/s`) and pulled mean TTFT down to `5256.87 ms` (`4804.97 ms` median), whereas leaving gating uncapped (`0`) preserved lower steady-state decode latency (`12.52 ms` mean ITL, `17.46 ms` P99 ITL).

On a 6 GB RTX 3060, decode steps are strictly memory-bandwidth bound: extra semaphore handoffs add slight queue wait even when they cap peak batch contention.

```

4. building an interactive timeline to expose GPU bubbles


```

Aggregate averages hide when GPU B is sitting idle, when KV transfer is stretching across the 1 Gbps cable, and when GPU A is actively streaming. A static or auto-scrolling `matplotlib` plot kept yanking the viewport away whenever I tried to inspect earlier requests, so I built a lightweight Plotly timeline (`http://127.0.0.1:8765`) backed by the proxy's `/debug/timings` ring buffer.

Collapsing overlapping intervals onto `GPU B`, `KV Gap`, and `GPU A` lanes with explicit bubble blocks made the physical pipeline dynamics unmistakable: staggered request arrivals leave multi-second idle bubbles on prefill, while shipping `832`-token prompts over 1 Gbps Ethernet stretches the KV handoff span between prefill completion and first decode token.

```

5. separating TTFT levers from TPOT / ITL levers


```

Once the pipeline is visible, tuning stops being guesswork because prefill/transfer and decode hit completely different physical walls. TTFT improves when prefill batches cleanly (`--max-num-batched-tokens 4096`) and KV payload size stays compact (`--kv-cache-dtype fp8`), cutting serialization time across the 1 Gbps link.

TPOT and ITL on the decode laptop, meanwhile, depend on keeping total context tight (`--max-model-len 960`), preserving CUDA graphs with `FLASHINFER`, and avoiding unnecessary host synchronization so memory bandwidth goes straight into token generation.

```

Running disaggregated inference at home won't match NVLink or InfiniBand clusters, and plenty of late nights went into restarting hung workers and chasing subtle latency shifts. Still, watching the prefill bursts, KV transfer spans, and decode bubbles play out live across two laptops turned every systems paper about disaggregated serving into something tangible.

![alt text](/posts/post_five/bubble_timeline.png)