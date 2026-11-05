# LLMs: readability rewrite log

- p1-pytorch-tensors.html: done — experiment callout, shape/dtype lists, tables for the bf16 sum, copies and TFLOPS, fix callouts
- p2-autograd-and-training-loops.html: done — experiment callout for the latency problem, tables for learning rates, zero_grad, overfit test and memory; fix callouts
- p3-neural-network-building-blocks.html: done — experiment callout, softmax failure/fix split into h3s, tables for stable softmax, per-token loss and LayerNorm vs RMSNorm; interview answers in paragraphs
- p4-probability-for-language-models.html: done — shorter leads, entropy h3, tables for sampling and underflow, perplexity readings as a list, log-space and fast-training tips, interview answers in paragraphs
- p5-text-bytes-and-unicode.html: done — tokeniser setup callout, length units and UTF-8 byte roles as lists, tables for NFC/NFKC and spaces vs tabs, fix callouts for streaming and filters
- p6-matrix-multiplies-and-flops.html: done — dot-product and cosine table, FLOP formula on its own line, rules-of-thumb h3, bandwidth/compute limits as lists, roofline rows table, MFU/decoding tips and cache caveat
- p7-gpu-memory-budgets.html: done — experiment callout, dtype bytes as a list, tables for training bytes and allocator numbers, activations split into h3s, KV-cache and OOM fix callouts, interview answers in paragraphs
- p8-hugging-face-and-model-files.html: done — experiment callout, model-card and safetensors parts as lists, tables for repo sizes, load timings, EOS tokens and the pickle canary, revision/licence/pickle h3s, fix callouts, interview answers split
- 01-what-an-llm-is.html: done — experiment callout, first-token table, side-effects warn, greedy/KV and stopping as lists, base vs chat as a list, how-to-read list and h3s, template tip, interview answers split
- 02-tokenisation-bpe.html: done — experiment callout, characters-vs-words table, merge loop as ordered steps, merge/encoding/pre-tokenisation h3s, hello-ids and training-mix tables, vocab-size findings as lists, surprises list, interview answers split
- 03-embeddings.html: done — experiment callout, lookup timing table, neighbours/baseline/analogy h3s with baseline table and analogy warn, tying pros and cons list, row-rounding proof callout, added and undertrained token h3s, interview answers split
- 04-self-attention.html: done — experiment callout, earlier-models and Q/K/V lists, check results as a list, scaling and fused-kernel readings as lists with tips, causal-mask table, GPT-2 reproduction h3, FlashAttention steps as a list, interview answers split
- 05-multi-head-attention-and-positions.html: done — experiment callout, GPT-2 head split as steps, cost list and timing table, shuffle test split out, position warn, learned/sinusoidal list and similarity table, RoPE distance table with why/limits h3s, ablation warn and distance h3, scaling methods list, interview answers split
