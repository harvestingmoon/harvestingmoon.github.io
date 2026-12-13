---
title: loopity loop transformers 
date: 2026-12-03
summary: about loop transformers
contents: true
---


## Loopity loop xformers

Recently, there have been lots of hype regarding loop transformers as many frontier labs are using it. 
![alt text](/posts/post_three/frontier.png)

I want to do a short write up regarding this architecture so as to actually unds the hype behind this.

I will first cover on the earliest instance of this idea, talk about some math theory behind it (probably focusing more on computation / efficiency and also talk on more about the future applications of this model)

## a brief history

As wild as the current hype feels, looping a Transformer isn't actually a new invention as it traces all the way back to July 2018 with Google Brain's [**Universal Transformer**](https://arxiv.org/abs/1807.03819) (Dehghani et al.), introduced barely a year after the original Transformer paper. 

Instead of stacking $N$ distinct layers with separate weights, it fed tokens repeatedly through a single weight-tied Transformer block across depth, pairing it with Adaptive Computation Time (ACT) so simpler tokens could exit early while harder ones kept iterating.

From there, the idea quietly evolved across a few distinct waves before exploding into frontier LLMs in late 2026:

Models like **ALBERT** reused weights across layers mainly to shrink checkpoint sizes, while **Deep Equilibrium Models (DEQ)** pushed looping to its mathematical limit by solving directly for an infinite-depth fixed point.
  
Researchers proved that weight-tied looped Transformers act like programmable iterative solvers executing multi-step algorithms (like gradient descent in-context) far more sample efficiently than standard unrolled stacks.

note: 
```
for a full list of papers on this i have added it to the footnote 
``` 

Then, now we have the likes of **Z.ai's GLM-5.4**, **GPT-6 Astra**, **Thinking Machines' Inkling 2 Mini**, and **SenseNova-Loop-9B**.

![alt text](/posts/post_three/arch.png)

## and what caused this wave??

So, what makes this arch so convincing that frontier labs are willing to bet a shit ton of compute too? 

a few quick google searches and thread searching points to these culprits 

Work on [**Recurrent Depth**](https://arxiv.org/abs/2502.05171) (Geiping et al., Feb 2025) and [**Ouro**](https://arxiv.org/abs/2510.25741) (Zhu et al., Oct 2025) 

### Recurrent Depth: 

The recipe split the network into unshared Prelude entry layers, a weight-tied Recurrent Core looped $r$ times, and unshared Coda exit layers (unfolding 8 physical layers into 132 effective layers at $r=32$), while re-injecting the initial encoded input at every step so the latent state never drifted or forgot the prompt. 

![alt text](/posts/post_three/origin.png)

By sampling the loop count $r$ randomly per batch during training and backpropagating only through the final 8 iterations, the model learned a general iterative refinement operator that could be dialed up zero-shot at inference buying deeper multi-step reasoning on memory-bandwidth-bound hardware without inflating parameter count or output token length.

### Ouro

Ouro then fueled this idea by scaling looped pre-training up to 7.7 trillion tokens across 1.4B and 2.6B models. This matches dense baselines 2–3× their size (up to 12B parameters) and gives labs the empirical proof they needed to bet serious compute on depth recurrence. 

Instead of just unrolling blindly, ByteDance attached the LM head to every single loop step ($r = 1 \dots 4$) and trained an entropy-regularized exit gate so trivial tokens could bail out early while harder reasoning tokens kept iterating. 

![alt text](/posts/post_three/ouro.png)

More importantly, their synthetic "physics of language models" ablations nailed down *why* looping actually works: reusing weights does not store extra factual knowledge (both looped and standard models cap out at roughly 2 bits per parameter), but it massively boosts **knowledge manipulation**, that is letting small models compose facts across multi-hop reasoning and math without blowing up parameter budgets.


## some math

First, if you feed a Transformer's output straight back into itself, small rounding errors compound until the hidden state blows up or collapses. 

Re-injecting the original encoded prompt $e$ at every step ($s_{r+1} = F_\theta(s_r, e)$) anchors the computation. 

Mathematically, as long as the block shrinks errors slightly on each pass ($\gamma < 1$), the **Banach Fixed-Point Theorem** guarantees the hidden state converges exponentially fast toward a single stable answer $s^*(e)$, no matter where it started:

$$\|s_r - s^*(e)\|_2 \le \gamma^r \|s_0 - s^*(e)\|_2$$

Second, **random loop counts make backprop cheap and prevent "overthinking."** If you always train with 4 loops, the model memorizes a 4-step script and falls apart if you run 8 loops at test time. Sampling the loop count randomly during training forces every pass to behave like an iterative solver (similar to gradient descent) that gets closer to the answer on *every* step rather than oscillating. 

Better yet, because errors shrink by $\gamma^r$, you don't need to store gradients for all $R$ loops during training. Instead, backpropagating through just the last $k$ steps approximates the true infinite-depth gradient (via a Neumann series) while leaving behind a tiny, exponentially decaying tail:

$$\frac{\partial s^*}{\partial \theta} \approx \left(\sum_{j=0}^{k-1} J_s^j\right) \frac{\partial F_\theta}{\partial \theta}, \quad \text{dropped error} \propto \frac{\gamma^k}{1-\gamma}$$

Third, there is a fundamental **asymmetry between memorizing facts and reasoning over them**. Think of a model's parameters $\theta$ like a hard drive and its loop depth $R$ like CPU clock cycles.

By Shannon's information bounds, reusing the same weights $R$ times adds zero new storage a looped model still caps out at roughly **2 bits of memorized facts per parameter**, no matter how many times you loop it. 

A standard shallow Transformer sits in a parallel circuit class ($\text{TC}^0$) that struggles with multi-hop variable tracking in a single pass. Looping a block $R$ times stretches its sequential circuit depth to $O(R)$, turning a small, memory-bound model into an iterative reasoning engine without adding a single byte of weights.

While stretching circuit depth to $O(R)$ lets a compact model run an iterative dynamical solver in latent space crushing structured math, code, and multi-hop logic without burning thousands of Chain-of-Thought tokens, interpretability probes show it isn't secretly reciting clean English steps inside its hidden states, just settling toward continuous fixed-point attractors. As a result, looping hits sharp diminishing returns past a handful of passes and still stumbles on open-ended reasoning or knowledge-heavy problems where a 2-bit-per-parameter "hard drive" simply lacks the memorized facts, no matter how many times you spin the CPU (all while still paying $R\times$ the sequential FLOPs and an extra KV-cache tax unless engineered around.)

Now i dont want to focus on the reasoning part but rather i want to cover a bit on how they are exponentially being improved (in particular memory)

Note: these are purely from some of the research papers i've seen. As they are still new (Dec 2026)

### some optimizations ive leearnt

Naive looped Transformers solve parameter bloat only to blow up KV-cache memory: because every recursion writes its own Key-Value states across $L$ layers and $N$ tokens, cache space scales linearly with loop count $R$ as $\mathcal{O}(N \cdot L \cdot R)$. 

To collapse that back down to standard $\mathcal{O}(N \cdot L)$ memory, MELT ([Vendrell & Masdemont, May 2026](https://arxiv.org/abs/2605.07721)) and Looped Prediction Transformers (LPT) ([Oct 2026](https://arxiv.org/abs/2610.02383)) replace per-loop caches with a single shared KV memory updated across passes via a learnable gate, thus keeping independent per-loop entries only for a tiny sliding window $\omega \ll N$ of recent tokens, shrinking total cache slots from $L \cdot N \cdot R$ down to $L \cdot [N + (R - 1)\omega]$ and cutting context memory by roughly $4\times$ (76–79%).

A second wave attacks space by eliminating redundant states inside the loop itself: h-LPT ([Oct 2026](https://arxiv.org/abs/2610.02383)) swaps most softmax attention layers inside the repeated block for linear recurrence (like Gated DeltaNet), compressing their per-loop history into a constant-size state matrix $S_r \in \mathbb{R}^{d_k \times d_v}$ independent of sequence length $N$. 

Meanwhile, FlashLoop ([Yang & Liu, Sep 2026](https://arxiv.org/abs/2609.29812)) exploits the fact that hidden states barely budge in deeper passes,freezing inactive token rows and quantizing only the small cross-loop KV deltas $\Delta K_r = K_r - K_{r-1}$ rather than full caches, slashing KV storage by up to 82.8% with zero retraining.

On the model-compression side, LoopQuant ([Zhao et al., Oct 2026](https://arxiv.org/abs/2610.16368)) tackles why standard low-bit post-training quantization (PTQ) breaks looped Transformers. The issue is because the exact same weights $\theta$ process shifting hidden states $H^{(r)}$ at every iteration, naive static quantization scales amplify rounding errors $u_r = r_r(\hat{H}^{(r-1)})$ exponentially across passes. 

LoopQuant resolves this without retraining by assigning higher bit-widths to sensitive early iterations and aggressive low-bit quantization to later passes once representations stabilize.

In production serving engines like vLLM and SGLang, however, none of these cross-loop KV-sharing or residual-quantization schemes are native defaults yet. Mainstream engines are heavily optimized for static-depth prefix reuse (like SGLang's RadixAttention or vLLM's PagedAttention), whereas looped architectures break standard one-layer-one-KV-page assumptions. 


Today, shipping looped models (such as Ouro, GLM-5.4, or Inkling 2 Mini) relies either on unrolling the loops into standard static layers, paying the full $\mathcal{O}(N \cdot L \cdot R)$ KV tax—or running custom research kernels (like FlashLoop's PyTorch/Triton patches) rather than out-of-the-box serving engine flags. There was however a general paper regarding the state of looped xformers and the issues arising (https://arxiv.org/html/2611.35712v2#S1) but nothing else...

![alt text](/posts/post_three/meme.png)

Well at the end of the day just know that all roads lead back to recurring models lOl.

## Resources

Papers

1. **Universal Transformers** (Mostafa Dehghani et al., 2018) ([arXiv:1807.03819](https://arxiv.org/abs/1807.03819))
2. **ALBERT: A Lite BERT for Self-supervised Learning of Language Representations** (Zhenzhong Lan et al., 2019) ([arXiv:1909.11942](https://arxiv.org/abs/1909.11942))
3. **Deep Equilibrium Models** (Shaojie Bai, J. Zico Kolter, Vladlen Koltun, 2019) ([arXiv:1909.01377](https://arxiv.org/abs/1909.01377))
4. **Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach** (Jonas Geiping et al., 2025) ([arXiv:2502.05171](https://arxiv.org/abs/2502.05171))
5. **Scaling Latent Reasoning via Looped Language Models** (Ouro, Rui-Jie Zhu et al., 2025) ([arXiv:2510.25741](https://arxiv.org/abs/2510.25741))
6. **Memory-Efficient Looped Transformer: Decoupling Compute from Memory in Looped Language Models** (MELT, Pau Vendrell and Josep Masdemont, 2026) ([arXiv:2605.07721](https://arxiv.org/abs/2605.07721))
7. **The Surprising Effectiveness of Shared Memory in Looped Transformers** (LPT and h-LPT, 2026) ([arXiv:2610.02383](https://arxiv.org/abs/2610.02383))
8. **FlashLoop: Fast and Memory-Efficient Looped Transformers via Lazy Updates** (Yang and Liu, 2026) ([arXiv:2609.29812](https://arxiv.org/abs/2609.29812))
9. **LoopQuant: Accurate and Efficient Post-Training Quantization for Looped Transformers** (Zhao et al., 2026) ([arXiv:2610.16368](https://arxiv.org/abs/2610.16368))
10. **Looped Transformers: Architecture, Training, and Inference** (2026) ([arXiv:2611.35712](https://arxiv.org/abs/2611.35712))

Models referenced

GLM-5.4 (Z.ai), GPT-6 Astra (OpenAI), Inkling 2 Mini (Thinking Machines), SenseNova-Loop-9B (SenseTime), and Ouro (ByteDance), all of which ship some form of depth recurrence.

Serving and kernels mentioned

SGLang's RadixAttention and vLLM's PagedAttention for static-depth prefix reuse, plus the FlashLoop PyTorch and Triton patches for looped KV handling.