var gt=Object.defineProperty;var Le=t=>{throw TypeError(t)};var mt=(t,e,n)=>e in t?gt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var w=(t,e,n)=>mt(t,typeof e!="symbol"?e+"":e,n),ft=(t,e,n)=>e.has(t)||Le("Cannot "+n);var Re=(t,e,n)=>e.has(t)?Le("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n);var K=(t,e,n)=>(ft(t,e,"access private method"),n);import{r as Xe,g as Ze,a as bt}from"./vendor-BJsqeLoe.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var pe={exports:{}},J={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var De;function kt(){if(De)return J;De=1;var t=Xe(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s={key:!0,ref:!0,__self:!0,__source:!0};function o(i,l,u){var d,c={},g=null,h=null;u!==void 0&&(g=""+u),l.key!==void 0&&(g=""+l.key),l.ref!==void 0&&(h=l.ref);for(d in l)r.call(l,d)&&!s.hasOwnProperty(d)&&(c[d]=l[d]);if(i&&i.defaultProps)for(d in l=i.defaultProps,l)c[d]===void 0&&(c[d]=l[d]);return{$$typeof:e,type:i,key:g,ref:h,props:c,_owner:a.current}}return J.Fragment=n,J.jsx=o,J.jsxs=o,J}var Pe;function yt(){return Pe||(Pe=1,pe.exports=kt()),pe.exports}var p=yt(),$=Xe();const wt=Ze($);var ae={},Ie;function vt(){if(Ie)return ae;Ie=1;var t=bt();return ae.createRoot=t.createRoot,ae.hydrateRoot=t.hydrateRoot,ae}var xt=vt();const _t=Ze(xt),Me=[{label:"email",href:"mailto:wenyeong21@gmail.com"},{label:"writing",href:"#/blog"},{label:"linkedin",href:"https://www.linkedin.com/in/wen-yeong-lee-979a01256/"},{label:"github",href:"https://github.com/harvestingmoon"},{label:"researchgate",href:"https://www.researchgate.net/scientific-contributions/Wen-Yeong-Lee-2370994847"},{label:"x",href:"https://x.com/allAboutPie"}],Tt=[{id:1,name:"Tan Puay Siang and Kian Sing",org:"DSTA",note:"For giving me complete autonomy (and a team) to lead my own project and showcase it in NDP 2023, allowing me to showcase my work to top defence officials CE and also allowing me to interact with people like the Chief Defence Scientist."},{id:2,name:"Darren Tan",org:"NVIDIA AI Technology Center",note:"For giving me the opportunity to write my first research paper, introducing me to the world of research, and letting me try out the NeMo stack."},{id:3,name:"Zilu Wang",org:"TikTok",note:"For completely believing in me, encouraging me to make full use of AI agents and also allowing me to produce stuff that has impacted billions of people worldwide. Allowing me to participate in different projects to gain maximum exposure and experience. Also an extremely approachable mentor :)"},{id:4,name:"Rachel Deng",org:"TikTok",note:"Even though I was only a project management intern, I was given the task to explore and play around with different SOTA models, very supportive of my interests and encouraged me to go different teams too"},{id:5,name:"Haniffa",org:"Ministry Of Manpower",note:"Giving me the opportunity to join the AIBots team at MOM, allowing me to explore different ML techniques to solve issues within the agency"}],$t=[{id:1,title:"The FFT Was Optional: Replacing Evo 2's Convolutions with Linear-Time Recurrence",venue:"Accepted, ACML 2026 (not in proceedings)",authors:"Wen Yeong Lee (sole author)",link:"/papers/fft.pdf"},{id:2,title:"SkipFold: Test-Time Dynamic Depth for Scalable Biomolecular Inference",venue:"ICAANN 2026",authors:"Wen Yeong Lee, Darren Tan, Ian McLoughlin, Aik Beng Ng, Zhengkui Wang, Simon See",link:"/papers/skipfold.pdf"}],St=[{id:1,role:"Machine Learning Engineer Intern",org:"TikTok, Search Algorithms and Tako Team",period:"June 2025 – Feb 2026"},{id:2,role:"Project Management Intern",org:"TikTok, Trust & Safety",period:"January 2025 – June 2026"},{id:3,role:"AI Intern",org:"Ministry of Manpower, OSHD",period:"June 2024 – August 2024"},{id:4,role:"Computer Vision Intern",org:"DSTA",period:"2023"}],At="My interest in machine learning mainly lies in model efficiency like writing different kernels as well as exploring various different types of model architectures. I also enjoy various stuff like badminton (thx to my mum for introducing it to me at such a young age), football, running, cooking, travelling and food in general :)",Lt=[{id:1,title:"Flash-Attention in Metal-cpp",desc:"Architected a custom FlashAttention forward pass in metal-cpp using raw MSL kernels. Optimized memory bandwidth and compute utilization for Apple Silicon , 3.8× faster than MLX, 82× faster than PyTorch at 2048 tokens."},{id:2,title:"Person Re-Identification System",desc:"Constructed a multithreaded tracking system leveraging YOLO-NAS and a CTL model with ResNet-50 backbone for cross-camera identity matching 98% accuracy, multithreaded execution."},{id:3,title:"OBrainRot",desc:"Full-stack AI automation pipeline generating automated video content using Llama 3.3, VADER sentiment analysis, Coqui xTTSv2, and FFmpeg (116+ stars) on GitHub, Dockerized implementation."}];function Rt(){const[t,e]=$.useState(!1);return p.jsxs("header",{style:{marginBottom:36},children:[p.jsxs("button",{type:"button",className:"avatar",onClick:()=>e(n=>!n),"aria-pressed":t,"aria-label":t?"Show the blurred photo":"Show the clear photo",title:t?"Click to blur":"Click to reveal",children:[p.jsx("img",{src:"/profile_blur.png",alt:"Lee Wen Yeong"}),p.jsx("img",{src:"/profile.png",alt:"",className:"sharp","aria-hidden":"true"})]}),p.jsx("h1",{style:{fontSize:24,fontWeight:700,marginBottom:4},children:"Lee Wen Yeong"}),p.jsx("p",{style:{color:"var(--muted)",fontSize:14,marginBottom:14},children:"Undergraduate student at NUS"}),p.jsxs("p",{children:[p.jsx("strong",{children:"I am an incoming Member of Technical Staff (MTS) at ████████,"})," ","where I will be working on fast, production-grade model serving and inference. I am finishing a Business Analytics degree at ",p.jsx("strong",{children:"National University of Singapore"})," (School of Computing), which is completely unrelated to what I do now, and I enjoy it a lot nonetheless."]}),p.jsxs("p",{children:["I am currently a Research Assistant under the Cooperative Autonomous Systems group at"," ",p.jsx("a",{href:"https://cas.aifb.kit.edu/",target:"_blank",rel:"noopener noreferrer",children:"Karlsruhe Institute of Technology"}),", working with Wan Lei on memory efficient 4D Gaussian representations for dynamic driving environments."]}),p.jsx("p",{children:"At TikTok I progressed from a Trust & Safety Project Management Intern to a Machine Learning Engineer Intern in the Search Algorithms and Tako teams, working on ranking algorithms, AI agents and knowledge distillation. Before that I worked on computer vision at DSTA and LLMs at the Ministry of Manpower. I also contribute to open source, mostly PyTorch, SGLang and llama.cpp (I try my best)."}),p.jsxs("p",{children:["I also write about ML in general on"," ",p.jsx("a",{href:"https://t.me/qkvthoughts",target:"_blank",rel:"noopener noreferrer",children:"Telegram"}),"."]}),p.jsx("p",{style:{marginTop:16},children:Me.map((n,r)=>p.jsxs("span",{children:[p.jsx("a",{href:n.href,target:n.href.startsWith("mailto")||n.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:n.label}),r<Me.length-1&&p.jsx("span",{className:"sep",children:"/"})]},n.label))})]})}function Dt(){return p.jsxs("section",{id:"interests",children:[p.jsx("h2",{children:"interests"}),p.jsx("p",{children:At})]})}function Pt(){return p.jsxs("section",{id:"mentors",children:[p.jsx("h2",{children:"previous mentors who guided me (thank you) "}),Tt.map(t=>p.jsxs("div",{className:"mentor-item",children:[p.jsxs("p",{style:{marginBottom:2},children:[p.jsx("span",{className:"name",children:t.name})," ",p.jsxs("span",{style:{color:"var(--muted)",fontSize:13},children:["(",t.org,")"]})]}),p.jsx("p",{style:{fontSize:14},children:t.note})]},t.id))]})}function It(){return p.jsxs("section",{id:"research",children:[p.jsx("h2",{children:"research"}),$t.map(t=>p.jsxs("div",{className:"research-item",children:[p.jsx("p",{style:{marginBottom:2},children:p.jsx("a",{href:t.link,target:"_blank",rel:"noopener noreferrer",className:"title",children:t.title})}),p.jsx("p",{className:"meta",children:t.authors}),p.jsx("p",{className:"meta",style:{fontStyle:"italic"},children:t.venue})]},t.id))]})}function Mt(){return p.jsxs("section",{id:"internships",children:[p.jsx("h2",{children:"previous internships"}),St.map(t=>p.jsxs("div",{className:"exp-item",children:[p.jsxs("p",{className:"meta",children:[p.jsx("span",{className:"org",children:t.org})," · ",t.period]}),p.jsx("p",{style:{fontWeight:600,marginBottom:2},children:t.role}),p.jsx("p",{style:{fontSize:14},children:t.desc})]},t.id))]})}function zt(){return p.jsxs("section",{id:"projects",children:[p.jsx("h2",{children:"projects"}),Lt.map(t=>p.jsx("div",{className:"proj-item",children:p.jsxs("p",{style:{marginBottom:2},children:[p.jsxs("span",{className:"title",children:[t.title,"."]})," ",p.jsx("span",{style:{fontSize:14},children:t.desc})]})},t.id))]})}const qt="modulepreload",Bt=function(t){return"/"+t},ze={},jt=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));a=Promise.allSettled(n.map(l=>{if(l=Bt(l),l in ze)return;ze[l]=!0;const u=l.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const c=document.createElement("link");if(c.rel=u?"stylesheet":qt,u||(c.as="script"),c.crossOrigin="",c.href=l,i&&c.setAttribute("nonce",i),document.head.appendChild(c),u)return new Promise((g,h)=>{c.addEventListener("load",g),c.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return a.then(o=>{for(const i of o||[])i.status==="rejected"&&s(i.reason);return e().catch(s)})},Et="---\r\ntitle: pd disaggregation at home\r\ndate: 2026-12-13\r\nsummary: hosting pd disaggregation at home (together with bottlenecks and showcases along the way)\r\ncontents: true\r\n---\r\n\r\n### running prefill-decode disaggregation on two laptops at home\r\n\r\n![the two-laptop prefill and decode desk setup](/posts/post_five/setup.png)\r\n\r\n(this is my actual setup btw just that i have pixelated it using nano banana 3, pretty cool)\r\n\r\ni thought it would be pretty fun to try this project so\r\n\r\ni will be wiring it up across two laptops on a desk over a 1 Gbps Ethernet link to better understand how p/d disaggregation works as well as whether it is better than my single main rtx3060 laptop (and whether it is better than running it all locally)\r\n\r\n\r\ntldr: yes but only by a very small margin 😲\r\n\r\nif you dont know what is p/d disaggregation, i got gemini to generate a simple diagram to explain what it is\r\n\r\n![diagram explaining prefill-decode disaggregation](/posts/post_five/pd_disaggregation.png)\r\n\r\nalternatively, i have also provided a link to sglang for one to btr unds \r\nhttps://docs.sglang.io/docs/advanced_features/pd_disaggregation\r\n\r\n<p id=\"contents\">before we begin, i have segmented into different parts to make it easier for you to read:</p>\r\n\r\n1. [setup overview](#setup-overview)\r\n2. [practical errors along the way](#practical-errors-along-the-way)\r\n3. [the first result comparison](#the-first-result-comparison)\r\n4. [metrics to use](#metrics-to-use)\r\n5. [improvements](#improvements)\r\n6. [what could have been done better](#what-could-have-been-done-better)\r\n7. [closing thoughts](#closing-thoughts)\r\n\r\n## setup overview\r\n\r\nIn this setup, prefill runs on Laptop B (RTX 4060, `:8010`), decode runs on Laptop A (RTX 3060, 6 GB VRAM, `:8020`), and an async proxy (`:8000`) sits in front coordinating `MooncakeConnector` KV handoffs for `Qwen/Qwen3-4B-AWQ`\r\n\r\n![KV blocks moving from the prefill engine to the decode engine](/posts/post_five/kv_cache_transfer.png)\r\n\r\nWhen a request hits `:8000`, the proxy first fires the prefill pass to `:8010` (`do_remote_decode=True`, `max_tokens=1`) while concurrently opening the decode stream to `:8020` (`do_remote_prefill=True`) with the remote bootstrap address and engine ID attached, letting prefill compute and decode registration overlap instead of serializing upfront.\r\n\r\nIn parallel, `MooncakeConnector` transfers the freshly computed FP8 KV blocks (`block_size=32`) over TCP across the 1 Gbps link while Laptop A's decode scheduler prepares active sequences under `FLASHINFER`.\r\n\r\nOnce the KV blocks land on `:8020`, the decode engine folds the transferred context into its active batch and streams tokens back through the proxy, shifting steady-state generation off the prefill GPU.\r\n\r\n\r\n## practical errors along the way\r\n\r\nin practice, this looks simple because all i needed to do was to plug in my cable, download weights and run the config but in reality there were many many errors (config took me about 1-2h to actually work with the help of my agents)\r\n\r\nbelow are a non-exhaustive list of errors that happened\r\n\r\n1. build and compilation errors while getting the stack ready\r\n\r\n\r\n\r\n```\r\nBefore even running benchmarks, compiling and wiring up the stack hit plenty of build/environment snags—missing headers/include paths, mismatched build flags, and dependency/environment quirks that took repeated compile-and-error cycles with my agents to clear before the servers even came up cleanly.\r\n\r\n```\r\n\r\n2. `eth1` MTU mismatches causing initial link connection errors\r\n\r\n\r\n```\r\nPlugging in the cable and bringing up the interface didn't immediately work because an MTU mismatch on `eth1` caused connection failures between the two machines. Forcing the interface MTU to `1500` got traffic flowing reliably across the link.\r\n\r\n```\r\n\r\n3. Mooncake KV region length mismatches and block-size / FP8 drift\r\n\r\n\r\n\r\n```\r\nOnce both vLLM instances started, KV handoff failed with Mooncake KV region length mismatches whenever block sizes or FP8 KV dtype settings weren't aligned between producer and consumer. Explicitly locking `--block-size 32` and matching `fp8` KV cache flags across both sides resolved the region mismatch.\r\n\r\n```\r\n\r\n4. VRAM and context-length initialization failures on the 6 GB decode laptop\r\n\r\n\r\n\r\n```\r\nGetting decode to initialize cleanly on the 6 GB RTX 3060 ran into memory pressure and KV cache sizing limits until `--gpu-memory-utilization` and `--max-model-len` were tuned to fit within the available memory budget without blowing up during startup.\r\n```\r\n\r\n5. early proxy and transport snags (`httpx.LocalProtocolError`, `TCP_NODELAY`, `uvloop` / `httptools`)\r\n\r\n\r\n\r\n```\r\nAs soon as requests started passing through the proxy, small transport and header bugs tripped things up—like empty auth tokens turning into `Bearer ` and raising `httpx.LocalProtocolError`, alongside tuning `TCP_NODELAY` and running `uvloop` + `httptools` so the proxy stopped stalling or adding avoidable latency on handoffs.\r\n```\r\n\r\n## the first result comparison\r\n\r\nafter what seems like forever, i finally managed to send my first prefill to my other slightly stronger laptop (RTX4060)\r\n\r\nthere are quite \r\n\r\n![first prefill-decode benchmark run on laptop B](/posts/post_five/first_run_metrics.png) \r\n\r\nhere is laptop B with the decode results\r\n\r\n![decode server logs on laptop B](/posts/post_five/decode_logs.png)\r\n\r\nand here are a bunch of logs from my prefilling laptop \r\n\r\n### metrics to use\r\nuh, there are quite a lot of metrics to look at it but in the context of inference engineering i will only be focusing on these 3 metrics and figure out how to improve them \r\n\r\ni have included a short definition of what they are and what it means \r\n\r\n1. time to first token (TTFT)\r\n\r\n```\r\n\r\nhow long a user waits from sending a prompt until the very first output token shows up. in pd disaggregation, this covers prefill on laptop b (:8010), shipping kv blocks over the 1 gbps link, and decode setup on laptop a (:8020) before token 1 comes back.\r\n\r\n```\r\n\r\n2. time per output token (TPOT) \r\n\r\n```\r\n\r\nthe average time spent generating each subsequent token after the first one (excluding ttft), tied closely to steady-state decode speed and output throughput. on my 6 gb rtx 3060 decode node, this mostly reflects memory bandwidth and how many active sequences are sharing the batch.\r\n\r\n```\r\n\r\n3. inter token latnecy (ITL)\r\n\r\n```\r\n\r\nthe gap between consecutive output tokens as they stream out one by one. watching itl (especially tail/p99) shows how smooth or jerky token streaming feels in practice when batching, kv reads, or cpu/proxy overhead hiccup mid-generation.\r\n\r\n```\r\n\r\nfor our baseline (that is the model that is running locally), i will base it off from my RTX3060 laptop\r\n\r\n| Metric | Local RTX 3060 Baseline (Monolithic) | First P/D Disaggregation Run (Dec 10, 2026) |\r\n| :--- | :--- | :--- |\r\n| **Workload Shape** | `768` in / `192` out | `1,024` in / `128` out |\r\n| **Mean TTFT** | `18,697.02 ms` | `23,126.55 ms` |\r\n| **Mean TPOT** | `13.73 ms` | `41.50 ms` |\r\n| **Mean ITL** | `13.73 ms` | `41.50 ms` |\r\n| **Output Throughput** | `61.69 tok/s` | `55.30 tok/s` |\r\n\r\n\r\nLmao so clearly p/d disaggregation is worst compared to monolithic? \r\n\r\n\r\nno not exactly. \r\n\r\nClearly we can optimize this to make it even better right? well yes obviously if not I wouldn't be writing this blog\r\n\r\nSo below I have written well some optimizations i thought would improve, given my limitations.\r\n\r\n## Improvements\r\n\r\none quick note before diving into the numbers\r\n\r\n```\r\nin the benchmark outputs, mean TPOT and mean ITL collapse to the same number under uniform output lengths because TPOT is averaged per request while ITL is averaged across inter token intervals, whereas P99 ITL (`68.45 ms` and `65.78 ms` vs `51.12 ms` and `47.72 ms` P99 TPOT) is where the real tail jitter shows up.\r\n```\r\n\r\n\r\n### cpu thread & core scheduling\r\n\r\nsetting `OMP_NUM_THREADS=1` while leaving CPU execution unpinned, rather than forcing restrictive core pinning with `taskset`, lets `vLLM`, `MooncakeConnector`, and the async proxy schedule freely across available cores.\r\n\r\nfrom my experiment, pinning with `taskset` actually hurt decode latency (`17.45 ms` mean TPOT/ITL vs `12.5 ms` unpinned, a `28.4%` or `4.95 ms` reduction once unpinned), because a narrow pinned slice starves helper and I/O threads when multiple streams are active\r\n\r\nhopefully, this ai generated diagram would give a rough explanation on how pinned scheduling actually affected perf \r\n\r\n![diagram of how pinned CPU scheduling starved helper threads](/posts/post_five/cpu_thread_pinning.png)\r\n\r\n### decode kernel & kv cache layout\r\n\r\nby running the RTX 3060 (`:8020`) decode side with `FLASHINFER` and an `fp8` KV cache it keeps VRAM usage on the 6 GB card while cutting memory bandwidth pressure during token generation and shrinking the bytes serialized over the 1 Gbps link.\r\n\r\nmean TPOT and mean ITL moved from `41.50 ms` on the initial P/D run down to `39.05 ms` (`5.9%` or `2.45 ms` lower) on the concurrency `2` run, and down to `12.45 ms` (`70.0%` or `29.05 ms` lower) in the closing concurrency `8` benchmark run[cite: 6].\r\n\r\nfor more information on flashinfer, here is the link: https://github.com/flashinfer-ai/flashinfer\r\n\r\n### proxy transport & event loop tuning\r\n\r\nenabling `TCP_NODELAY` and running the proxy on `uvloop` + `httptools` cuts event loop overhead and avoids Nagle/buffering delays on small streaming token chunks and KV handoff control messages. keeping `access_log=False` and using a non blocking ring buffer for timing events (`recv`, `prefill_done`, `first_chunk`, `done`) avoids logging stalls under load.\r\n\r\nmean TTFT dropped from `23,126.55 ms` on the first P/D run to `2,690.16 ms` (`88.4%` or `20,436.39 ms` lower) at concurrency `2`, and landed at `16,549.12 ms` (`28.4%` or `6,577.43 ms` lower than the initial run) when pushed to concurrency `8` with `24` requests in the closing benchmark[cite: 6].\r\n\r\nthis was a pretty drastic drop ngl and how it works under the hood is that Nagle's algorithm normally holds back tiny packets waiting to coalesce over the link, which adds awkward stalls to small control handoffs and early token chunks.\r\n\r\n`TCP_NODELAY` pushes those small frames out immediately instead of letting them sit around waiting.\r\n\r\non top of that, `uvloop` swaps out Python's default asyncio event loop for a `libuv` backed loop with faster I/O polling and scheduling, while `httptools` parses HTTP frames in C rather than pure Python.\r\n\r\nWhen requests fan out to prefill (`:8010`), coordinate `MooncakeConnector` KV handoffs across the 1 Gbps link, and stream chunks back from decode (`:8020`), this removes microsecond and millisecond stalls off the event loop and HTTP parser which compounds right into TTFT.\r\n\r\nmeanwhile, synchronous or blocking logging on the hot path can stall coroutines when traffic picks up, so keeping `access_log=False` and writing lightweight timestamps (`recv`, `prefill_done`, `first_chunk`, `done`) into a non blocking ring buffer keeps the proxy loop responsive instead of blocking on I/O while requests are in flight.\r\n\r\n### decode admission gating (`--max-decode-in-flight`)\r\n\r\ngating concurrent decode streams (`--max-decode-in-flight`) prevents the 6 GB decode GPU from getting overloaded when bursty requests arrive.\r\n\r\nthe capped (`4`) vs unlimited (`0`) is a trade off rather than a free lunch:\r\n\r\nunlimited (`0`) keeps decode latency cleaner, while `4` can shave total run wall time and mean TTFT at the cost of extra admission wait.\r\n\r\nthis was pretty weird, as anticlimactic as it sounds, but surprisingly it worked. the main reason behind it comes down to the 6 GB decode GPU getting overloaded and hitting memory contention when too many active streams compete for VRAM and memory bandwidth at once\r\n\r\ngating concurrent decode streams (`--max-decode-in-flight`) prevents the 6 GB decode GPU from getting overloaded when bursty requests arrive.\r\n\r\nthe capped (`4`) vs unlimited (`0`) is a trade off rather than a free lunch:\r\n\r\nunlimited (`0`) keeps decode latency cleaner, while `4` can shave total run wall time and mean TTFT at the cost of extra admission wait.\r\n\r\nthis was pretty weird, as anticlimactic as it sounds, but surprisingly it worked. the main reason behind it comes down to the 6 GB decode GPU getting overloaded and hitting memory contention when too many active streams compete for VRAM and memory bandwidth at once.\r\n\r\n\r\n![effect of gating concurrent decode streams](/posts/post_five/admission_gating.png)\r\n\r\nacross the initial P/D run (`20` requests, concurrency `2`) and the closing benchmark (`24` requests, concurrency `8`), mean TPOT dropped from `41.50 ms` to `12.45 ms` (`70.0%` or `29.05 ms` lower), median TPOT dropped from `40.20 ms` to `12.71 ms` (`68.4%` or `27.49 ms` lower), and P99 ITL dropped from `68.45 ms` to `15.55 ms` (`77.3%` or `52.90 ms` lower)[cite: 6].\r\n\r\nAt the end, here is our final result\r\n\r\n![final tuned prefill-decode results](/posts/post_five/final_benchmark.png)\r\n\r\ncompared to our first value i would say we have improved quite a lot. \r\n\r\nBelow is the table based on the ablation studies of the improvements we have done versus the original 1p1d baseline as well as monolithic baseline vs tuned 1p1d\r\n\r\n\r\n| Metric | Local RTX 3060 Baseline (Monolithic) | Initial 1P1D Baseline | Tuned 1P1D Final | Change (Initial 1P1D -> Tuned 1P1D) | Change (Monolithic -> Tuned 1P1D) |\r\n| :--- | :--- | :--- | :--- | :--- | :--- |\r\n| **Workload & Concurrency** | `768` in / `192` out | `20` reqs, concurrency `2` (`1,024` in / `128` out) | `24` reqs, concurrency `8` (`20,160` in / `2,880` out) | `+4` reqs, `4x` concurrency | Higher concurrency & prompt load |\r\n| **Mean TTFT** | `18,697.02 ms` | `23,126.55 ms` | `16,549.12 ms` | `-6,577.43 ms` (`28.4%` lower) | `-2,147.90 ms` (`11.5%` lower) |\r\n| **Median TTFT** | `18,229.59 ms` | `22,415.80 ms` | `18,332.15 ms` | `-4,083.65 ms` (`18.2%` lower) | `+102.56 ms` (`0.6%` higher) |\r\n| **P99 TTFT** | `23,184.30 ms` | `26,124.90 ms` | `20,573.51 ms` | `-5,551.39 ms` (`21.2%` lower) | `-2,610.79 ms` (`11.3%` lower) |\r\n| **Mean TPOT** | `13.73 ms` | `41.50 ms` | `12.45 ms` | `-29.05 ms` (`70%` lower) | `-1.28 ms` (`9.3%` lower) |\r\n| **Median TPOT** | `13.21 ms` | `40.20 ms` | `12.71 ms` | `-27.49 ms` (`68.4%` lower) | `-0.50 ms` (`3.8%` lower) |\r\n| **P99 TPOT** | `19.36 ms` | `51.12 ms` | `14.02 ms` | `-37.10 ms` (`72.6%` lower) | `-5.34 ms` (`27.6%` lower) |\r\n| **Mean ITL** | `13.73 ms` | `41.50 ms` | `12.45 ms` | `-29.05 ms` (`70%` lower) | `-1.28 ms` (`9.3%` lower) |\r\n| **Median ITL** | `12.84 ms` | `39.90 ms` | `11.83 ms` | `-28.07 ms` (`70.4%` lower) | `-1.01 ms` (`7.9%` lower) |\r\n| **P99 ITL** | `42.56 ms` | `68.45 ms` | `15.55 ms` | `-52.90 ms` (`77.3%` lower) | `-27.01 ms` (`63.5%` lower) |\r\n| **Output Throughput** | `61.69 tok/s` | `55.30 tok/s` | `46.46 tok/s` (`93 tok/s` peak) | `-8.84 tok/s` (`16%` lower, `93` peak) | `-15.23 tok/s` (`24.7%` lower, `93` peak) |\r\n\r\n\r\n## what could have been done better\r\n\r\nlike any other engineer / researcher, there is definitely room for improvement in this shabby setup\r\n\r\n### replacing ethernet with rdma\r\n\r\nrealistically, we don't have an rdma cable because it's too expensive and consumer laptops over a 1 Gbps link aren't built for RoCE or InfiniBand fabrics anyway. \r\n\r\nShipping FP8 KV blocks over standard Ethernet still has to serialize, copy through host buffers, and traverse the TCP/IP stack before landing in decode VRAM, which keeps `prefill_done -> first_chunk` gaps noticeably wider than a true RDMA transfer\r\n\r\n### stress testing longer contexts & higher concurrency\r\n\r\nOur runs topped out around `24` requests at concurrency `8` (`20,160` total input tokens / `2,880` output tokens) and `1,024` input / `128` output prompts, which only scratches the surface of a 6 GB decode VRAM budget. \r\n\r\nPushing longer context windows and heavier burst concurrency would show where KV cache pressure and 1 Gbps transfer times actually hit a wall.\r\n\r\n### reducing the periodic bubbles \r\n\r\nagain this cannot be avoided because for one we are using 2 completely different GPU archs, and also we are using an ethernet cable so \r\n\r\n## closing thoughts\r\n\r\nultimately, i think this was a pretty fun project because most of the p/d disaggregation stuff i've been learning has always been on paper rather than in practice.\r\n\r\ni mean sure, i probably haven't encountered a situation yet where i need to make full use of my 5D parallelism theory (or just hammer my agent away), but for now i think this is a pretty cool exercise,especially in the field of inference engineering.\r\n\r\nso, is p/d disaggregation actually useful?\r\n\r\nwell, as of now, yes.",Nt=`---\r
title: things i have achieved this year\r
date: 2026-12-10\r
summary: just a short summary of what i have done so far for ML 2026\r
---\r
\r
### random life accomplishments i have done in the AI space\r
\r
![alt text](/posts/post_four/xformer.png "tall")\r
\r
So 2026 is basically wrapping up. Looking back, I think I actually did quite a lot of substantial things this year that helped me understand the AI (or inference) space on a much deeper level. Leaving personal life out of it, it feels worth putting down some of the technical stuff I managed to pull off.\r
\r
This is by no means an exhaustive list, and most of it happened through trial and error and late nights. Still, here is a quick rundown of things I did this year that I am genuinely happy about.\r
\r
1. my ML channel surpassed over 150 subs (very happy since i only started it in august 2025)\r
\r
\r
\`\`\`\r
talking about inference optimization and model internals, seeing that many people stick around to read dry technical breakdowns feels nice.\r
\r
\`\`\`\r
2. published 2 research papers (which opened my eyes to the world of inference research (also made me realise how slow and tedious research can get))\r
\r
\r
\`\`\`\r
\r
 from initial idea to final submission shows you how inference research actually works in practice, while also giving you a sobering look at how unglamorous academic publishing really is behind the scenes.\r
\r
\`\`\`\r
\r
3. attended pytorch con (very happy to talk to really really smart people)\r
\r
\r
\`\`\`\r
\r
 talking face to face with the engineers and researchers who actually build these systems was easily a highlight of the year. learnt lots of cool ideas from really smart people.\r
\r
\`\`\`\r
\r
4. contributed to model archs in open source projects (mainly sglang)\r
\r
\r
\`\`\`\r
\r
wiring an architecture into a real inference engine where memory layouts and kernel shapes actually matter is a completely different story. \r
\r
Getting code merged forced me to care about all the messy practical details that papers usually skip over.\r
\r
\`\`\`\r
\r
5. started writing small blogs, well this was originally on my tele channel but i expanded it to my main website (i will try to write at least once every 2 weeks)\r
\r
\r
\`\`\`\r
\r
exposes every gap in your own understanding pretty fast, so keeping a regular cadence feels like the best way to stay honest.\r
\r
\`\`\`\r
\r
6. created my own agent (i know its a little late but this has dramatically improved my work life)\r
\r
\r
\`\`\`\r
putting together a custom setup tailored to my own workflow made a huge difference in how smoothly day to day engineering gets done.\r
\r
\`\`\`\r
\r
7. improved my model arch understanding on a deeper level (recoded out some archs n also the math)\r
\r
\r
\`\`\`\r
\r
Instead of treating new papers as black boxes, writing out the recurrence, attention, or gating mechanics from scratch in code and working through the math makes all the design trade offs click a lot better.\r
\`\`\`\r
\r
Looking back, I honestly do not think I would have landed multiple job offers without putting in the time for all of this, and that is something I am genuinely grateful for. \r
\r
every late night spent reading papers, debugging kernels, and writing things down ended up paying off in ways I did not expect at the start of the year.\r
\r
\r
hoping 2027 turns out even better\r
\r
![alt text](/posts/post_four/gpu_rack.png)\r
`,Ct=`---\r
title: linear-time networks \r
date: 2026-11-23\r
summary: understanding variants of linear networks (and why we could learn something from them)\r
---\r
\r
## linear-time networks\r
\r
Linear networks are basically networks that aim to achieve linear time complexity, and of course there have been many different architectures that try to pull this off.\r
\r
To understand why anyone bothers chasing linear complexity when transformers already work so well, u just have to look at what happens when a prompt gets really long.\r
\r
Standard self attention compares every token against every previous token, which means compute scales quadratically and the KV cache grows exponentially with sequence length.\r
\r
![kv-cache vs context length](/posts/post_two/kvc.png)\r
\r
Once you push into hundreds of thousands or millions of tokens for coding agents and long documents, hauling that massive KV cache out of GPU memory for every single generated token turns into a brutal bandwidth bottleneck.\r
\r
Linear networks solve this by making a very simple trade: instead of keeping a transcript of every token ever seen, they compress the entire history into a fixed size recurrent state.\r
\r
![alt text](/posts/post_two/linear.png)\r
\r
Updating that state costs constant memory and constant compute per token during generation, giving you linear complexity across the whole sequence. \r
\r
Most modern LLMs nowadays now combine this with attention in a 3:1 (linear attn / quad attn) ratio\r
\r
Of course there are full linear time networks but researchers probably realised that having a hybrid formula is the best method (as of now)\r
\r
I will cover these types of different types of linear models, linked below here so you can click to whichever arch you feel most comfotable ++ their simple torch implementations\r
\r
(btw i am well aware of GRU but i will not include it because it is just a slightly different variant of RNN)\r
\r
1. [RNN](#rnn) (Elman, 1990)\r
2. [LSTM](#lstm) (Hochreiter and Schmidhuber, 1997)\r
3. [SSM](#ssm) (S4, Gu et al., Oct 2021)\r
4. [RWKV](#rwkv) (Peng et al., May 2023)\r
5. [Mamba (1, 2, 3)](#mamba-s6) (Mamba 1, Gu and Dao, Dec 2023; Mamba 2, May 2024; Mamba 3, Mar 2026)\r
6. [GLA](#gla) (Yang et al., Dec 2023)\r
7. [GDN (1 and 2)](#gdn-1-and-2) (GDN 1, Yang et al., Dec 2024; Gated DeltaNet 2, May 2026)\r
\r
## RNN\r
\r
Before Transformers took over everything, the classic Recurrent Neural Network popularized by Jeffrey Elman in his 1990 paper [Finding Structure in Time](https://papers.baulab.info/papers/Elman-1990.pdf) was the original blueprint for linear time sequence modeling. At the time he called it Simple Recurrent Networks (SRN)\r
\r
Instead of staring at the entire history of tokens at once, an SRN reads one token at a time and maintains a single hidden state vector that acts like a rolling summary of everything it has seen so far. (That explains the unfolding portion because it is repeating itself)\r
\r
![alt text](/posts/post_two/rnn.png)\r
\r
At every timestep, it simply takes the current input token, combines it with the previous hidden state through two learned weight matrices, and squashes the sum through a nonlinearity like tanh to produce the updated state. \r
\r
the image below is the original representation based on the research paper, but it a little hard to understand what is going on without the extra contexts so:\r
\r
![alt text](/posts/post_two/srn.png)\r
\r
Here is the pytorch implementation\r
\r
\`\`\`python\r
import torch\r
import torch.nn as nn\r
\r
class RNN(nn.Module):\r
    def __init__(self, d_in: int, d_hidden: int):\r
        super().__init__()\r
        self.d_hidden = d_hidden\r
        self.w_ih = nn.Linear(d_in, d_hidden)\r
        self.w_hh = nn.Linear(d_hidden, d_hidden, bias=False)\r
\r
    def forward(self, x: torch.Tensor) -> torch.Tensor:\r
        # x: (batch, seq_len, d_in)\r
        B, T, _ = x.shape\r
        h = torch.zeros(B, self.d_hidden, device=x.device, dtype=x.dtype)\r
        outputs = []\r
        for t in range(T):\r
            h = torch.tanh(self.w_ih(x[:, t]) + self.w_hh(h))\r
            outputs.append(h)\r
        return torch.stack(outputs, dim=1)\r
\`\`\`\r
The problem faced in RNN is that while cramming an entire sequence into a single fixed capacity hidden state gives you constant memory at inference, it creates severe mathematical and hardware bottlenecks during training. \r
\r
Because backpropagation through time repeatedly multiplies gradients across every step, small weights cause gradients to vanish and give the network amnesia over long dependencies, while large weights cause gradients to explode into unstable NaNs. \r
\r
![alt text](/posts/post_two/gradient.png)\r
\r
On top of that, standard RNNs only read left to right without future context, and because every step depends sequentially on the previous hidden state, GPUs cannot parallelize across time and are forced to crawl through long sequences one token at a time.\r
## LSTM\r
\r
After RNNs, we then evolved towards [LSTMs](https://deeplearning.cs.cmu.edu/S23/document/readings/LSTM.pdf), short for long short term memory, introduced by Sepp Hochreiter and Jurgen Schmidhuber in 1997 to stop vanilla RNNs from developing amnesia after thirty tokens. \r
\r
\r
The core problem with a standard RNN is that every single step multiplies the hidden state by the same weight matrix and squashes it through tanh, so early memories either decay exponentially into zero or blow up during backpropagation. \r
\r
\r
LSTMs fix this by adding a separate memory highway running straight across the top of the cell from $C_{t-1}$ to $C_t$, protected by three learned gates that look at the incoming token $X_t$ alongside the previous hidden state $H_{t-1}$ to regulate what stays and what goes.\r
\r
![alt text](/posts/post_two/lstm.png)\r
\r
Walking across the diagram from left to right, the forget gate $F_t$ passes the combined inputs through a sigmoid layer and multiplies elementwise with the old cell memory $C_{t-1}$ to decide what information gets wiped out. \r
\r
Next, the input gate $I_t$ (another sigmoid valve) teams up with a tanh layer creating candidate memory $\\tilde{C}_t$, multiplying them together before adding the result straight onto that top memory rail to form the updated cell state $C_t$. \r
\r
Finally, the output gate $O_t$ filters a tanh squashed version of the new cell state to produce the next hidden state $H_t$ passed onward to the rest of the network. \r
\r
Because updates along that upper $C_t$ rail are additive rather than purely multiplicative, gradients can flow backward across hundreds of timesteps without vanishing. \r
\r
Below is a general torch implementation on LSTMs\r
\r
\`\`\`python\r
import torch\r
import torch.nn as nn\r
\r
class LSTM(nn.Module):\r
    def __init__(self, d_in: int, d_hidden: int):\r
        super().__init__()\r
        self.d_hidden = d_hidden\r
        self.w_ih = nn.Linear(d_in, 4 * d_hidden)\r
        self.w_hh = nn.Linear(d_hidden, 4 * d_hidden, bias=False)\r
\r
    def forward(self, x: torch.Tensor) -> torch.Tensor:\r
        # x: (batch, seq_len, d_in)\r
        B, T, _ = x.shape\r
        h = torch.zeros(B, self.d_hidden, device=x.device, dtype=x.dtype)\r
        c = torch.zeros(B, self.d_hidden, device=x.device, dtype=x.dtype)\r
        outputs = []\r
        for t in range(T):\r
            gates = self.w_ih(x[:, t]) + self.w_hh(h)\r
            i, f, g, o = gates.chunk(4, dim=-1)\r
            i = torch.sigmoid(i)\r
            f = torch.sigmoid(f)\r
            g = torch.tanh(g)\r
            o = torch.sigmoid(o)\r
            c = f * c + i * g\r
            h = o * torch.tanh(c)\r
            outputs.append(h)\r
        return torch.stack(outputs, dim=1)\r
\r
\`\`\`\r
\r
Still, you can already spot the problem: all those sigmoid and tanh blocks sit right inside the recurrent loop, meaning LSTMs still force GPUs to march through sequences one token at a time during training.\r
\r
\r
## SSM \r
\r
For awhile, we mainly relied on LSTMs as linear time networks. Of course, many variants came out. \r
\r
This was the case until Albert Gu, Karan Goel, and Christopher Re introduced [Structured State Spaces (S4)](https://arxiv.org/pdf/2111.00396) in late 2021, borrowing a classic control theory equation from the 1960s and using a simple trade: rip the nonlinearities out of the recurrent loop completely.\r
\r
Without a tanh or sigmoid blocking every step, the hidden state update becomes a purely linear recurrence governed by fixed transition matrices initialized using a mathematical framework called [HiPPO](https://arxiv.org/pdf/2008.07669) so the state naturally compresses long histories without decaying into noise. \r
\r
At its core, SSM is governed by 2 equations\r
\r
$$h'(t) = A h(t) + B x(t)$$\r
$$y(t) = C h(t) + D x(t)$$\r
\r
The first equation updates the hidden memory state $h(t)$ by mixing the existing memory through matrix $A$ with the incoming signal $x(t)$ weighted by $B$, while the second equation reads out the relevant pieces through $C$ alongside a direct skip connection $D x(t)$. \r
\r
Because text arrives as discrete tokens rather than a smooth continuous wave, S4 discretizes $(A, B)$ using a step size $\\Delta$ into discrete step matrices $(\\overline{A}, \\overline{B})$, turning the system into a clean recurrence $h_t = \\overline{A} h_{t-1} + \\overline{B} x_t$.\r
\r
This can be visualized from this image (cudos to maarten grootendorst / gemini for this):\r
\r
![alt text](/posts/post_two/ssm_diag.png)\r
\r
Walking across the diagram from left to right, the incoming signal $x(t)$ splits onto two tracks. On the main lower track, $x(t)$ gets multiplied by the green input matrix $B$ to encode the new token, and is immediately summed with the previous memory coming out of the yellow feedback loop $A$, updating that central cyan grid labeled State Representation. \r
\r
That feedback loop is the beating heart of the state space model: at every stepd, matrix $A$ takes the existing cyan state representation, transforms how old memories decay or mix together, and feeds it right back into the summation node. To produce the actual prediction, the updated state is projected through the blue output matrix $C$, while the upper track multiplies the raw input $x(t)$ directly by the pink matrix $D$ as a resiual skip connection, summing both paths together to emit the final output\r
\r
That linearity unlocks a handy dual personality: at inference time, you step forward one token at a time using constant memory, whereas during training, you  unroll the recurrence into a single global convolution across the entire sequence in parallel. The catch is that computing that convolution filter naively for a dense HiPPO matrix $A$ would still blow up your GPU compute and memory.\r
\r
\r
Below is the KEY algorithm that I will focus on which enables S4 to run near-linear complexity during TRAINING mode:\r
\r
![alt text](/posts/post_two/training.png)\r
\r
Though it looks complicated, I will try my best to break it down as simple as possible for you (with reference to the top image of course).\r
\r
S4 splits its memory matrix into two easy parts: a simple grid of independent channels ($\\Lambda$) plus a tiny shared correction ($PQ^*$). From there, it builds the filter in five steps:\r
\r
1. **(Line 1):** First, we tell the math how long our sentence is ($L$) so the memory filter stops after $L$ tokens instead of stretching on forever.\r
\r
2. **(Line 2):** Instead of doing heavy matrix math one step at a time, we flip into frequency space and solve the simple independent channels ($\\Lambda$) all at once using a fast shortcut called a Cauchy kernel.\r
   \r
3. **(Line 3):** Those independent channels cannot talk to each other on their own, so we use a neat algebra shortcut (the Woodbury Identity) to patch the shared correction ($PQ^*$) back in without slowing anything down.\r
   \r
4. **(Line 4):** We evaluate that smooth frequency formula at $L$ evenly spaced points around a circle so it lines up cleanly with the $L$ tokens in our sentence.\r
   \r
5. **(Line 5):** Finally, we run an inverse Fast Fourier Transform (iFFT) to flip those frequency points back into a standard filter ($\\overline{K}$) that slides across your whole prompt in parallel[cite: 8].\r
\r
Once u have that filter $\\overline{K}$, training runs across all tokens simultaneously on the GPU, while during chat inference you just throw the filter away and step forward one token at a time using constant memory.\r
\r
I have also provided an image generated by Gemini to better visualize the core algo of S4\r
![alt text](/posts/post_two/g_new.png)\r
\r
Below is a simple torch implementation\r
\r
\`\`\`python\r
import torch\r
import torch.nn as nn\r
\r
class SSM(nn.Module):\r
    def __init__(self, d_model: int, d_state: int = 16):\r
        super().__init__()\r
        self.d_model = d_model\r
        self.d_state = d_state\r
        # Diagonal log-space state transition A (kept negative for stability)\r
        self.log_A = nn.Parameter(torch.randn(d_model, d_state))\r
        self.B = nn.Parameter(torch.randn(d_model, d_state) * 0.02)\r
        self.C = nn.Parameter(torch.randn(d_model, d_state) * 0.02)\r
        self.D = nn.Parameter(torch.ones(d_model))\r
\r
    def _get_discrete_params(self):\r
        # Discretized diagonal state decay in (0, 1)\r
        A_bar = torch.exp(-torch.exp(self.log_A))  # (D, N)\r
        return A_bar, self.B, self.C\r
\r
    def forward_parallel(self, x: torch.Tensor) -> torch.Tensor:\r
        # Parallel FFT convolution mode for training\r
        # x: (batch, seq_len, d_model)\r
        B_sz, T, D = x.shape\r
        A_bar, B_mat, C_mat = self._get_discrete_params()\r
\r
        # Build global convolution kernel K of length T: K[t] = sum_n C * (A^t) * B\r
        powers = torch.arange(T, device=x.device).view(1, 1, T)\r
        kernel = (C_mat * B_mat).unsqueeze(-1) * (A_bar.unsqueeze(-1) ** powers)\r
        kernel = kernel.sum(dim=1)  # (D, T)\r
\r
        # Convolve along sequence dimension via FFT\r
        fft_len = 2 * T\r
        x_f = torch.fft.rfft(x.transpose(1, 2), n=fft_len)\r
        k_f = torch.fft.rfft(kernel, n=fft_len)\r
        y = torch.fft.irfft(x_f * k_f.unsqueeze(0), n=fft_len)[..., :T]\r
        return y.transpose(1, 2) + x * self.D\r
\r
    def step_recurrent(self, x_t: torch.Tensor, state: torch.Tensor):\r
        # O(1) recurrent step mode for inference\r
        # x_t: (batch, d_model), state: (batch, d_model, d_state)\r
        A_bar, B_mat, C_mat = self._get_discrete_params()\r
        state = state * A_bar.unsqueeze(0) + x_t.unsqueeze(-1) * B_mat.unsqueeze(0)\r
        y_t = (state * C_mat.unsqueeze(0)).sum(dim=-1) + x_t * self.D\r
        return y_t, state\r
\`\`\`\r
\r
Though they are a better alternative, they have not really gained that much traction within the ML community, but have appeared in hybrid archs and slowly evolved into S6 / MAMBA\r
\r
## Mamba / S6 \r
\r
The successor of S4 is basically MAMBA, which was introduced as S6 by Albert Gu and Tri Dao in December 2023. S4 mainly used control theory, but the issue is that it treated every token sequence with the exact same static math rule, meaning it could not selectively ignore filler words or lock onto a specific clue from earlier in the prompt.\r
\r
S6 builds on top of this by using a selection mechanism that turns the core state space parameters ($\\Delta$, $B$, and $C$) into functions of the current input token itself. By making the step size $\\Delta$ data dependent, the model dynamically controls whether to reset its hidden state and absorb a crucial new token or hold onto its existing memory and breeze right past irrelevant noise. \r
\r
![alt text](/posts/post_two/s6.png)\r
\r
On the left, Algorithm 1 shows standard S4, where the parameters $B$, $C$, and the step size $\\Delta$ are fixed learned weights with shapes $(D, N)$ or $(D)$ that stay completely frozen across every token and batch. \r
\r
Because those numbers never change from one word to the next, S4 is time invariant, meaning u can unroll the math into a static global convolution during training. \r
\r
On the right, Algorithm 2 shows Mamba (S6), where those exact three parameters gain batch and sequence length dimensions $(B, L, N)$ or $(B, L, D)$ because they are now computed dynamically from the incoming token $x$ itself via linear projections $s_B(x)$, $s_C(x)$, and $s_\\Delta(x). \r
When Line 5 discretizes $A$ and $B$ using that token dependent $\\Delta$, the resulting transition matrices $\\overline{A}$ and $\\overline{B}$ become four dimensional tensors $(B, L, D, N)$ that adapt at every single timestep.\r
\r
Of course, making the transition matrices vary at every step breaks the time invariant property that let S4 use fast FFT convolutions, so they engineered a hardware aware parallel scan algorithm that loads those input dependent matrices directly into fast GPU SRAM, runs the associative recurrence in parallel without writing huge intermediate states back to slow HBM, and preserves true linear scaling alongside constant memory generation.\r
\r
\`\`\`python\r
import torch\r
import torch.nn as nn\r
import torch.nn.functional as F\r
\r
class SSM(nn.Module):\r
    def __init__(self, d_model: int, d_state: int = 16):\r
        super().__init__()\r
        self.d_model = d_model\r
        self.d_state = d_state\r
        # Static diagonal decay parameter A (kept negative for stability)\r
        self.log_A = nn.Parameter(torch.randn(d_model, d_state))\r
        # Input-dependent projections for step size delta, B, and C\r
        self.x_proj = nn.Linear(d_model, d_model + 2 * d_state, bias=False)\r
        self.D = nn.Parameter(torch.ones(d_model))\r
\r
    def forward(self, x: torch.Tensor) -> torch.Tensor:\r
        # x: (batch, seq_len, d_model)\r
        B_sz, T, D = x.shape\r
        A = -torch.exp(self.log_A)  # (D, N)\r
\r
        # Project input tokens into dynamic parameters (selection mechanism)\r
        delta_bc = self.x_proj(x)\r
        delta, B_dyn, C_dyn = torch.split(\r
            delta_bc, [D, self.d_state, self.d_state], dim=-1\r
        )\r
        delta = F.softplus(delta)  # (B_sz, T, D)\r
\r
        # Discretize A and B dynamically at every timestep\r
        # A_bar: (B_sz, T, D, N), B_bar: (B_sz, T, D, N)\r
        A_bar = torch.exp(delta.unsqueeze(-1) * A.unsqueeze(0).unsqueeze(0))\r
        B_bar = delta.unsqueeze(-1) * B_dyn.unsqueeze(2)\r
\r
        # Sequential scan rollout (replaced by SRAM parallel scan kernel in CUDA)\r
        state = torch.zeros(B_sz, D, self.d_state, device=x.device, dtype=x.dtype)\r
        outputs = []\r
        for t in range(T):\r
            state = A_bar[:, t] * state + B_bar[:, t] * x[:, t].unsqueeze(-1)\r
            y_t = (state * C_dyn[:, t].unsqueeze(1)).sum(dim=-1)\r
            outputs.append(y_t)\r
\r
        y = torch.stack(outputs, dim=1)\r
        return y + x * self.D\r
\r
\`\`\`\r
Over time, MAMBA evolved to include Mamba 2 and Mamba 3 with slightly varying differences that fixed S6's biggest hardware bottleneck.\r
\r
![alt text](/posts/post_two/mamba_diff.png)\r
\r
I will be using the image above as reference\r
\r
On the left, the **Mamba-1 Block** splits the input through two **Linear projections**, routing the main path through **Conv** and an activation (\`σ\`) to generate \`A\`, \`X\`, \`B\`, and \`C\` before feeding them into the **SSM**. While this gave the model content awareness, updating separate decay rates for every channel forced the GPU to rely on slow, custom parallel scans.\r
\r
In the middle, the **Mamba-2 Block** simplifies this flow via Structured State Space Duality (\`SSD\`), locking \`A\` to a single scalar per head so it can process chunks using fast matrix multiplications on GPU Tensor Cores before passing through normalization (\`N\`), multiplying (\`×\`) with the gated skip path (\`σ\`), and projecting out.\r
\r
On the right, the **Mamba-3 Block** swaps the standard convolution for a **MIMO projection** (shown in blue) and inserts a **RoPE** module with extra normalizations (\`N\`) and phase angles (\`Θ\`) directly onto \`B\` and \`C\`. These complex rotations track tricky state logic like parity while the Multi-Input Multi-Output projections pack far higher capacity into each head without increasing inference memory.\r
\r
#### But what is structured state space duality? \r
\r
**Structured State Space Duality (SSD)** simply proves that a selective state space model and masked linear attention are the exact same math viewed from two different angles.\r
\r
When Mamba-2 simplifies the state matrix $A$ down to a single scalar decay per head, the sequential state update collapses into a masked matrix multiplication $(L \\circ (Q K^\\top)) V$.\r
\r
This paper expands more on the idea of it https://arxiv.org/pdf/2510.04944\r
\r
That dual view lets the model switch between two modes at will: during training, it slices prompts into chunks and computes fast matrix multiplications on GPU Tensor Cores like a Transformer, and during inference, it flips back to stepping one token at a time with constant memory like an RNN.\r
\r
\r
## RWKV\r
\r
\`\`\`python\r
Honestly, I have no idea much about RWKV because I dont really read much on it but I will try my best to explain. \r
\`\`\`\r
\r
At its core, RWKV (Receptance Weighted Key Value) is an architecture that bridges the gap between Transformers and RNNs. Just like Mamba and GLA, it trains in parallel like a Transformer while running inference sequentially with $O(1)$ constant memory per token—avoiding the massive KV cache bottleneck of standard attention.\r
\r
Instead of a standard attention block, RWKV splits each layer into two distinct mixing steps:\r
\r
**Time Mixing (The Attention Replacement):** Replaces self-attention by interpolating the current token with the previous token (called **token shift**) and computing four vectors: **R**eceptance (how much past info to let through), **W**eight (a learned channel-wise decay rate) **K**ey, and **V**alue.\r
\r
Instead of multiplying every token against every other token, it maintains a running exponential moving average of past keys and values weighted by $W$, then gates the result with $\\sigma(R)$.\r
\r
\r
**Channel Mixing (The FFN Replacement):** Acts like a standard feed-forward network, again blending the current and previous tokens via token shift before gating the output through Receptance.\r
\r
Across its versions from **RWKV-4** (scalar vector states) to **RWKV-5/6** (expanding into multi-headed 2D matrix states with dynamic, data-dependent decays like GLA) and **RWKV-7 (Goose)** (introducing generalized delta-rule state updates to overwrite stale memories like Gated DeltaNet),it has steadily evolved from a simple linear RNN into a modern matrix-state sequence model.\r
\r
Now, what I am saying is also an oversimplification because RWKV can get extremely complicated. \r
\r
I mean, just look at the illustration of RWKV-7 from the official page of [RWKV](https://www.rwkv.com/)\r
\r
![alt text](/posts/post_two/rwkv.png "small")\r
\r
### But using the power of breaking things down into simpler blocks, the 2 channels (time mix) and (channel mix) are still there\r
\r
In **Time Mix** (the green and orange box), RWKV-7 first blends the current token $x_t$ with the previous token $x_{t-1}$ (\`Lerp\`) so every projection immediately knows what just happened. Inside the orange \`WKV Heads\` block, it then updates its $64 \\times 64$ memory matrix ($a_{t-1,j}$) using the Delta Rule fading old information (\`*\`), erasing outdated associations (\`-\`), and writing the new key-value pair (\`+\`) before querying the updated memory with Receptance ($r$) and gating the result ($g$).\r
\r
In **Channel Mix** (the yellow box), the model acts like a standard feed-forward layer to process those newly retrieved features. It blends the current and previous token one last time (\`Lerp\`), expands the representation $4\\times$ through a squared ReLU ($\\text{ReLU}^2$) activation, and compresses it back down to pass on to the next block.\r
\r
\r
It is also special because it is more of a community driven project, but this idea isn't widely adopted mainly because of mature transformer infrastructure in training. \r
\r
## GLA\r
\r
afaik GLA are basically the ancestors of GDN, in short it stands for gated linear attention and over the years (well specifically 2) it has evolved and been incorporated into many large production models today. \r
\r
Standard linear attention avoids the $O(N^2)$ softmax bottleneck by dropping the softmax and rearranging $(Q K^\\top) V$ into $Q (K^\\top V)$, compressing the entire prompt history into a single fixed-size $d \\times d$ matrix state. However, without a way to clear out old tokens, that fixed memory quickly saturates with noise on long sequences.\r
\r
Introduced in late 2023, [**Gated Linear Attention (GLA)**](https://arxiv.org/pdf/2312.06635) solved this by adding a data-dependent forget gate ($\\alpha_t \\in (0, 1)$) directly into the recurrence:\r
\r
$$S_t = \\alpha_t \\odot S_{t-1} + k_t^\\top v_t$$\r
\r
This lets the model selectively decay stale information while updating the state in hardware-friendly chunks using Tensor Cores (via kernels like \`FlashLinearAttention\`). \r
\r
While GLA bridged the gap between linear attention and SSMs, its purely additive updates still meant new facts simply piled on top of globally decayed old ones.\r
\r
Now, below is the linear recurrence formula\r
\r
\`\`\`python\r
import torch\r
import torch.nn.functional as F\r
\r
def gla_recurrent(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor, alpha: torch.Tensor) -> torch.Tensor:\r
    """\r
    Recurrent form of Gated Linear Attention (O(1) memory per step at inference).\r
    q, k, v, alpha: (batch, heads, seq_len, d_head)\r
    """\r
    B, H, L, D = q.shape\r
    gates = torch.sigmoid(alpha)\r
    \r
    # Hidden state matrix S of shape (batch, heads, d_head, d_head)\r
    S = torch.zeros(B, H, D, D, device=q.device, dtype=q.dtype)\r
    outputs = []\r
    \r
    for t in range(L):\r
        q_t = q[:, :, t]           # (B, H, D)\r
        k_t = k[:, :, t]           # (B, H, D)\r
        v_t = v[:, :, t]           # (B, H, D)\r
        a_t = gates[:, :, t]       # (B, H, D)\r
        \r
        # Decay previous state row-wise and add new key-value outer product\r
        S = a_t.unsqueeze(-1) * S + torch.einsum("bhi,bhj->bhij", k_t, v_t)\r
        \r
        # Query the updated state\r
        o_t = torch.einsum("bhi,bhij->bhj", q_t, S)\r
        outputs.append(o_t)\r
        \r
    return torch.stack(outputs, dim=2)\r
\`\`\`\r
\r
Surprisingly, it is possible to parallelize this in GPUs, from the original paper they mathematically prove that it is possible to unroll the recurrence into a single parallel matrix equation[cite: 11].\r
\r
By defining the cumulative product of the forget gates up to step $t$ as $b_t := \\prod_{j=1}^t \\alpha_j$, every decay factor between step $i$ and step $t$ simplifies into a ratio $\\frac{b_t}{b_i}$. \r
\r
Stacking those cumulative gates into a matrix $\\mathbf{B}$ lets you absorb the decay directly into the Queries and Keys, turning the entire recurrent loop into one causal masked matrix multiplication.\r
\r
$$\\mathbf{O} = \\left( \\left( (\\mathbf{Q} \\odot \\mathbf{B}) \\left( \\frac{\\mathbf{K}}{\\mathbf{B}} \\right)^\\top \\right) \\odot \\mathbf{M} \\right) \\mathbf{V}$$\r
\r
There is just one catch: because $b_t$ is a cumulative product of numbers between $0$ and $1$, it shrinks exponentially on long sequences, causing $\\frac{\\mathbf{K}}{\\mathbf{B}}$ to numerically explode. \r
\r
The authors fix this by computing the attention weights in log-space ($\\exp(\\log \\mathbf{B}_{ik} - \\log \\mathbf{B}_{jk})$) and using a **secondary-level chunking** trick, allowing the model to keep full numerical stability while running fast half-precision matrix multiplications on GPU Tensor Cores.\r
\r
\r
### Ok thats enough math\r
\r
Now lets also write GLA in the parallel form in pytorch\r
\r
\`\`\`python\r
import torch\r
import torch.nn.functional as F\r
\r
def gla_parallel(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor, alpha: torch.Tensor) -> torch.Tensor:\r
    """\r
    Parallel form of Gated Linear Attention (log-space stabilized).\r
    q, k, v, alpha: (batch, heads, seq_len, d_head), where alpha in (0, 1)\r
    """\r
    L = q.shape[2]\r
    \r
    # Cumulative product in log-space: log(B_t) = sum_{j=1}^t log(alpha_j)\r
    log_b = torch.cumsum(F.logsigmoid(alpha), dim=2)\r
    \r
    # Causal mask M (lower triangular)\r
    causal_mask = torch.tril(torch.ones(L, L, device=q.device, dtype=torch.bool))\r
    \r
    # Pairwise log-decay: log(B_i) - log(B_j) for i >= j\r
    # Shape: (batch, heads, L, L, d_head)\r
    log_decay = log_b.unsqueeze(3) - log_b.unsqueeze(2)\r
    log_decay = log_decay.masked_fill(~causal_mask.unsqueeze(-1), float("-inf"))\r
    decay = torch.exp(log_decay)\r
    \r
    # Attention matrix P_{ij} = sum_d Q_{id} * K_{jd} * exp(log B_{id} - log B_{jd})\r
    attn = torch.einsum("bhid,bhjd,bhijd->bhij", q, k, decay)\r
    \r
    # Multiply by V\r
    return torch.matmul(attn, v)\r
\`\`\`\r
\r
Now all of these are pretty important because they set the scene for what we know now as GDN or gated delta networks\r
\r
## GDN (1 and 2)\r
\r
Even with forget gates, GLA and Mamba-2 still shared one fundamental flaw: their state updates were purely additive. Every time a new token arrived, they simply decayed the whole state matrix uniformly and piled the new key-value pair right on top, causing older associations to smear together over long contexts.\r
\r
#### Note:\r
\`\`\`\r
A huge portion of understanding GDN came from the original authors blog which i highly reccommend to check it out: https://sustcsonglin.github.io/blog/2024/deltanet-1/ \r
\`\`\`\r
\r
[**Gated DeltaNet (GDN)**](https://arxiv.org/pdf/2412.06464) (introduced in December 2024 by Songlin Yang and collaborators) solved this by combining GLA's data-dependent forget gate with the classic **Delta Rule** from neural associative memory. Instead of blindly adding new facts onto the state $S_t$, GDN treats the matrix as an editable key-value store:\r
\r
1. **Forget:** Decays the previous state $S_{t-1}$ globally using a data-dependent decay gate \r
2. **Retrieve & Erase:** Queries the decayed state with the incoming normalized key $k_t$ to check what value it currently predicts, then this formula \r
   \r
    $$k_t^\\top (\\alpha_t S_{t-1})$$\r
   \r
   computes the error against the true incoming value $v_t$, and wipes out the outdated association.\r
3. **Write:** Inserts the corrected association scaled by a learned write-strength gate $\\beta_t \\in (0, 1)$:\r
\r
$$S_t = \\alpha_t S_{t-1} (I - \\beta_t k_t k_t^\\top) + \\beta_t v_t k_t^\\top$$\r
\r
Because the term $(I - \\beta_t k_t k_t^\\top)$ acts as a **Householder-like rank-1 reflection/projection**, GDN cleanly overwrites stale values for a specific key without disturbing unrelated memories.\r
\r
If you realise, a good portion of this is inspired from RNNs which is true\r
\r
Overtime, GDN was implemented and / or modified slightly across various large production models. Including but not limited to Qwen models and Kimi Linear models.\r
\r
<div class="img-row">\r
  <img src="/posts/post_two/qwen.png" alt="Qwen3-Next hybrid Gated DeltaNet and gated attention blocks" />\r
  <img src="/posts/post_two/kimi_linear.png" alt="Kimi Linear hybrid KDA and MLA blocks" />\r
</div>\r
\r
Here is the simple torch implementation of GDN: \r
\`\`\`python\r
import torch\r
import torch.nn.functional as F\r
\r
def gdn_recurrent(\r
    q: torch.Tensor, \r
    k: torch.Tensor, \r
    v: torch.Tensor, \r
    alpha: torch.Tensor, \r
    beta: torch.Tensor\r
) -> torch.Tensor:\r
    """\r
    Recurrent form of Gated DeltaNet (GDN).\r
    q, k, v: (batch, heads, seq_len, d_head)\r
    alpha, beta: (batch, heads, seq_len, 1)\r
    """\r
    B, H, L, D = q.shape\r
    \r
    # L2-normalize q and k for stable delta-rule projections\r
    q = F.normalize(q, dim=-1)\r
    k = F.normalize(k, dim=-1)\r
    alpha = torch.sigmoid(alpha)  # Global decay gate in (0, 1)\r
    beta = torch.sigmoid(beta)    # Delta write strength in (0, 1)\r
    \r
    # State matrix S: (batch, heads, d_head, d_head)\r
    S = torch.zeros(B, H, D, D, device=q.device, dtype=q.dtype)\r
    outputs = []\r
    \r
    for t in range(L):\r
        q_t = q[:, :, t]                    # (B, H, D)\r
        k_t = k[:, :, t]                    # (B, H, D)\r
        v_t = v[:, :, t]                    # (B, H, D)\r
        a_t = alpha[:, :, t].unsqueeze(-1)  # (B, H, 1, 1)\r
        b_t = beta[:, :, t]                 # (B, H, 1)\r
        \r
        # 1. Decay existing memory\r
        S = a_t * S\r
        \r
        # 2. Retrieve current prediction for k_t and compute delta error\r
        v_old = torch.einsum("bhi,bhij->bhj", k_t, S)\r
        v_delta = b_t * (v_t - v_old)\r
        \r
        # 3. Overwrite outdated association with rank-1 delta update\r
        S = S + torch.einsum("bhi,bhj->bhij", k_t, v_delta)\r
        \r
        # 4. Read output\r
        o_t = torch.einsum("bhi,bhij->bhj", q_t, S)\r
        outputs.append(o_t)\r
        \r
    return torch.stack(outputs, dim=2)\r
\r
\r
\r
\`\`\`\r
\r
\r
[**Gated DeltaNet 2 (GDN-2)**](https://arxiv.org/pdf/2605.22791) (released in Nov 2026) pushed this further by fixing subtle bottlenecks faced in GDN-1 and KDA (Kimi Delta Attention):\r
\r
Here is the new and improved GDN-2 \r
\r
![alt text](/posts/post_two/gdn_two.png)\r
\r
* **Decoupled, Channel-Wise Erase & Write Gates:** Earlier variants forced a single scalar $\\beta_t$ to control both erasing old memory and writing new information. GDN-2 splits this into two independent, channel-wise vector gates: an **erase gate** on the key side to select which coordinates to wipe, and a **write gate** on the value side to control which channels get inserted, so the rank-1 state update cleanly asymmetric and channel-selective.\r
\r
* **Negative-Eigenvalue State Transitions:** GDN-2 allows scaling *only* the erase gate $b_t$ up to $[0, 2]^{d_k}$ while keeping the write gate $w_t \\in [0, 1]^{d_v}$. \r
Pushing $b_t > 1$ introduces negative eigenvalues into the state transition matrix, letting the recurrence flip signs to solve tricky state-tracking tasks (like parity) without blowing up value magnitudes.\r
\r
* **Asymmetric WY Parallelism & Gate-Aware Backward:** By absorbing cumulative channel-wise decays directly into normalized keys and gated erase keys, GDN-2 keeps the exact same triangular WY-representation structure  and fused Triton Tensor Core kernels as KDA. In the backward pass, it adds gate-aware gradient accumulation directly onto the WY auxiliaries so vector-valued gates train cleanly without sacrificing parallel speed.\r
\r
* **Grouped-Value-Head (GQA-Style) Block Design:** Inside the token-mixer block, query-side tensors (\`q\`, \`k\`, log-decay \`g\`, and erase gate \`b\`) are repeated across value-head groups, while value-side tensors (\`v\` and write gate \`w\`) stay on the native value-head axis—cutting memory overhead while computing log-decays in \`fp32\` to prevent cumulative precision drift.\r
\r
\r
Now with all of these subtle improvements, the new and improved GDN is actually much faster than most improved variants we have and might actually be the most SOTA (as of Nov 2026)\r
\r
Now, here is the torch implementation of GDN2\r
\`\`\`python\r
import torch\r
import torch.nn.functional as F\r
\r
def gdn2_recurrent(\r
    q: torch.Tensor,\r
    k: torch.Tensor,\r
    v: torch.Tensor,\r
    g: torch.Tensor,\r
    b: torch.Tensor,\r
    w: torch.Tensor,\r
    allow_negative_eigenvalues: bool = False,\r
) -> torch.Tensor:\r
    """\r
    Simple PyTorch recurrent reference implementation of Gated DeltaNet-2 (GDN-2).\r
    \r
    State orientation follows the paper: S_t in (B, H, d_k, d_v), o_t = S_t^T q_t\r
    q, k: (batch, heads, seq_len, d_k)\r
    v:    (batch, heads, seq_len, d_v)\r
    g:    (batch, heads, seq_len, d_k) - log-decay tensor (computed in fp32)\r
    b:    (batch, heads, seq_len, d_k) - raw logits for key-side erase gate\r
    w:    (batch, heads, seq_len, d_v) - raw logits for value-side write gate\r
    """\r
    B, H, L, D_k = q.shape\r
    D_v = v.shape[-1]\r
\r
    # 1. L2 normalize q and k for stability\r
    q = F.normalize(q, dim=-1)\r
    k = F.normalize(k, dim=-1)\r
\r
    # 2. Compute channel-wise decay alpha_t = exp(g_t) in fp32, plus decoupled gates\r
    alpha = torch.exp(g.float()).to(q.dtype)\r
    erase_gate = torch.sigmoid(b) * (2.0 if allow_negative_eigenvalues else 1.0)\r
    write_gate = torch.sigmoid(w)\r
\r
    # State matrix S: (batch, heads, d_k, d_v)\r
    S = torch.zeros(B, H, D_k, D_v, device=q.device, dtype=q.dtype)\r
    outputs = []\r
\r
    for t in range(L):\r
        q_t = q[:, :, t]           # (B, H, D_k)\r
        k_t = k[:, :, t]           # (B, H, D_k)\r
        v_t = v[:, :, t]           # (B, H, D_v)\r
        a_t = alpha[:, :, t]       # (B, H, D_k)\r
        b_t = erase_gate[:, :, t]  # (B, H, D_k)\r
        w_t = write_gate[:, :, t]  # (B, H, D_v)\r
\r
        # Eq. (8): Decoupled erase key (e_t) and write value (z_t)\r
        e_t = b_t * k_t\r
        z_t = w_t * v_t\r
\r
        # Eq. (9): Apply channel-wise decay D_t = Diag(alpha_t)\r
        S_bar = a_t.unsqueeze(-1) * S\r
\r
        # Read existing content along the gated erase direction: r_t = S_bar^T e_t\r
        r_t = torch.einsum("bhkv,bhk->bhv", S_bar, e_t)\r
\r
        # Asymmetric rank-1 delta update: S_t = S_bar + k_t (z_t - r_t)^T\r
        S = S_bar + torch.einsum("bhk,bhv->bhkv", k_t, z_t - r_t)\r
\r
        # Query output: o_t = S_t^T q_t\r
        o_t = torch.einsum("bhkv,bhk->bhv", S, q_t)\r
        outputs.append(o_t)\r
\r
    return torch.stack(outputs, dim=2)\r
\`\`\`\r
\r
And with that, we have come to the end of the linear network list, if you have come to the end. I would like to say congratulations and thank you for taking the time to read this. It took me quite some time because there were lots of papers I had to reference towards but I feel that it was worth it. \r
\r
Definitely learnt lots of new things along the way while writing this blog especially because there were some stuff I was unsure of (especially RWKV and its confusing af diagram).\r
\r
Anyways here are the references I have put in case you are still interested in actually reading those papers\r
\r
## References\r
\r
Papers and technical reports\r
\r
1. **Finding Structure in Time** (Jeffrey L. Elman, 1990) ([papers.baulab.info](https://papers.baulab.info/papers/Elman-1990.pdf))\r
2. **Long Short-Term Memory** (Sepp Hochreiter and Jürgen Schmidhuber, 1997) ([CMU reading](https://deeplearning.cs.cmu.edu/S23/document/readings/LSTM.pdf))\r
3. **Efficiently Modeling Long Sequences with Structured State Spaces** (Albert Gu, Karan Goel, Christopher Ré, 2021) ([arXiv:2111.00396](https://arxiv.org/abs/2111.00396))\r
4. **HiPPO: Recurrent Memory with Optimal Polynomial Projections** (Albert Gu et al., 2020) ([arXiv:2008.07669](https://arxiv.org/abs/2008.07669))\r
5. **Mamba: Linear-Time Sequence Modeling with Selective State Spaces** (Albert Gu and Tri Dao, 2023) ([arXiv:2312.00752](https://arxiv.org/abs/2312.00752))\r
6. **Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality** (Tri Dao and Albert Gu, 2024) ([arXiv:2405.21060](https://arxiv.org/abs/2405.21060))\r
7. **Mamba-3: Improved Sequence Modeling using State Space Principles** (Aakash Lahoti et al., 2026) ([arXiv:2603.15569](https://arxiv.org/abs/2603.15569))\r
8. **On Structured State-Space Duality** (2025) ([arXiv:2510.04944](https://arxiv.org/abs/2510.04944))\r
9. **RWKV: Reinventing RNNs for the Transformer Era** (Bo Peng et al., 2023) ([arXiv:2305.13048](https://arxiv.org/abs/2305.13048))\r
10. **Eagle and Finch: RWKV with Matrix-Valued States and Dynamic Recurrence** (Bo Peng et al., 2024) ([arXiv:2404.05892](https://arxiv.org/abs/2404.05892))\r
11. **RWKV-7 "Goose" with Expressive Dynamic State Evolution** (Bo Peng et al., 2025) ([arXiv:2503.14456](https://arxiv.org/abs/2503.14456))\r
12. **Gated Linear Attention Transformers with Hardware-Efficient Training** (Songlin Yang et al., 2023) ([arXiv:2312.06635](https://arxiv.org/abs/2312.06635))\r
13. **Parallelizing Linear Transformers with the Delta Rule over Sequence Length** (Songlin Yang et al., 2024) ([arXiv:2406.06484](https://arxiv.org/abs/2406.06484))\r
14. **Gated Delta Networks: Improving Mamba2 with Delta Rule** (Songlin Yang et al., 2024) ([arXiv:2412.06464](https://arxiv.org/abs/2412.06464))\r
15. **Gated DeltaNet-2: Decoupling Erase and Write in Linear Attention** (Songlin Yang et al., 2026) ([arXiv:2605.22791](https://arxiv.org/abs/2605.22791))\r
16. **Kimi Linear: An Expressive, Efficient Attention Architecture** (Kimi Team, Moonshot AI, 2025) ([arXiv:2510.26692](https://arxiv.org/abs/2510.26692))\r
\r
Blogs and write-ups\r
\r
17. **DeltaNet explained** (Songlin Yang, 2024) ([sustcsonglin.github.io](https://sustcsonglin.github.io/blog/2024/deltanet-1/))\r
18. **A Visual Guide to Mamba and State Space Models** (Maarten Grootendorst) ([newsletter.maartengrootendorst.com](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mamba-and-state))\r
19. **Qwen3-Next: Towards Ultimate Training & Inference Efficiency** (Qwen Team, Alibaba, 2025) ([qwen.ai](https://qwen.ai/blog?id=qwen3-next))\r
20. **RWKV official site and wiki** (RWKV project) ([rwkv.com](https://www.rwkv.com/), [wiki.rwkv.com](https://wiki.rwkv.com/basic/architecture.html))\r
\r
Names and credits\r
\r
The people behind the work above: Jeffrey Elman, Sepp Hochreiter and Jürgen Schmidhuber, Albert Gu, Karan Goel, Christopher Ré, Tri Dao, Songlin Yang, Bo Peng and the RWKV community, the Kimi Team at Moonshot AI, and the Qwen Team at Alibaba.\r
\r
Diagrams: the SSM block diagram is credited to Maarten Grootendorst and Gemini, the S4 filter walkthrough diagram was generated with Gemini, the RWKV-7 illustration comes from the official RWKV site, and the Mamba-1/2/3 block figure along with the Qwen, Kimi Linear and GDN-2 figures are reproduced from their respective papers.\r
`,Gt=`---\r
title: loopity loop transformers \r
date: 2026-12-03\r
summary: about loop transformers\r
contents: true\r
---\r
\r
\r
## Loopity loop xformers\r
\r
Recently, there have been lots of hype regarding loop transformers as many frontier labs are using it. \r
![alt text](/posts/post_three/frontier.png)\r
\r
I want to do a short write up regarding this architecture so as to actually unds the hype behind this.\r
\r
I will first cover on the earliest instance of this idea, talk about some math theory behind it (probably focusing more on computation / efficiency and also talk on more about the future applications of this model)\r
\r
## a brief history\r
\r
As wild as the current hype feels, looping a Transformer isn't actually a new invention as it traces all the way back to July 2018 with Google Brain's [**Universal Transformer**](https://arxiv.org/abs/1807.03819) (Dehghani et al.), introduced barely a year after the original Transformer paper. \r
\r
Instead of stacking $N$ distinct layers with separate weights, it fed tokens repeatedly through a single weight-tied Transformer block across depth, pairing it with Adaptive Computation Time (ACT) so simpler tokens could exit early while harder ones kept iterating.\r
\r
From there, the idea quietly evolved across a few distinct waves before exploding into frontier LLMs in late 2026:\r
\r
Models like **ALBERT** reused weights across layers mainly to shrink checkpoint sizes, while **Deep Equilibrium Models (DEQ)** pushed looping to its mathematical limit by solving directly for an infinite-depth fixed point.\r
  \r
Researchers proved that weight-tied looped Transformers act like programmable iterative solvers executing multi-step algorithms (like gradient descent in-context) far more sample efficiently than standard unrolled stacks.\r
\r
note: \r
\`\`\`\r
for a full list of papers on this i have added it to the footnote \r
\`\`\` \r
\r
Then, now we have the likes of **Z.ai's GLM-5.4**, **GPT-6 Astra**, **Thinking Machines' Inkling 2 Mini**, and **SenseNova-Loop-9B**.\r
\r
![alt text](/posts/post_three/arch.png)\r
\r
## and what caused this wave??\r
\r
So, what makes this arch so convincing that frontier labs are willing to bet a shit ton of compute too? \r
\r
a few quick google searches and thread searching points to these culprits \r
\r
Work on [**Recurrent Depth**](https://arxiv.org/abs/2502.05171) (Geiping et al., Feb 2025) and [**Ouro**](https://arxiv.org/abs/2510.25741) (Zhu et al., Oct 2025) \r
\r
### Recurrent Depth: \r
\r
The recipe split the network into unshared Prelude entry layers, a weight-tied Recurrent Core looped $r$ times, and unshared Coda exit layers (unfolding 8 physical layers into 132 effective layers at $r=32$), while re-injecting the initial encoded input at every step so the latent state never drifted or forgot the prompt. \r
\r
![alt text](/posts/post_three/origin.png)\r
\r
By sampling the loop count $r$ randomly per batch during training and backpropagating only through the final 8 iterations, the model learned a general iterative refinement operator that could be dialed up zero-shot at inference buying deeper multi-step reasoning on memory-bandwidth-bound hardware without inflating parameter count or output token length.\r
\r
### Ouro\r
\r
Ouro then fueled this idea by scaling looped pre-training up to 7.7 trillion tokens across 1.4B and 2.6B models. This matches dense baselines 2–3× their size (up to 12B parameters) and gives labs the empirical proof they needed to bet serious compute on depth recurrence. \r
\r
Instead of just unrolling blindly, ByteDance attached the LM head to every single loop step ($r = 1 \\dots 4$) and trained an entropy-regularized exit gate so trivial tokens could bail out early while harder reasoning tokens kept iterating. \r
\r
![alt text](/posts/post_three/ouro.png)\r
\r
More importantly, their synthetic "physics of language models" ablations nailed down *why* looping actually works: reusing weights does not store extra factual knowledge (both looped and standard models cap out at roughly 2 bits per parameter), but it massively boosts **knowledge manipulation**, that is letting small models compose facts across multi-hop reasoning and math without blowing up parameter budgets.\r
\r
\r
## some math\r
\r
First, if you feed a Transformer's output straight back into itself, small rounding errors compound until the hidden state blows up or collapses. \r
\r
Re-injecting the original encoded prompt $e$ at every step ($s_{r+1} = F_\\theta(s_r, e)$) anchors the computation. \r
\r
Mathematically, as long as the block shrinks errors slightly on each pass ($\\gamma < 1$), the **Banach Fixed-Point Theorem** guarantees the hidden state converges exponentially fast toward a single stable answer $s^*(e)$, no matter where it started:\r
\r
$$\\|s_r - s^*(e)\\|_2 \\le \\gamma^r \\|s_0 - s^*(e)\\|_2$$\r
\r
Second, **random loop counts make backprop cheap and prevent "overthinking."** If you always train with 4 loops, the model memorizes a 4-step script and falls apart if you run 8 loops at test time. Sampling the loop count randomly during training forces every pass to behave like an iterative solver (similar to gradient descent) that gets closer to the answer on *every* step rather than oscillating. \r
\r
Better yet, because errors shrink by $\\gamma^r$, you don't need to store gradients for all $R$ loops during training. Instead, backpropagating through just the last $k$ steps approximates the true infinite-depth gradient (via a Neumann series) while leaving behind a tiny, exponentially decaying tail:\r
\r
$$\\frac{\\partial s^*}{\\partial \\theta} \\approx \\left(\\sum_{j=0}^{k-1} J_s^j\\right) \\frac{\\partial F_\\theta}{\\partial \\theta}, \\quad \\text{dropped error} \\propto \\frac{\\gamma^k}{1-\\gamma}$$\r
\r
Third, there is a fundamental **asymmetry between memorizing facts and reasoning over them**. Think of a model's parameters $\\theta$ like a hard drive and its loop depth $R$ like CPU clock cycles.\r
\r
By Shannon's information bounds, reusing the same weights $R$ times adds zero new storage a looped model still caps out at roughly **2 bits of memorized facts per parameter**, no matter how many times you loop it. \r
\r
A standard shallow Transformer sits in a parallel circuit class ($\\text{TC}^0$) that struggles with multi-hop variable tracking in a single pass. Looping a block $R$ times stretches its sequential circuit depth to $O(R)$, turning a small, memory-bound model into an iterative reasoning engine without adding a single byte of weights.\r
\r
While stretching circuit depth to $O(R)$ lets a compact model run an iterative dynamical solver in latent space crushing structured math, code, and multi-hop logic without burning thousands of Chain-of-Thought tokens, interpretability probes show it isn't secretly reciting clean English steps inside its hidden states, just settling toward continuous fixed-point attractors. As a result, looping hits sharp diminishing returns past a handful of passes and still stumbles on open-ended reasoning or knowledge-heavy problems where a 2-bit-per-parameter "hard drive" simply lacks the memorized facts, no matter how many times you spin the CPU (all while still paying $R\\times$ the sequential FLOPs and an extra KV-cache tax unless engineered around.)\r
\r
Now i dont want to focus on the reasoning part but rather i want to cover a bit on how they are exponentially being improved (in particular memory)\r
\r
Note: these are purely from some of the research papers i've seen. As they are still new (Dec 2026)\r
\r
### some optimizations ive leearnt\r
\r
Naive looped Transformers solve parameter bloat only to blow up KV-cache memory: because every recursion writes its own Key-Value states across $L$ layers and $N$ tokens, cache space scales linearly with loop count $R$ as $\\mathcal{O}(N \\cdot L \\cdot R)$. \r
\r
To collapse that back down to standard $\\mathcal{O}(N \\cdot L)$ memory, MELT ([Vendrell & Masdemont, May 2026](https://arxiv.org/abs/2605.07721)) and Looped Prediction Transformers (LPT) ([Oct 2026](https://arxiv.org/abs/2610.02383)) replace per-loop caches with a single shared KV memory updated across passes via a learnable gate, thus keeping independent per-loop entries only for a tiny sliding window $\\omega \\ll N$ of recent tokens, shrinking total cache slots from $L \\cdot N \\cdot R$ down to $L \\cdot [N + (R - 1)\\omega]$ and cutting context memory by roughly $4\\times$ (76–79%).\r
\r
A second wave attacks space by eliminating redundant states inside the loop itself: h-LPT ([Oct 2026](https://arxiv.org/abs/2610.02383)) swaps most softmax attention layers inside the repeated block for linear recurrence (like Gated DeltaNet), compressing their per-loop history into a constant-size state matrix $S_r \\in \\mathbb{R}^{d_k \\times d_v}$ independent of sequence length $N$. \r
\r
Meanwhile, FlashLoop ([Yang & Liu, Sep 2026](https://arxiv.org/abs/2609.29812)) exploits the fact that hidden states barely budge in deeper passes,freezing inactive token rows and quantizing only the small cross-loop KV deltas $\\Delta K_r = K_r - K_{r-1}$ rather than full caches, slashing KV storage by up to 82.8% with zero retraining.\r
\r
On the model-compression side, LoopQuant ([Zhao et al., Oct 2026](https://arxiv.org/abs/2610.16368)) tackles why standard low-bit post-training quantization (PTQ) breaks looped Transformers. The issue is because the exact same weights $\\theta$ process shifting hidden states $H^{(r)}$ at every iteration, naive static quantization scales amplify rounding errors $u_r = r_r(\\hat{H}^{(r-1)})$ exponentially across passes. \r
\r
LoopQuant resolves this without retraining by assigning higher bit-widths to sensitive early iterations and aggressive low-bit quantization to later passes once representations stabilize.\r
\r
In production serving engines like vLLM and SGLang, however, none of these cross-loop KV-sharing or residual-quantization schemes are native defaults yet. Mainstream engines are heavily optimized for static-depth prefix reuse (like SGLang's RadixAttention or vLLM's PagedAttention), whereas looped architectures break standard one-layer-one-KV-page assumptions. \r
\r
\r
Today, shipping looped models (such as Ouro, GLM-5.4, or Inkling 2 Mini) relies either on unrolling the loops into standard static layers, paying the full $\\mathcal{O}(N \\cdot L \\cdot R)$ KV tax—or running custom research kernels (like FlashLoop's PyTorch/Triton patches) rather than out-of-the-box serving engine flags. There was however a general paper regarding the state of looped xformers and the issues arising (https://arxiv.org/html/2611.35712v2#S1) but nothing else...\r
\r
![alt text](/posts/post_three/meme.png)\r
\r
Well at the end of the day just know that all roads lead back to recurring models lOl.\r
\r
## Resources\r
\r
Papers\r
\r
1. **Universal Transformers** (Mostafa Dehghani et al., 2018) ([arXiv:1807.03819](https://arxiv.org/abs/1807.03819))\r
2. **ALBERT: A Lite BERT for Self-supervised Learning of Language Representations** (Zhenzhong Lan et al., 2019) ([arXiv:1909.11942](https://arxiv.org/abs/1909.11942))\r
3. **Deep Equilibrium Models** (Shaojie Bai, J. Zico Kolter, Vladlen Koltun, 2019) ([arXiv:1909.01377](https://arxiv.org/abs/1909.01377))\r
4. **Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach** (Jonas Geiping et al., 2025) ([arXiv:2502.05171](https://arxiv.org/abs/2502.05171))\r
5. **Scaling Latent Reasoning via Looped Language Models** (Ouro, Rui-Jie Zhu et al., 2025) ([arXiv:2510.25741](https://arxiv.org/abs/2510.25741))\r
6. **Memory-Efficient Looped Transformer: Decoupling Compute from Memory in Looped Language Models** (MELT, Pau Vendrell and Josep Masdemont, 2026) ([arXiv:2605.07721](https://arxiv.org/abs/2605.07721))\r
7. **The Surprising Effectiveness of Shared Memory in Looped Transformers** (LPT and h-LPT, 2026) ([arXiv:2610.02383](https://arxiv.org/abs/2610.02383))\r
8. **FlashLoop: Fast and Memory-Efficient Looped Transformers via Lazy Updates** (Yang and Liu, 2026) ([arXiv:2609.29812](https://arxiv.org/abs/2609.29812))\r
9. **LoopQuant: Accurate and Efficient Post-Training Quantization for Looped Transformers** (Zhao et al., 2026) ([arXiv:2610.16368](https://arxiv.org/abs/2610.16368))\r
10. **Looped Transformers: Architecture, Training, and Inference** (2026) ([arXiv:2611.35712](https://arxiv.org/abs/2611.35712))\r
\r
Models referenced\r
\r
GLM-5.4 (Z.ai), GPT-6 Astra (OpenAI), Inkling 2 Mini (Thinking Machines), SenseNova-Loop-9B (SenseTime), and Ouro (ByteDance), all of which ship some form of depth recurrence.\r
\r
Serving and kernels mentioned\r
\r
SGLang's RadixAttention and vLLM's PagedAttention for static-depth prefix reuse, plus the FlashLoop PyTorch and Triton patches for looped KV handling.`,Ot="---\ntitle: pd disaggregation at home\ndate: 2026-12-13\nsummary: hosting pd disaggregation at home (together with bottlenecks and showcases along the way)\n---\n\n### running prefill-decode disaggregation on two laptops at home\n\n![alt text](/posts/post_five/pd_setup.png \"setup\")\n\nReading about prefill-decode disaggregation in large clusters is one thing; wiring it up across two laptops on a desk over a 1 Gbps Ethernet link is where every assumption gets tested immediately.\n\nIn this setup, prefill runs on Laptop B (RTX 4060, `:8010`), decode runs on Laptop A (RTX 3060, 6 GB VRAM, `:8020`), and an async proxy (`:8000`) sits in front coordinating `MooncakeConnector` KV handoffs for `Qwen/Qwen3-4B-AWQ`.\n\nWhen a request hits `:8000`, the proxy first fires the prefill pass to `:8010` (`do_remote_decode=True`, `max_tokens=1`) while concurrently opening the decode stream to `:8020` (`do_remote_prefill=True`) with the remote bootstrap address and engine ID attached, letting prefill compute and decode registration overlap instead of serializing upfront.\n\nIn parallel, `MooncakeConnector` transfers the freshly computed FP8 KV blocks (`block_size=32`) over TCP across the 1 Gbps link while Laptop A's decode scheduler prepares active sequences under `FLASHINFER`.\n\nOnce the KV blocks land on `:8020`, the decode engine folds the transferred context into its active batch and streams tokens back through the proxy, shifting steady-state generation off the prefill GPU.\n\nMost of the real work wasn't exotic kernel math—it was eliminating host bottlenecks, finding the real hardware ceilings, and building observability to actually see the pipeline bubbles.\n\n1. stripping hot-path overhead out of the proxy\n\n\n```\n\nThe smallest bugs always stall distributed pipelines first. An empty API key turning into a malformed `Authorization: Bearer ` header triggered `httpx.LocalProtocolError` mid-stream, while per-request access logs and stdout flushes added host jitter right on the critical path.\n\nBy disabling access logs (`access_log=False`), running `uvloop` + `httptools` with `OMP_NUM_THREADS=1`, and recording request milestones (`recv`, `prefill_done`, `first_chunk`, `done`) into an in-memory ring buffer (`collections.deque`) instead of printing to stdout, the proxy stays completely off the hot path.\n\n```\n\n2. unpinned OS scheduling beats tight CPU core pinning at concurrency 8\n\n\n```\n\nPinning the decoder and proxy to narrow CPU slices via `taskset` looked clean on paper, but in practice it starved helper and I/O threads once 8 requests ran concurrently—pushing mean TPOT/ITL up to `17.45 ms`.\n\nLetting `vLLM`, `MooncakeConnector` workers, and the async proxy schedule freely across all 16 logical CPUs (with `OMP_NUM_THREADS=1` to prevent OpenMP oversubscription) brought mean TPOT/ITL down to `12.52 ms` (`11.88 ms` median ITL) while completing 24 prompts (`832` input / `128` output tokens) in `24.51 s` (`117.48 tok/s` output throughput, vs `51.36 s` and `56.08 tok/s` on a single monolithic node).\n\n```\n\n3. decode admission gating trades TTFT against per-token latency\n\n\n```\n\nAdding `--max-decode-in-flight` to gate how many streams enter `:8020` simultaneously shifts the bottleneck rather than eliminating it. Capping decode in-flight at `4` trimmed wall time to `24.14 s` (`119.29 tok/s`) and pulled mean TTFT down to `5256.87 ms` (`4804.97 ms` median), whereas leaving gating uncapped (`0`) preserved lower steady-state decode latency (`12.52 ms` mean ITL, `17.46 ms` P99 ITL).\n\nOn a 6 GB RTX 3060, decode steps are strictly memory-bandwidth bound: extra semaphore handoffs add slight queue wait even when they cap peak batch contention.\n\n```\n\n4. building an interactive timeline to expose GPU bubbles\n\n\n```\n\nAggregate averages hide when GPU B is sitting idle, when KV transfer is stretching across the 1 Gbps cable, and when GPU A is actively streaming. A static or auto-scrolling `matplotlib` plot kept yanking the viewport away whenever I tried to inspect earlier requests, so I built a lightweight Plotly timeline (`http://127.0.0.1:8765`) backed by the proxy's `/debug/timings` ring buffer.\n\nCollapsing overlapping intervals onto `GPU B`, `KV Gap`, and `GPU A` lanes with explicit bubble blocks made the physical pipeline dynamics unmistakable: staggered request arrivals leave multi-second idle bubbles on prefill, while shipping `832`-token prompts over 1 Gbps Ethernet stretches the KV handoff span between prefill completion and first decode token.\n\n```\n\n5. separating TTFT levers from TPOT / ITL levers\n\n\n```\n\nOnce the pipeline is visible, tuning stops being guesswork because prefill/transfer and decode hit completely different physical walls. TTFT improves when prefill batches cleanly (`--max-num-batched-tokens 4096`) and KV payload size stays compact (`--kv-cache-dtype fp8`), cutting serialization time across the 1 Gbps link.\n\nTPOT and ITL on the decode laptop, meanwhile, depend on keeping total context tight (`--max-model-len 960`), preserving CUDA graphs with `FLASHINFER`, and avoiding unnecessary host synchronization so memory bandwidth goes straight into token generation.\n\n```\n\nRunning disaggregated inference at home won't match NVLink or InfiniBand clusters, and plenty of late nights went into restarting hung workers and chasing subtle latency shifts. Still, watching the prefill bursts, KV transfer spans, and decode bubbles play out live across two laptops turned every systems paper about disaggregated serving into something tangible.\n\n![alt text](/posts/post_five/bubble_timeline.png)",Ft=`---
title: an evolution of speculative decoding (nov 2026)
date: 2026-11-20
summary: me covering on spec decoding
---


## Speculative Decoding

I have always been reading up on interesting model architectures and one of the things that stood out to me the most is speculative decoding 


## An introduction to the problem 

To understand why speculative decoding exists, you first have to accept a slightly depressing truth about modern computing: we got very good at doing math, and considerably worse at moving the numbers around to actually do it.

If you run an LLM one token at a time (which is how autoregressive generation works btw) your GPU has to haul tens of gigabytes of model weights out of high-bandwidth memory just to produce a single word. The tensor cores finish their multiplication, and then spend the rest of the step sitting around like construction workers waiting for a single dump truck to back down a one-lane alley.

In computer architecture, this is called memory-bandwidth bound.

Speculative decoding is essentially a workaround for this exact bottleneck.

Instead of hauling all those weights just to produce one token, you use those idle tensor cores to verify several guessed tokens in a single trip.

## How it works 

There are many blogs that cover on speculative decoding so I wouldn't delve in much, though I highly suggest reading the one covered by vLLM 

https://vllm.ai/blog/2024-10-17-spec-decode

![alt text](/posts/post_one/image.png)

(vLLM image for reference)

In short, a smaller model predicts tokens while utilizing the same larger model to verify or adjust, it accelerates generation without sacrificing accuracy (or almost idk)

The smaller model (draft model we call it) efficiently generates multiple candidate tokens which can be verified in a single pass 

## The evolution of spec-decode

With that out of the way I want to talk about the different speculative decoding models that we have. 

\`\`\`
Note: I am not including the ones that are published in papers claiming to be SOTA (since they are just varients spun out from the important ones), but rather I want to include those that are widely used in the current industry including but not limited to the optimizers (with the exception of D3D because I find that interesting)
\`\`\`

## Blockwise Decoding (2018)

Before speculative decoding had a catchy name, Google proposed blockwise parallel decoding in 2018. The idea was attaching extra heads to predict multiple future tokens at once. It was clever, except it only worked for greedy decoding. The moment u wanted normal sampling, it broke the model's probability distribution. Interesting paper, mostly a dead end.

![alt text](/posts/post_one/blockwise.png)

https://arxiv.org/pdf/1811.03115

## Actual SpecDecode (2022)

The actual breakthrough came in November 2022, when Google Research (Leviathan et al., [arXiv:2211.17192](https://arxiv.org/pdf/2211.17192)) and DeepMind independently arrived at the same fix: modified rejection sampling

Their core insight was that even hard language modeling contains plenty of easy stretches like closing a quote or finishing obvious syntax, where a tiny draft model can guess several tokens ahead while the giant target model grades all of them in a single parallel pass. 

![alt text](/posts/post_one/specdecodealgo.png)

(algo as shown above)

If the draft model's probability for a token is lower than or equal to the target model's, u accept it if the draft model was overconfident, u reject it proportionally and resample from the adjusted residual distribution. This guarantees the final output distribution is 100 percent identical to running the big model alone, giving 2x to 3x speedups on T5 without retraining or touching a single weight. 


There was just one catch: in production, hosting two completely separate models meant juggling two KV caches, matching tokenizers, and burning extra VRAM. Naturally, engineers immediately set out to delete the second model.


## Medusa (2024)

Instead of hosting a separate draft model, Medusa bolted lightweight parallel heads directly onto the target model's last hidden state and verified candidate branches using tree attention. 

![alt text](/posts/post_one/medusa.png)

It proved you didn't need a standalone drafter, though because each head guessed blindly without seeing what the previous head picked, acceptance rates fell off a cliff after two or three tokens. But this variance itself is really dependent on the tree attention. Well there were optimizers introduced to actually fix some of the issues introduced but by then we were already moving on to other techniques. 

## EAGLE 1 2 and 3 (2024 to 2025)

Rather than guessing raw tokens from scratch, EAGLE runs a tiny autoregressive layer directly on the target model's internal hidden features. The intuition here is surprisingly practical: discrete token IDs jump unpredictably from word to word, whereas continuous hidden states right before the language modeling head evolve much more smoothly, making them far easier for a single lightweight layer to extrapolate.Later versions refined the plumbing even further: EAGLE 2 added confidence based dynamic draft trees so u spend more guesses on predictable stretches of text, while EAGLE 3 fused low, mid, and high level target features and trained directly on token prediction rather than feature regression, pushing real world speedups past 3x to 6x across vLLM and SGLang.

![alt text](/posts/post_one/e1.png)

By pairing the target model's feature vector with the embedding of the token that actually got sampled at that step, EAGLE removes the ambiguity of multiple competing branches and reuses the target's own frozen output head for free. 

Later versions refined the plumbing even further: EAGLE 2 added confidence based dynamic draft trees so u spend more guesses on predictable stretches of text

![alt text](/posts/post_one/eagle2.png)

![alt text](/posts/post_one/eagle3.png)

By EAGLE 3, fusing hidden features from multiple layers and training directly on token prediction pushed real world speedups past 3x to 6x.

\`\`\`
Note: I actually covered a bit more in depth on Medusa && EAGLE in my telegram channel so you can read more over here: https://t.me/qkvthoughts/1202
\`\`\`

Below is a compilation of the speeds across Vanilla to EAGLE-3

<video autoplay loop muted playsinline controls poster="/posts/post_one/e3.jpg">
  <source src="/posts/post_one/e3.webm" type="video/webm" />
  <source src="/posts/post_one/e3.mp4" type="video/mp4" />
</video>


As of Nov 2026, I am also well aware that there is EAGLE 3.1 (partnering vLLM, TorchSpec and EAGLE Team)

![alt text](/posts/post_one/eagle3.1.png)

The changes introduced is just RMSNorm after the FC layer as well as at the post norm hidden states feeding into the next decoding step.

Its main benefit is better training time, more robust context and better stability 

my guess is that the RMSNorm helps to put all the layers at the same numerical magnitude since deeper layers would naturally accumulate higher activation magnitudes then earlier layers -> so it would dominate the concat at the FC layer


![alt text](/posts/post_one/rms_norm.png)

Adding RMSNorm before hout also ensures that the next autoregressive step receiving the post-norm hidden state gets bounded (if not value accumulation again)


## MTP (2024 to 2025)

Frontier labs like DeepSeek and Qwen eventually stopped waiting for post training drafters and baked sequential multi token prediction modules straight into pretraining. 

Now this idea originally came out from a paper by [Gloeckle et al. (2024)](https://arxiv.org/pdf/2404.19737) at Meta, and the idea was fairly blunt: instead of training an LLM to predict just the next token and bolting on speculative heads afterward as an emergency patch, why not force the model to predict multiple future tokens at once during pretraining?

To pull this off without blowing up GPU memory, they used a shared transformer trunk feeding into independent output heads, running the forward and backward passes on each head sequentially so they never had to materialize all those massive vocabulary logits at the same time.

![alt text](/posts/post_one/mtp.png)

The side effects were surprisingly nice. Forcing a model to plan ahead actually made it smarter on code and algorithmic reasoning (solving around 15 percent more coding problems at the 13B scale), while giving u extra prediction heads for free self speculative decoding at inference time, hitting up to 3x speedups on code without needing a separate draft model.

Of course, nothing stays untouched for long. Meta's original version predicted future tokens in parallel from the shared trunk, which meant the heads still suffered from the classic conditional independence problem where head two couldn't see what head one actually picked.

Enter DeepSeek V3, which took inspiration from them and fixed the exact flaw that made parallel heads awkward.

DeepSeek realized that throwing away the causal chain between predicted tokens was leaving performance on the table. Instead of independent parallel heads, DeepSeek V3 makes MTP sequential and causal across D prediction depths, keeping the complete causal chain intact at every step.

Each MTP module is surprisingly lightweight because it shares both the embedding layer and the final output head with the main model. 

![alt text](/posts/post_one/deepseek_paper.png)

At prediction depth k, the module takes the hidden representation from the previous depth (starting with the main model's output at depth 1) alongside the embedding of the actual next token, normalizes both with RMSNorm, concatenates them, and squashes that doubled vector back down through a linear projection matrix before feeding it into a single transformer block. 

During training, the losses (Cross Entropy Loss) across all depths are averaged and scaled by a weighting factor lambda, it densifies training signals and forces the model to pre plan its representations. 

Interestingly, DeepSeek notes that keeping this causal chain is very similar in spirit to EAGLE, except DeepSeek built it primarily to make the base model smarter during pretraining rather than as an inference afterthought. Then once training finishes, you can either throw the MTP modules away completely for zero overhead serving, or keep them around as a ready made speculative draft head without ever training a separate model.
(psss basically DSpark)

## DFlash, DSpark, and DFlash 2 (2026)

At the end, even a single layer drafter is still autoregressive. If you want a 12 token draft, that little layer still has to run 12 sequential forward passes while the big model stands around waiting.

![alt text](/posts/post_one/dflash.png)

**DFlash** broke that habit in February 2026 by replacing sequential drafting with a lightweight block diffusion drafter. Instead of stepping token by token, it denoises an entire block of masked tokens in parallel in a single forward pass while injecting target KV features into the draft layers. Drafting latency suddenly stopped scaling linearly with block size.

Predicting a whole block at once introduced a new quirk though: because tokens are denoised simultaneously, adjacent tokens occasionally disagree with each other. 

**DSpark** patched this by adding a low rank Markov head to restore neighbor coherence alongside a confidence head that stops drafting early when certainty drops.

![alt text](/posts/post_one/dspark.png)

A more in depth explanation can be found on my tele channel (because im too lazy to write the iteration here) (https://t.me/qkvthoughts/1041)

**DFlash 2** tackled the same problem without giving up one pass parallel drafting, and it uses tiny two tap dynamic depthwise convolutions wrapped before and after every attention and MLP sublayer inside the drafter.

![alt text](/posts/post_one/dflash2.png)

Instead of paying for ten extra layers, DFlash 2 inserts a local two tap dynamic convolution around every sublayer. At each position t, a small projection of the current hidden state generates two input dependent weights on the fly: one weight for the token slot itself, and one weight for the immediate predecessor at position t minus 1 (with the very first draft slot peeking directly at the last verified anchor token).

Pair that with a lightweight pairwise path selector that keeps each slot's top candidates and traces the single most coherent chain before verification, and you get over 20 percent more accepted output per verification pass for roughly 1 percent extra cycle latency. More of it is actually explained in inco's blog (https://inco.ai/blog/dflash2/)



## D3D (Nov 2026)

What makes D3D so compelling is not any single algorithmic miracle, because none of its three pieces are particularly on their own, so its 3 async pipelines working in tandem (in a sense)

### 1. Standalone Target-Aligned Training

![alt text](/posts/post_one/drafter_training.png)

To eliminate the drafter's runtime dependency on the target model's hidden states, D3D trains a standalone diffusion drafter directly on target-generated responses.

During training, a response is split into blocks where the model sees clean prefix tokens alongside a block of \`[MASK]\` tokens and learns to denoise all masked positions simultaneously in one forward pass. 

Because a standalone drafter must maintain its own KV cache across long sequences without the target model periodically resetting its features, pure block diffusion can drift over time 

D3D prevents this by adding an auxiliary next-token prediction (NTP) loss on the clean prefix tokens so internal representations stay grounded, while training on target-sampled outputs aligns its phrasing and formatting with the target model.

### 2. Acceptance-Driven Layer Pruning & Self-Distillation
![alt text](/posts/post_one/prunning.png)

Rather than dropping transformer layers based on standard perplexity or cosine similarity which often degrades speculative acceptance disproportionately, D3D evaluates the actual validation acceptance length when removing each layer and greedily drops the layers with the smallest impact (trimming a 36-layer drafter down to 31 layers while preserving over 99% of its accepted length).

Immediately afterward, it runs lightweight self-distillation using the unpruned drafter as a teacher to recover any lost token-prediction sharpness without adding latency back.

### 3. Asynchronous Packed Speculative Inference
With the target model on \`GPU 0\` and the standalone D3D drafter on \`GPU 1\`, both accelerators run concurrently instead of taking turns. 

![alt text](/posts/post_one/async.png)

While \`GPU 0\` is busy verifying a block of $B$ candidate tokens, \`GPU 1\` does not yet know how many tokens will be accepted ($1, 2, \\dots,$ or $B+1$), so it packs multiple candidate continuation prefix corresponding to those possible acceptance lengths into a single batched forward pass using a custom block-causal attention mask. 

The moment \`GPU 0\` finishes verification and reveals the exact accepted prefix, \`GPU 1\` already has the matching next draft block ready for immediate handover while simultaneously kicking off pre-drafting for the subsequent round.


With that, I think thats all the spec decoding i can come up with so far, hope you enjoyed this blog and ill probably update it occasionally. (If i have the time of course)

Here's a meme 
![alt text](/posts/post_one/meme.jpg)

## References

- **Blockwise Parallel Decoding** (Stern, Shazeer, Uszkoreit, Kaiser, Google 2018) ([arXiv:1811.03115](https://arxiv.org/abs/1811.03115))
- **Fast Inference from Transformers via Speculative Decoding** (Leviathan, Kalman, Matias, Google Research 2022) ([arXiv:2211.17192](https://arxiv.org/abs/2211.17192))
- **Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads** (Cai et al. 2024) ([arXiv:2401.10774](https://arxiv.org/abs/2401.10774), [code](https://github.com/FasterDecoding/Medusa))
- **EAGLE: Speculative Sampling Requires Rethinking Feature Uncertainty** (Li, Wei, Zhang, Zhang 2024) ([arXiv:2401.15077](https://arxiv.org/abs/2401.15077))
- **EAGLE-2: Faster Inference of Language Models with Dynamic Draft Trees** (Li et al. 2024) ([arXiv:2406.16858](https://arxiv.org/abs/2406.16858))
- **EAGLE-3: Scaling up Inference Acceleration via Training-Time Test** (Li et al. 2025) ([arXiv:2503.01840](https://arxiv.org/abs/2503.01840), [code](https://github.com/SafeAILab/EAGLE))
- **EAGLE 3.1** (EAGLE, vLLM and TorchSpec teams 2026) ([lightseek.org blog](https://lightseek.org/blog/eagle-3-1.html))
- **Better & Faster Large Language Models via Multi-token Prediction** (Gloeckle et al., Meta 2024) ([arXiv:2404.19737](https://arxiv.org/abs/2404.19737))
- **DeepSeek-V3 Technical Report** (DeepSeek-AI 2024) ([arXiv:2412.19437](https://arxiv.org/abs/2412.19437))
- **DFlash: Block Diffusion for Flash Speculative Decoding** (Chen, Liang, Liu 2026) ([arXiv:2602.06036](https://arxiv.org/abs/2602.06036), [code](https://github.com/z-lab/dflash))
- **DSpark: Confidence-Scheduled Speculative Decoding with Semi-Autoregressive Generation** (Cheng et al. 2026) ([arXiv:2607.05147](https://arxiv.org/abs/2607.05147))
- **DFlash 2: Keep Drafting Parallel** (Inco AI 2026) ([inco.ai/blog/dflash2](https://inco.ai/blog/dflash2/))
- **D3D: Decoupled Diffusion Drafting for Asynchronous Speculative Decoding** (Chen et al. 2026) ([arXiv:2611.06425](https://arxiv.org/abs/2611.06425), [code](https://github.com/fudan-generative-vision/D3D))
- **vLLM spec decode explainer** (vLLM 2024) ([vllm.ai/blog/2024-10-17-spec-decode](https://vllm.ai/blog/2024-10-17-spec-decode))

`;function be(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var G=be();function Qe(t){G=t}var j={exec:()=>null};function B(t){let e=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),a=e[r];return a||(a=t(r),e[r]=a),a}}function b(t,e=""){let n=typeof t=="string"?t:t.source,r={replace:(a,s)=>{let o=typeof s=="string"?s:s.source;return o=o.replace(T.caret,"$1"),n=n.replace(a,o),r},getRegex:()=>new RegExp(n,e)};return r}var Je=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),T={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:B(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:B(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:B(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:B(t=>new RegExp(`^ {0,${t}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:B(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:B(t=>new RegExp(`^ {0,${t}}(?:</?(?:${ye})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:B(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},Kt=/^(?:[ \t]*(?:\n|$))+/,Vt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Wt=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*) *(?=\n|$)|$)/,te=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Ht=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ke=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ye="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",ne=b(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",ye).getRegex(),Ye=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,et=b(Ye).replace(/bull/g,ke).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,ne).getRegex(),Ut=b(Ye).replace(/bull/g,ke).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,ne).getRegex(),we=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Xt=/^[^\n]+/,ve=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Zt=b(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",ve).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Qt=b(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,ke).getRegex(),xe=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Jt=b("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",xe).replace("tag",ye).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),tt=t=>b(we).replace("hr",te).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",ne).getRegex(),Yt=tt(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),en=tt(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),tn=b(/^( {0,3}> ?(?:(?![ \t]*(?:\n|$))(paragraph)|[^\n]*)(?:\n|$))+/).replace("paragraph",en).getRegex(),_e={blockquote:tn,code:Vt,def:Zt,fences:Wt,heading:Ht,hr:te,html:Jt,lheading:et,list:Qt,newline:Kt,paragraph:Yt,table:j,text:Xt},qe=b("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",te).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html",ne).getRegex(),nn={..._e,lheading:Ut,table:qe,paragraph:b(we).replace("hr",te).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",qe).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html",ne).getRegex()},rn={..._e,html:b(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",xe).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:j,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:b(we).replace("hr",te).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",et).getRegex()},an=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,sn=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,nt=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,on=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,I=/[\p{P}\p{S}]/u,W=/[\s\p{P}\p{S}]/u,re=/[^\s\p{P}\p{S}]/u,ln=b(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,W).getRegex(),hn=/[\p{Pi}\p{Ps}"']/u,rt=/(?!~)[\p{P}\p{S}]/u,cn=/(?!~)[\s\p{P}\p{S}]/u,dn=/(?:[^\s\p{P}\p{S}]|~)/u,pn=b(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Je?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),at=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,un=b(at,"u").replace(/punct/g,I).getRegex(),gn=b(at,"u").replace(/punct/g,rt).getRegex(),mn=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,fn=b(mn,"u").replace(/openQuote/g,hn).replace(/punct/g,I).getRegex(),it="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",bn=b(it,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,W).replace(/punct/g,I).getRegex(),kn=b(it,"gu").replace(/notPunctSpace/g,dn).replace(/punctSpace/g,cn).replace(/punct/g,rt).getRegex(),yn="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",wn=b(yn,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,W).replace(/punct/g,I).getRegex(),vn=b("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,W).replace(/punct/g,I).getRegex(),xn="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",_n=b(xn,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,W).replace(/punct/g,I).getRegex(),Tn=b(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,I).getRegex(),$n="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Sn=b($n,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,W).replace(/punct/g,I).getRegex(),An=b(/\\(punct)/,"gu").replace(/punct/g,I).getRegex(),Ln=b(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,I).getRegex(),Rn=b(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Dn=b(xe).replace("(?:-->|$)","-->").getRegex(),Pn=b("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Dn).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),st=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,le=b(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",st).getRegex(),In=b(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",le).replace("href",/<(?:\\.|[^\n<>\\])*>|(?!<)[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),Mn=b(/^!?\[(label)\]\[(ref)\]/).replace("label",le).replace("ref",ve).getRegex(),zn=b(/^!?\[(ref)\](?:\[\])?/).replace("ref",ve).getRegex(),Be=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,qn=b(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",st).getRegex(),Bn=b("reflink|nolink(?!\\()","g").replace("reflink",b(/^!?\[(label)\]\[(ref)\]/).replace("label",qn).replace("ref",Be).getRegex()).replace("nolink",b(/^!?\[(ref)\](?:\[\])?/).replace("ref",Be).getRegex()).getRegex(),je=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,jn=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,En=b(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,jn).getRegex(),Te={_backpedal:j,anyPunctuation:An,anyPunctuationOutsideCode:Ln,autolink:Rn,blockSkip:pn,br:nt,code:sn,del:j,delLDelim:j,delRDelim:j,emStrongLDelim:un,emStrongRDelimAst:bn,emStrongRDelimUnd:vn,escape:an,link:In,nolink:zn,punctuation:ln,reflink:Mn,reflinkSearch:Bn,tag:Pn,text:on,url:j},Nn={...Te,emStrongLDelim:fn,emStrongRDelimAst:wn,emStrongRDelimUnd:_n,link:b(/^!?\[(label)\]\((.*?)\)/).replace("label",le).getRegex(),reflink:b(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",le).getRegex()},ge={...Te,emStrongRDelimAst:kn,emStrongLDelim:gn,delLDelim:Tn,delRDelim:Sn,url:b(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",En).replace("protocol",je).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:b(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",je).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",Je?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},Cn={...ge,br:b(nt).replace("{2,}","*").getRegex(),text:b(ge.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ie={normal:_e,gfm:nn,pedantic:rn},Y={normal:Te,gfm:ge,breaks:Cn,pedantic:Nn},Gn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ee=t=>Gn[t];function S(t,e){if(e){if(T.escapeTest.test(t))return t.replace(T.escapeReplace,Ee)}else if(T.escapeTestNoEncode.test(t))return t.replace(T.escapeReplaceNoEncode,Ee);return t}function On(t){return T.numericCharacterReference.test(t)?t.replace(T.numericCharacterReferenceOrAmpersand,(e,n,r)=>{if(n===void 0&&r===void 0)return"&amp;";let a=n===void 0?Number.parseInt(r,16):Number.parseInt(n,10);return a===0||a>1114111||a>=55296&&a<=57343?"�":a===38?"&amp;":String.fromCodePoint(a)}):t}function Ne(t){try{t=encodeURI(t).replace(T.percentDecode,"%")}catch{return null}return t}function Ce(t,e){var s;let n=t.replace(T.findPipe,(o,i,l)=>{let u=!1,d=i;for(;--d>=0&&l[d]==="\\";)u=!u;return u?"|":" |"}),r=n.split(T.splitPipe),a=0;if(r[0].trim()||r.shift(),r.length>0&&!((s=r.at(-1))!=null&&s.trim())&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;a<r.length;a++)r[a]=r[a].trim().replace(T.slashPipe,"|");return r}function M(t,e,n){let r=t.length;if(r===0)return"";let a=0;for(;a<r&&t.charAt(r-a-1)===e;)a++;return t.slice(0,r-a)}function Ge(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&T.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function he(t){return t.trim().replace(T.multipleSpaceGlobal," ").toLowerCase().toUpperCase().toLowerCase()}function Oe(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===e[0])n++;else if(t[r]===e[1]&&(n--,n<0))return r;return n>0?-2:-1}var V=new WeakMap;function $e(t){let e={"*":-1,_:-1},n=-1,r=t.length;for(let a=0;a<r;a++){let s=t[a];if(s!=="*"&&s!=="_"&&s!=="~")continue;let o=a===0?`
`:t[a-1],i=a+1;for(;i<r&&t[i]===s;)i++;o!==" "&&o!=="	"&&o!==`
`&&o!=="\r"&&o!=="\f"&&(s==="~"?n=a:e[s]=a),a=i-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:n}}function Fn(t,e){let n=$e(e),r=V.get(t);r?r.push(n):V.set(t,[n])}function Kn(t){let e=V.get(t);e&&(e.pop(),e.length===0&&V.delete(t))}function ot(t,e,n){var a;let r=(a=V.get(t))==null?void 0:a.at(-1);return r&&r.maskedSrc===e?r.lastPossibleEmStrongCloserIndex[n]:$e(e).lastPossibleEmStrongCloserIndex[n]}function lt(t,e){var r;let n=(r=V.get(t))==null?void 0:r.at(-1);return n&&n.maskedSrc===e?n.lastPossibleDelCloserIndex:$e(e).lastPossibleDelCloserIndex}function se(t,e=0){let n=e,r="";for(let a of t)if(a==="	"){let s=4-n%4;r+=" ".repeat(s),n+=s}else r+=a,n++;return r}function Vn(t,e){let n="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let a=e.inline.code.exec(t.slice(r));if(a){n+=a[0],r+=a[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){n+=t[r+1],r++;continue}n+=t[r]}return n}function Fe(t,e,n,r,a){let s=e.href,o=e.title||null,i=Vn(t[1],a),l=t[0].charAt(0)==="!",u=r.state.inLink,d=r.state.linkEmitted,c=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let g=r.inlineTokens(i),h=r.state.linkEmitted;if(r.state.linkEmitted=d,r.state.inLink=u,!l){if(h){r.state.inRawBlock=c;return}r.state.linkEmitted=!0}return{type:l?"image":"link",raw:n,href:s,title:o,text:i,tokens:g}}function Wn(t,e,n){let r=t.match(n.other.indentCodeCompensation);if(r===null)return e;let a=r[1];return e.split(`
`).map(s=>{let o=s.match(n.other.beginningSpace);if(o===null)return s;let[i]=o;return s.slice(Math.min(i.length,a.length))}).join(`
`)}function Ke(t,e,n,r){if(!e.includes("<"))return!1;for(let a=0;a<e.length;a++){if(e[a]==="\\"){a++;continue}if(e[a]==="`"){let i=r.inline.code.exec(e.slice(a));if(i){a+=i[0].length-1;continue}}if(e[a]!=="<")continue;let s=t.slice(n+a),o=r.inline.tag.exec(s)||r.inline.autolink.exec(s);if(o){if(o[0].length>e.length-a)return!0;a+=o[0].length-1}}return!1}var E=class{constructor(t){w(this,"options");w(this,"rules");w(this,"lexer");this.options=t||G}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:Ge(e[0]),r=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:r}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],r=Wn(n,e[3]||"",this.rules);return e[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`),{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let r=M(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(n=r.trim())}return{type:"heading",raw:M(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:M(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=M(e[0],`
`).split(`
`),r="",a="",s=[];for(;n.length>0;){let o=!1,i=[],l;for(l=0;l<n.length;l++)if(this.rules.other.blockquoteStart.test(n[l]))i.push(n[l]),o=!0;else if(!o)i.push(n[l]);else break;n=n.slice(l);let u=i.join(`
`),d=u.replace(this.rules.other.blockquoteMarkerWhitespace,(h,m,f)=>f.startsWith(" ")?m+" "+f.slice(1):m+se(f,m.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${u}`:u,a=a?`${a}
${d}`:d;let c=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,s,!0),this.lexer.state.top=c,n.length===0)break;let g=s.at(-1);if((g==null?void 0:g.type)==="code"||(g==null?void 0:g.type)==="heading"||(g==null?void 0:g.type)==="hr"||(g==null?void 0:g.type)==="html"||(g==null?void 0:g.type)==="table")break;if((g==null?void 0:g.type)==="blockquote"){let h=g,m=n.join(`
`),f=h.raw+`
`+m.replace(this.rules.other.blockquoteSetextReplace2,""),k=this.blockquote(f);s[s.length-1]=k;let y=f.substring(k.raw.length).replace(/^\n/,""),x=y?y.split(`
`).length:0,L=x?n.slice(0,-x):n;if(L.length>0&&(r=`${r}
${L.join(`
`)}`),a=a.substring(0,a.length-h.text.length)+k.text,n=n.slice(L.length),n.length>0&&this.rules.other.blockquoteStart.test(n[0]))continue;break}else if((g==null?void 0:g.type)==="list"){let h=g,m=h.raw+`
`+n.join(`
`),f=this.list(m);s[s.length-1]=f;let k=f.raw.length>h.raw.length?m.slice(h.raw.length+1,f.raw.length).split(`
`).length:0;if(k>0){let y=n.slice(0,k).join(`
`);r=`${r}
${y}`,a=`${a}
${y}`}if(n=n.slice(k),n.length>0&&!this.rules.other.blockquoteStart.test(n[0]))break;continue}}return{type:"blockquote",raw:r,tokens:s,text:a}}}list(t){var n;let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&((n=this.lexer.state.lastToken)==null?void 0:n.type)==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let r=t,a=()=>r.length-t.length,s=e[1].trim(),o=s.length>1,i={type:"list",raw:"",ordered:o,start:o?+s.slice(0,-1):"",loose:!1,items:[]};s=o?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=o?s:"[*+-]");let l=this.rules.other.listItemRegex(s),u=!1;for(;t;){let g=!1,h="";if(!(e=l.exec(t))||this.rules.block.hr.test(t))break;let m=a();t=t.substring(e[0].length);let f=e[2].split(`
`,1)[0],k=e[1].length,y=this.options.pedantic?se(f,k):f.replace(this.rules.other.leadingSpaceTab,U=>se(U,k)),x=t.split(`
`,1)[0],L=!y.trim(),_=0;if(this.options.pedantic?(_=2,h=y.trimStart()):L?_=k+1:(_=y.search(this.rules.other.nonSpaceChar),_=_>4?1:_,h=y.slice(_),_+=k),L&&this.rules.other.blankLine.test(x)&&(t=t.substring(x.length+1),g=!0),!g){let U=this.rules.other.nextBulletRegex(_),X=this.rules.other.hrRegex(_),q=this.rules.other.fencesBeginRegex(_),Z=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(_):this.rules.other.headingBeginRegex(_),Q=this.rules.other.htmlBeginRegex(_),pt=this.rules.other.blockquoteBeginRegex(_),de=!1;for(;t;){let Ae=t.split(`
`,1)[0],O;if(x=Ae,this.options.pedantic?(x=x.replace(this.rules.other.listReplaceNesting,"  "),O=x):O=x.replace(this.rules.other.leadingSpaceTab,A=>se(A)),q.test(x)||Z.test(x)||Q.test(x)||pt.test(x)||U.test(x)||X.test(x))break;if(O.search(this.rules.other.nonSpaceChar)>=_||!x.trim())h+=`
`+O.slice(_),de=!1;else{if(L)break;let A=y;if(!this.options.pedantic&&!h.includes(`
`)&&!y.includes("	")){let F;for(;!X.test(A)&&(F=this.rules.other.nestedBlockMarker.exec(A));)A=A.slice(F[0].length);if(!A.trim())break}if(A.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||q.test(A)||Z.test(A)||Q.test(A)||X.test(A))break;if(!this.options.pedantic&&!de){let F=y.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(F)||this.rules.block.heading.test(F)||this.rules.block.hr.test(F))break}let ut=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(x)&&this.rules.block.lheading.test(`${y}
${x}`)?`    ${O.replace(/^ {0,3}/,"")}`:x;h+=`
`+ut,de=!0}L=!x.trim(),t=t.substring(Ae.length+1),y=O.slice(_)}}let H=r.slice(m,a());i.loose||(u?i.loose=!0:this.rules.other.doubleBlankLine.test(H)&&(u=!0)),i.items.push({type:"list_item",raw:H,task:!!this.options.gfm&&this.rules.other.listIsTask.test(h),loose:!1,text:h,tokens:[]})}let d=i.items.at(-1);if(d)d.raw=d.raw.trimEnd(),d.text=d.text.trimEnd();else return;i.raw=r.slice(0,a()).trimEnd();let c=[];for(let g of i.items)if(this.lexer.state.top=!1,c.push(this.lexer.inlineQueue.length),g.tokens=this.lexer.blockTokens(g.text,[]),!i.loose){let h=g.tokens.filter(f=>f.type==="space"),m=h.length>0&&h.some(f=>this.rules.other.anyLine.test(f.raw));i.loose=m}for(let g=0;g<i.items.length;g++){let h=i.items[g],m=h.tokens[0];if(h.task&&((m==null?void 0:m.type)==="text"||(m==null?void 0:m.type)==="paragraph")){h.text=h.text.replace(this.rules.other.listReplaceTask,""),m.raw=m.raw.replace(this.rules.other.listReplaceTask,""),m.text=m.text.replace(this.rules.other.listReplaceTask,"");let f=this.lexer.inlineQueue;for(let y=c[g];y<f.length;y++)if(f[y].tokens===m.tokens){f[y].src=f[y].src.replace(this.rules.other.listReplaceTask,"");break}let k=this.rules.other.listTaskCheckbox.exec(h.raw);if(k){let y={type:"checkbox",raw:k[0]+" ",checked:k[0]!=="[ ]"};h.checked=y.checked,i.loose?h.tokens[0]&&["paragraph","text"].includes(h.tokens[0].type)&&"tokens"in h.tokens[0]&&h.tokens[0].tokens?(h.tokens[0].raw=y.raw+h.tokens[0].raw,h.tokens[0].text=y.raw+h.tokens[0].text,h.tokens[0].tokens.unshift(y)):h.tokens.unshift({type:"paragraph",raw:y.raw,text:y.raw,tokens:[y]}):h.tokens.unshift(y)}}else h.task&&(h.task=!1)}if(i.loose)for(let g of i.items){g.loose=!0;for(let h of g.tokens)h.type==="text"&&(h.type="paragraph")}return i}}html(t){var n;let e=this.rules.block.html.exec(t);if(e){if(((n=this.lexer.state.lastToken)==null?void 0:n.type)==="paragraph"&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=Ge(e[0]);return{type:"html",block:!0,raw:r,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:r}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&Oe(e[2],"()")!==-1)return;let n=he(e[1]),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",a=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:M(e[0],`
`),href:r,title:a}}}table(t){var o;let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let n=Ce(e[1]),r=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),a=(o=e[3])!=null&&o.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],s={type:"table",raw:M(e[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let i of r)this.rules.other.tableAlignRight.test(i)?s.align.push("right"):this.rules.other.tableAlignCenter.test(i)?s.align.push("center"):this.rules.other.tableAlignLeft.test(i)?s.align.push("left"):s.align.push(null);for(let i=0;i<n.length;i++)s.header.push({text:n[i],tokens:this.lexer.inline(n[i]),header:!0,align:s.align[i]});for(let i of a)s.rows.push(Ce(i,s.header.length).map((l,u)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:s.align[u]})));return s}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:M(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let n=this.rules.inline.link.exec(t);if(n){let r=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ke(t,n[1],r,this.rules))return;let a=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(a)){if(!this.rules.other.endAngleBracket.test(a))return;let l=M(a.slice(0,-1),"\\");if((a.length-l.length)%2===0)return}else{let l=Oe(n[2],"()");if(l===-2)return;if(l>-1){let u=(n[0].indexOf("!")===0?5:4)+n[1].length+l;n[2]=n[2].substring(0,l),n[0]=n[0].substring(0,u).trim(),n[3]=""}}let s=M(n[0].slice(0,-1),"\\");if((n[0].length-s.length)%2===0)return;let o=n[2],i="";if(this.options.pedantic){let l=this.rules.other.pedanticHrefTitle.exec(o);l&&(o=l[1],i=l[3])}else i=n[3]?n[3].slice(1,-1):"";return o=o.trim(),this.rules.other.startAngleBracket.test(o)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(a)?o=o.slice(1):o=o.slice(1,-1)),Fe(n,{href:o&&o.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(t,e){let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let a=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ke(t,r[1],a,this.rules))return;let s=e[he(r[2]||r[1])];if(!s){let o=r[0].charAt(0);return{type:"text",raw:o,text:o}}return Fe(r,s,r[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let a=r[0][0],s=n===a,o=e.length-t.length,i=o;for(;!this.options.pedantic&&i>0&&e[i-1]===a;)i--;let l=[...e.slice(Math.max(0,i-2),i)].at(-1)??"",u=l==="*"||l==="_"||!!this.rules.inline.punctuation.exec(l);i<o&&(n=l);let d=i<o?u:n==="*"||n==="_"||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let c=r[1]||r[3]||"";if(!c||!n||d){let g=[...r[0]].length-1,h,m,f=g,k=0,y=o-i+g,x=!this.options.pedantic&&!!l.trim()&&(!!c||a==="*"&&!u);if(a!=="*"&&a!=="_")return;let L=a==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,_=ot(this,e,a),H=e.length-t.length+g;if(_<H)return;e=e.slice(-1*t.length+g);let U=_-H;for(L.lastIndex=0;(r=L.exec(e))!==null&&!(r.index>U);){if(h=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!h)continue;if(m=[...h].length,r[3]||r[4]){f+=m;continue}else if((r[5]||r[6]||x)&&y%3&&!((y+m)%3)){if(s&&(r[5]||r[6]))break;k+=m;continue}if(f-=m,f>0)continue;m=Math.min(m,m+f+k);let X=[...r[0]][0].length,q=t.slice(0,g+r.index+X+m);if(Math.min(g,m)%2){let Q=q.slice(1,-1);return{type:"em",raw:q,text:Q,tokens:this.lexer.inlineTokens(Q)}}let Z=q.slice(2,-2);return{type:"strong",raw:q,text:Z,tokens:this.lexer.inlineTokens(Z)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),a=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&a&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let n=this.rules.inline.br.exec(t);if(n)return{type:"br",raw:n[0]}}del(t,e,n=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let a=[...r[0]].length-1,s,o,i=a,l=this.rules.inline.delRDelim,u=lt(this,e),d=e.length-t.length+a;if(u<d)return;e=e.slice(-1*t.length+a);let c=u-d;for(l.lastIndex=0;(r=l.exec(e))!==null&&!(r.index>c);){if(s=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!s||(o=[...s].length,o!==a))continue;if(r[3]||r[4]){i+=o;continue}if(i-=o,i>0)continue;o=Math.min(o,o+i);let g=[...r[0]][0].length,h=t.slice(0,a+r.index+g+o),m=h.slice(a,-a);return{type:"del",raw:h,text:m,tokens:this.lexer.inlineTokens(m)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let n,r;return e[2]==="@"?(n=e[1],r="mailto:"+n):(n=e[1],r=n),{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){var n;let e;if(e=this.rules.inline.url.exec(t)){let r,a;if(e[2]==="@")r=e[0],a="mailto:"+r;else{let s;do s=e[0],e[0]=((n=this.rules.inline._backpedal.exec(e[0]))==null?void 0:n[0])??"";while(s!==e[0]);r=e[0],e[1]==="www."?a="http://"+e[0]:a=e[0]}return{type:"link",raw:e[0],text:r,href:a,autolink:!0,tokens:[{type:"text",raw:r,text:r}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:On(e[0]),escaped:n}}}},P,ht,me,ct,dt,N,R=(N=class{constructor(e){Re(this,P);w(this,"tokens");w(this,"options");w(this,"state");w(this,"inlineQueue");w(this,"tokenizer");this.tokens=[],this.tokens.links=Object.create(null),this.options=e||G,this.options.tokenizer=this.options.tokenizer||new E,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let n={other:T,block:ie.normal,inline:Y.normal};this.options.pedantic?(n.block=ie.pedantic,n.inline=Y.pedantic):this.options.gfm&&(n.block=ie.gfm,this.options.breaks?n.inline=Y.breaks:n.inline=Y.gfm),this.tokenizer.rules=n}static get rules(){return{block:ie,inline:Y}}static lex(e,n){return new N(n).lex(e)}static lexInline(e,n){return new N(n).inlineTokens(e)}lex(e){e=e.replace(T.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let r=this.inlineQueue[n];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],r=!1){var l,u,d;this.tokenizer.lexer=this;let a=this.state.lastToken;this.options.pedantic&&(e=e.replace(T.tabCharGlobal,"    ").replace(T.spaceLine,""));let s=1/0,o,i=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===E.prototype.paragraph;for(;e;){if(e.length<s)s=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=n.at(-1);let c;if((u=(l=this.options.extensions)==null?void 0:l.block)!=null&&u.some(h=>(c=h.call({lexer:this},e,n))?(e=e.substring(c.raw.length),n.push(c),!0):!1))continue;if(c=this.tokenizer.space(e)){e=e.substring(c.raw.length);let h=n.at(-1);c.raw.length===1&&h!==void 0?h.raw+=`
`:n.push(c);continue}if(c=this.tokenizer.code(e)){e=e.substring(c.raw.length);let h=n.at(-1);(h==null?void 0:h.type)==="paragraph"||(h==null?void 0:h.type)==="text"?(h.raw+=(h.raw.endsWith(`
`)?"":`
`)+c.raw,h.text+=`
`+c.text,this.inlineQueue.at(-1).src=h.text):n.push(c);continue}if(c=this.tokenizer.fences(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.heading(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.hr(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.blockquote(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.list(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.html(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.def(e)){e=e.substring(c.raw.length);let h=n.at(-1);(h==null?void 0:h.type)==="paragraph"||(h==null?void 0:h.type)==="text"?(h.raw+=(h.raw.endsWith(`
`)?"":`
`)+c.raw,h.text+=`
`+c.raw,this.inlineQueue.at(-1).src=h.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),n.push(c));continue}if(c=this.tokenizer.table(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.lheading(e)){e=e.substring(c.raw.length),n.push(c);continue}let g=e;if((d=this.options.extensions)!=null&&d.startBlock){let h=1/0,m=e.slice(1),f;this.options.extensions.startBlock.forEach(k=>{f=k.call({lexer:this},m),typeof f=="number"&&f>=0&&(h=Math.min(h,f))}),h<1/0&&h>=0&&(g=e.substring(0,h+1))}if(this.state.top&&(c=this.tokenizer.paragraph(g))){let h=n.at(-1);(r||h===o&&i)&&(h==null?void 0:h.type)==="paragraph"?(h.raw+=(h.raw.endsWith(`
`)?"":`
`)+c.raw,h.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=h.text,o=h):(n.push(c),o=c),r=g.length!==e.length,e=e.substring(c.raw.length);continue}if(c=this.tokenizer.text(e)){e=e.substring(c.raw.length);let h=n.at(-1);(h==null?void 0:h.type)==="text"?(h.raw+=(h.raw.endsWith(`
`)?"":`
`)+c.raw,h.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=h.text):n.push(c);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=a,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(r[0])&&e.charAt(r.index-1)!=="!")return!0;for(let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let a=r[0],s=a.lastIndexOf("[");if(!(a.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,he(a.slice(s+1,-1))))&&!(s>1&&this.linkInText(a.slice(1,s-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return K(this,P,ht).call(this,e,n)}finally{this.state.linkParenPossible=r}}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},P=new WeakSet,ht=function(e,n){var s;let r=e.includes("*")||e.includes("_")||e.includes("~"),a=r||(s=this.options.hooks)!=null&&s.emStrongMask||this.tokenizer.emStrong!==E.prototype.emStrong||this.tokenizer.del!==E.prototype.del?K(this,P,dt).call(this,e):e;if(!r)return K(this,P,me).call(this,e,a,n);Fn(this.tokenizer,a);try{return K(this,P,me).call(this,e,a,n)}finally{Kn(this.tokenizer)}},me=function(e,n,r){var i,l,u;let a=!1,s="",o=1/0;for(;e;){if(e.length<o)o=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}a||(s=""),a=!1;let d;if((l=(i=this.options.extensions)==null?void 0:i.inline)!=null&&l.some(h=>(d=h.call({lexer:this},e,r))?(e=e.substring(d.raw.length),r.push(d),!0):!1))continue;if(d=this.tokenizer.escape(e)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.tag(e)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.link(e)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(d.raw.length);let h=r.at(-1);d.type==="text"&&(h==null?void 0:h.type)==="text"?(h.raw+=d.raw,h.text+=d.text):r.push(d);continue}let c=e[0];if(c==="*"||c==="_"){let h=n.length-e.length;if(ot(this.tokenizer,n,c)<=h){let m=1;for(;m<e.length&&e.charCodeAt(m)===c.charCodeAt(0);)m++;let f=e.substring(0,m),k=r.at(-1);(k==null?void 0:k.type)==="text"&&!k.escaped?(k.raw+=f,k.text+=f):r.push({type:"text",raw:f,text:f,escaped:!1}),e=e.substring(m),s=c,a=!0;continue}}else if(c==="~"){let h=n.length-e.length;if(lt(this.tokenizer,n)<=h){let m=1;for(;m<e.length&&e.charCodeAt(m)===126;)m++;let f=e.substring(0,m),k=r.at(-1);(k==null?void 0:k.type)==="text"&&!k.escaped?(k.raw+=f,k.text+=f):r.push({type:"text",raw:f,text:f,escaped:!1}),e=e.substring(m),s=c,a=!0;continue}}if(d=this.tokenizer.emStrong(e,n,s)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.codespan(e)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.br(e)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.del(e,n,s)){e=e.substring(d.raw.length),r.push(d);continue}if(d=this.tokenizer.autolink(e)){e=e.substring(d.raw.length),r.push(d);continue}if(!this.state.inLink&&(d=this.tokenizer.url(e))){e=e.substring(d.raw.length),r.push(d);continue}let g=e;if((u=this.options.extensions)!=null&&u.startInline){let h=1/0,m=e.slice(1),f;this.options.extensions.startInline.forEach(k=>{f=k.call({lexer:this},m),typeof f=="number"&&f>=0&&(h=Math.min(h,f))}),h<1/0&&h>=0&&(g=e.substring(0,h+1))}if(d=this.tokenizer.inlineText(g)){e=e.substring(d.raw.length),d.raw.slice(-1)!=="_"&&(s=d.raw.slice(-1)),a=!0;let h=r.at(-1);(h==null?void 0:h.type)==="text"?(h.raw+=d.raw,h.text+=d.text):r.push(d);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return r},ct=function(e){let{blockSkip:n,tag:r,autolink:a}=this.tokenizer.rules.inline,s="",o=0,i;for(n.lastIndex=0;i=n.exec(e);){let l=i.index+(i[2]?i[2].length:0),u=i.index+i[0].length;if(e.charAt(l)==="<"){let d=e.slice(l),c=r.exec(d)||a.exec(d);if(!c){n.lastIndex=l+1;continue}u=l+c[0].length,n.lastIndex=u}s+=e.slice(o,l)+"["+"a".repeat(u-l-2)+"]",o=u}return s+e.slice(o)},dt=function(e){var r,a;let n=e;if(this.tokens.links&&e.includes("[")){let s=this.tokenizer.rules.inline.reflinkSearch,o=i=>{let l=i.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,he(i.slice(l+1,-1))))return i;if(l>1&&i.charAt(0)!=="!"){let u=i.slice(1,l-1);if(this.linkInText(u))return"["+u.replace(s,o)+"]["+"a".repeat(i.length-l-2)+"]"}return"["+"a".repeat(i.length-2)+"]"};n=n.replace(s,o)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(s,o,i)=>i?"+".repeat(s.length):o?o+s.slice(o.length,-o.length).replace(/`/g,"+")+o:s),n=K(this,P,ct).call(this,n),n=((a=(r=this.options.hooks)==null?void 0:r.emStrongMask)==null?void 0:a.call({lexer:this},n))??n,n},N),ce=class{constructor(t){w(this,"options");w(this,"parser");this.options=t||G}space(t){return""}code({text:t,lang:e,escaped:n}){var s;let r=(s=(e||"").match(T.notSpaceStart))==null?void 0:s[0],a=t?t.replace(T.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+S(r)+'">'+(n?a:S(a,!0))+`</code></pre>
`:"<pre><code>"+(n?a:S(a,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,n=t.start,r="";for(let o=0;o<t.items.length;o++){let i=t.items[o];r+=this.listitem(i)}let a=e?"ol":"ul",s=e&&n!==1?' start="'+n+'"':"";return"<"+a+s+`>
`+r+"</"+a+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",n="";for(let a=0;a<t.header.length;a++)n+=this.tablecell(t.header[a]);e+=this.tablerow({text:n});let r="";for(let a=0;a<t.rows.length;a++){let s=t.rows[a];n="";for(let o=0;o<s.length;o++)n+=this.tablecell(s[o]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${S(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:r,autolink:a}){let s=a?S(n,!0):this.parser.parseInline(r),o=Ne(t);if(o===null)return s;t=S(o,a);let i='<a href="'+t+'"';return e&&(i+=' title="'+S(e)+'"'),i+=">"+s+"</a>",i}image({href:t,title:e,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let a=Ne(t);if(a===null)return S(n);t=a;let s=`<img src="${S(t)}" alt="${S(n)}"`;return e&&(s+=` title="${S(e)}"`),s+=">",s}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:S(t.text)}},Se=class{constructor(){w(this,"parser")}strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},D=class fe{constructor(e){w(this,"options");w(this,"renderer");w(this,"textRenderer");this.options=e||G,this.options.renderer=this.options.renderer||new ce,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Se,this.textRenderer.parser=this}static parse(e,n){return new fe(n).parse(e)}static parseInline(e,n){return new fe(n).parseInline(e)}parse(e){var r,a;this.renderer.parser=this;let n="";for(let s=0;s<e.length;s++){let o=e[s];if((a=(r=this.options.extensions)==null?void 0:r.renderers)!=null&&a[o.type]){let l=o,u=this.options.extensions.renderers[l.type].call({parser:this},l);if(u!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(l.type)){n+=u===!1?"":u??"";continue}}let i=o;switch(i.type){case"space":{n+=this.renderer.space(i);break}case"hr":{n+=this.renderer.hr(i);break}case"heading":{n+=this.renderer.heading(i);break}case"code":{n+=this.renderer.code(i);break}case"table":{n+=this.renderer.table(i);break}case"blockquote":{n+=this.renderer.blockquote(i);break}case"list":{n+=this.renderer.list(i);break}case"checkbox":{n+=this.renderer.checkbox(i);break}case"html":{n+=this.renderer.html(i);break}case"def":{n+=this.renderer.def(i);break}case"paragraph":{n+=this.renderer.paragraph(i);break}case"text":{n+=this.renderer.text(i);break}default:{let l='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return n}parseInline(e,n=this.renderer){var a,s;this.renderer.parser=this;let r="";for(let o=0;o<e.length;o++){let i=e[o];if((s=(a=this.options.extensions)==null?void 0:a.renderers)!=null&&s[i.type]){let u=this.options.extensions.renderers[i.type].call({parser:this},i);if(u!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(i.type)){r+=u===!1?"":u??"";continue}}let l=i;switch(l.type){case"escape":{r+=n.text(l);break}case"html":{r+=n.html(l);break}case"link":{r+=n.link(l);break}case"image":{r+=n.image(l);break}case"checkbox":{r+=n.checkbox(l);break}case"strong":{r+=n.strong(l);break}case"em":{r+=n.em(l);break}case"codespan":{r+=n.codespan(l);break}case"br":{r+=n.br(l);break}case"del":{r+=n.del(l);break}case"text":{r+=n.text(l);break}default:{let u='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(u),"";throw new Error(u)}}}return r}},oe,ee=(oe=class{constructor(t){w(this,"options");w(this,"block");this.options=t||G}preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?R.lex:R.lexInline}provideParser(t=this.block){return t?D.parse:D.parseInline}},w(oe,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens","emStrongMask"])),w(oe,"passThroughHooksRespectAsync",new Set(["preprocess","postprocess","processAllTokens"])),oe);function z(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var Hn=class{constructor(...t){w(this,"defaults",be());w(this,"options",this.setOptions);w(this,"parse",this.parseMarkdown(!0));w(this,"parseInline",this.parseMarkdown(!1));w(this,"Parser",D);w(this,"Renderer",ce);w(this,"TextRenderer",Se);w(this,"Lexer",R);w(this,"Tokenizer",E);w(this,"Hooks",ee);this.use(...t)}walkTokens(t,e){var r,a;let n=[];for(let s of t)switch(z(n,e.call(this,s)),s.type){case"table":{let o=s;for(let i of o.header)z(n,this.walkTokens(i.tokens,e));for(let i of o.rows)for(let l of i)z(n,this.walkTokens(l.tokens,e));break}case"list":{let o=s;z(n,this.walkTokens(o.items,e));break}default:{let o=s;(a=(r=this.defaults.extensions)==null?void 0:r.childTokens)!=null&&a[o.type]?this.defaults.extensions.childTokens[o.type].forEach(i=>{let l=o[i].flat(1/0);z(n,this.walkTokens(l,e))}):o.tokens&&z(n,this.walkTokens(o.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(a=>{if(!a.name)throw new Error("extension name required");if("renderer"in a){let s=e.renderers[a.name];s?e.renderers[a.name]=function(...o){let i=a.renderer.apply(this,o);return i===!1&&(i=s.apply(this,o)),i}:e.renderers[a.name]=a.renderer}if("tokenizer"in a){if(!a.level||a.level!=="block"&&a.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let s=e[a.level];s?s.unshift(a.tokenizer):e[a.level]=[a.tokenizer],a.start&&(a.level==="block"?e.startBlock?e.startBlock.push(a.start):e.startBlock=[a.start]:a.level==="inline"&&(e.startInline?e.startInline.push(a.start):e.startInline=[a.start]))}"childTokens"in a&&a.childTokens&&(e.childTokens[a.name]=a.childTokens)}),r.extensions=e),n.renderer){let a=this.defaults.renderer||new ce(this.defaults);for(let s in n.renderer){if(!(s in a))throw new Error(`renderer '${s}' does not exist`);if(["options","parser"].includes(s))continue;let o=s,i=n.renderer[o],l=a[o];a[o]=(...u)=>{let d=i.apply(a,u);return d===!1&&(d=l.apply(a,u)),d===!1?"":d??""}}r.renderer=a}if(n.tokenizer){let a=this.defaults.tokenizer||new E(this.defaults);for(let s in n.tokenizer){if(!(s in a))throw new Error(`tokenizer '${s}' does not exist`);if(["options","rules","lexer"].includes(s))continue;let o=s,i=n.tokenizer[o],l=a[o];a[o]=(...u)=>{let d=i.apply(a,u);return d===!1&&(d=l.apply(a,u)),d}}r.tokenizer=a}if(n.hooks){let a=this.defaults.hooks||new ee;for(let s in n.hooks){if(!(s in a))throw new Error(`hook '${s}' does not exist`);if(["options","block"].includes(s))continue;let o=s,i=n.hooks[o],l=a[o];ee.passThroughHooks.has(s)?a[o]=u=>{if(a.options.async&&ee.passThroughHooksRespectAsync.has(s))return(async()=>{let c=await i.call(a,u);return l.call(a,c)})();let d=i.call(a,u);return l.call(a,d)}:a[o]=(...u)=>{if(a.options.async)return(async()=>{let c=await i.apply(a,u);return c===!1&&(c=await l.apply(a,u)),c})();let d=i.apply(a,u);return d===!1&&(d=l.apply(a,u)),d}}r.hooks=a}if(n.walkTokens){let a=this.defaults.walkTokens,s=n.walkTokens;r.walkTokens=function(o){let i=[];return z(i,s.call(this,o)),a&&z(i,a.call(this,o)),i}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return R.lex(t,e??this.defaults)}parser(t,e){return D.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let r={...n},a={...this.defaults,...r},s=this.onError(!!a.silent,!!a.async);if(this.defaults.async===!0&&r.async===!1)return s(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return s(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return s(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(a.hooks&&(a.hooks.options=a,a.hooks.block=t),a.async)return(async()=>{let o=a.hooks?await a.hooks.preprocess(e):e,i=await(a.hooks?await a.hooks.provideLexer(t):t?R.lex:R.lexInline)(o,a),l=a.hooks?await a.hooks.processAllTokens(i):i;a.walkTokens&&await Promise.all(this.walkTokens(l,a.walkTokens));let u=await(a.hooks?await a.hooks.provideParser(t):t?D.parse:D.parseInline)(l,a);return a.hooks?await a.hooks.postprocess(u):u})().catch(s);try{a.hooks&&(e=a.hooks.preprocess(e));let o=(a.hooks?a.hooks.provideLexer(t):t?R.lex:R.lexInline)(e,a);a.hooks&&(o=a.hooks.processAllTokens(o)),a.walkTokens&&this.walkTokens(o,a.walkTokens);let i=(a.hooks?a.hooks.provideParser(t):t?D.parse:D.parseInline)(o,a);return a.hooks&&(i=a.hooks.postprocess(i)),i}catch(o){return s(o)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let r="<p>An error occurred:</p><pre>"+S(n.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(n);throw n}}},C=new Hn;function v(t,e){return C.parse(t,e)}v.options=v.setOptions=function(t){return C.setOptions(t),v.defaults=C.defaults,Qe(v.defaults),v};v.getDefaults=be;v.defaults=G;function Un(...t){return C.use(...t),v.defaults=C.defaults,Qe(v.defaults),v}v.use=Un;v.walkTokens=function(t,e){return C.walkTokens(t,e)};v.parseInline=C.parseInline;v.Parser=D;v.parser=D.parse;v.Renderer=ce;v.TextRenderer=Se;v.Lexer=R;v.lexer=R.lex;v.Tokenizer=E;v.Hooks=ee;v.parse=v;v.options;v.setOptions;v.walkTokens;v.parseInline;D.parse;R.lex;const Xn=Object.assign({"../posts/1p1d.md":Et,"../posts/life_thoughts.md":Nt,"../posts/ln.md":Ct,"../posts/looped_transformers.md":Gt,"../posts/pd_disaggregation_at_home_blog_post.md":Ot,"../posts/spec_decode.md":Ft});function Zn(t){const e=t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);if(!e)return[{},t];const n={};for(const r of e[1].split(/\r?\n/)){const a=r.indexOf(":");a>0&&(n[r.slice(0,a).trim()]=r.slice(a+1).trim().replace(/^["']|["']$/g,""))}return[n,t.slice(e[0].length)]}const ue=Object.entries(Xn).map(([t,e])=>{const[n,r]=Zn(e),a=t.split("/").pop().replace(/\.md$/,"");return{slug:a,body:r,title:n.title||a,date:n.date||"",summary:n.summary||"",contents:n.contents==="true"}}).sort((t,e)=>e.date.localeCompare(t.date)),Qn=t=>v.parse(t.body),Jn=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");function Yn({bodyRef:t,slug:e}){const[n,r]=$.useState([]),[a,s]=$.useState(0);return $.useEffect(()=>{const o=t.current;if(!o)return;const i=Array.from(o.querySelectorAll("h2, h3")),l=new Set,u=g=>g.innerText.replace("↑ contents","").trim(),d=i.map((g,h)=>{const m=Jn(u(g))||`section-${h}`;let f=m,k=2;for(;l.has(f);)f=`${m}-${k++}`;return l.add(f),g.id=f,f});r(i.map((g,h)=>({id:d[h],text:g.innerText,level:g.tagName})));const c=()=>{let g=0;i.forEach((h,m)=>{h.getBoundingClientRect().top<=120&&(g=m)}),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&(g=i.length-1),s(g)};return c(),window.addEventListener("scroll",c,{passive:!0}),()=>window.removeEventListener("scroll",c)},[t,e]),n.length<2?null:p.jsx("nav",{className:"post-toc","aria-label":"Sections",children:n.map((o,i)=>p.jsx("button",{className:`toc-bar${i===a?" active":""}${o.level==="H3"?" sub":""}`,onClick:()=>{var l;return(l=document.getElementById(o.id))==null?void 0:l.scrollIntoView({behavior:"smooth",block:"start"})},title:o.text,"aria-label":o.text,"aria-current":i===a?"true":void 0},o.id))})}const Ve=[{key:"like",char:"👍"},{key:"love",char:"❤️"},{key:"fire",char:"🔥"},{key:"think",char:"🤔"}],We="https://abacus.jasoncameron.dev",He="harvestingmoon.github.io";function er({slug:t}){const[e,n]=$.useState({}),[r,a]=$.useState({});$.useEffect(()=>{try{a(JSON.parse(localStorage.getItem(`react:${t}`))||{})}catch{a({})}let o=!0;const i=l=>{try{return JSON.parse(l).value}catch{return}};return Ve.forEach(({key:l})=>{fetch(`${We}/get/${He}/react-${t}-${l}`).then(u=>u.text()).then(u=>{const d=i(u);o&&typeof d=="number"&&n(c=>({...c,[l]:d}))}).catch(()=>{})}),()=>{o=!1}},[t]);const s=async o=>{if(r[o])return;const i={...r,[o]:!0};a(i);try{localStorage.setItem(`react:${t}`,JSON.stringify(i))}catch{}n(l=>({...l,[o]:(l[o]||0)+1}));try{const l=await fetch(`${We}/hit/${He}/react-${t}-${o}`),u=JSON.parse(await l.text()).value;typeof u=="number"&&n(d=>({...d,[o]:u}))}catch{}};return p.jsx("div",{className:"post-reactions",children:Ve.map(({key:o,char:i})=>p.jsxs("button",{className:"reaction","aria-pressed":!!r[o],"aria-label":`React with ${i}`,disabled:!!r[o],onClick:()=>s(o),children:[i,(e[o]||0)>0&&p.jsx("span",{children:e[o]})]},o))})}function tr({bodyRef:t,slug:e}){return $.useEffect(()=>{const n=t.current;if(!n)return;const r=n.querySelector("#contents")||n;n.querySelectorAll("h2").forEach(a=>{if(a.id==="contents"||a.querySelector(".to-contents"))return;const s=document.createElement("button");s.type="button",s.className="to-contents",s.textContent="↑ contents",s.title="Back to contents",s.addEventListener("click",()=>{r.scrollIntoView({behavior:"smooth",block:"start"})}),a.appendChild(s)})},[t,e]),null}function nr({path:t}){const e=t.replace(/^#\/blog\/?/,""),n=e?ue.find(i=>i.slug===e):null,r=$.useRef(null),[a,s]=$.useState(null);$.useEffect(()=>{if(!r.current)return;let i=!1;return jt(async()=>{const{default:l}=await import("./auto-render-C0vWE8Zb.js");return{default:l}},[]).then(({default:l})=>{i||!r.current||l(r.current,{delimiters:[{left:"$$",right:"$$",display:!0},{left:"$",right:"$",display:!1},{left:"\\(",right:"\\)",display:!1},{left:"\\[",right:"\\]",display:!0}],throwOnError:!1})}),()=>{i=!0}},[n]),$.useEffect(()=>{if(!a)return;const i=l=>{l.key==="Escape"&&s(null)};return window.addEventListener("keydown",i),document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",i),document.body.style.overflow=""}},[a]);const o=i=>{var h,m,f,k;const l=(m=(h=i.target).closest)==null?void 0:m.call(h,".post-body img");if(l){s({src:l.currentSrc||l.src,alt:l.alt});return}const u=(k=(f=i.target).closest)==null?void 0:k.call(f,'a[href^="#"]');if(!u)return;const d=u.getAttribute("href");if(d.startsWith("#/"))return;const c=d.slice(1);i.preventDefault();const g=document.getElementById(c)||Array.from(document.querySelectorAll(".post-body [id]")).find(y=>y.id.startsWith(c));g==null||g.scrollIntoView({behavior:"smooth",block:"start"})};return e&&!n?p.jsxs("section",{style:{marginTop:32},children:[p.jsxs("p",{style:{marginBottom:12},children:["No post called “",e,"”."]}),p.jsx("p",{style:{fontSize:13},children:p.jsx("a",{href:"#/blog",children:"← all writing"})})]}):n?p.jsxs("article",{style:{marginTop:32},children:[p.jsx("h1",{style:{fontSize:22,fontWeight:700,margin:"0 0 4px"},children:n.title}),p.jsx("p",{style:{fontSize:13,color:"var(--muted)",marginBottom:24},children:n.date}),p.jsx("div",{className:"post-body",ref:r,onClick:o,dangerouslySetInnerHTML:{__html:Qn(n)}}),p.jsx(er,{slug:n.slug}),p.jsx(Yn,{bodyRef:r,slug:n.slug}),n.contents&&p.jsx(tr,{bodyRef:r,slug:n.slug}),a&&p.jsx("div",{className:"lightbox",onClick:()=>s(null),onKeyDown:i=>i.key==="Escape"&&s(null),role:"dialog","aria-modal":"true","aria-label":"Image preview, click or press Escape to close",children:p.jsx("img",{src:a.src,alt:a.alt})})]}):p.jsxs("section",{style:{marginTop:32},children:[p.jsx("h1",{style:{fontSize:22,fontWeight:700,marginBottom:24},children:"writing"}),ue.length===0&&p.jsx("p",{children:"Nothing here yet."}),ue.map(i=>p.jsxs("div",{className:"post-item",children:[p.jsx("p",{style:{marginBottom:2},children:p.jsx("a",{href:`#/blog/${i.slug}`,style:{fontWeight:600},children:i.title})}),p.jsx("p",{style:{fontSize:13,color:"var(--muted)",marginBottom:2},children:i.date}),i.summary&&p.jsx("p",{style:{fontSize:14,color:"var(--muted)"},children:i.summary})]},i.slug))]})}const rr=()=>localStorage.getItem("theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");function ar(){const[t,e]=$.useState(rr);$.useEffect(()=>{document.documentElement.dataset.theme=t,localStorage.setItem("theme",t)},[t]);const n=t==="dark";return p.jsx("button",{className:"theme-toggle",onClick:()=>e(n?"light":"dark"),"aria-label":n?"Switch to light mode":"Switch to dark mode",title:n?"Light mode":"Dark mode",children:n?"☀":"☾"})}function Ue({path:t}){const e=t.startsWith("#/blog/")?{label:"← writing",href:"#/blog"}:t.startsWith("#/blog")?{label:"← home",href:"#/"}:null;return p.jsxs("div",{className:"top-bar",children:[e&&p.jsx("a",{href:e.href,children:e.label}),p.jsx(ar,{})]})}function ir(){const[t,e]=$.useState(window.location.hash);return $.useEffect(()=>{const n=()=>e(window.location.hash);return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),t.startsWith("#/blog")?p.jsxs(p.Fragment,{children:[p.jsx(Ue,{path:t}),p.jsx(nr,{path:t})]}):p.jsxs(p.Fragment,{children:[p.jsx(Ue,{path:t}),p.jsx(Rt,{}),p.jsx(Dt,{}),p.jsx(Pt,{}),p.jsx(It,{}),p.jsx(Mt,{}),p.jsx(zt,{})]})}_t.createRoot(document.getElementById("root")).render(p.jsx(wt.StrictMode,{children:p.jsx(ir,{})}));
