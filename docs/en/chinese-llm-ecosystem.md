# Chinese LLM Ecosystem Guide

## Why Chinese AI Models Matter Right Now

Over the past two years, China has emerged as one of the most dynamic competitive forces in AI. Chinese LLMs have gone from "catching up" to genuinely competing with — and in some areas surpassing — frontier US models. The landscape shifted dramatically in late 2024 when **DeepSeek R1** demonstrated reasoning capabilities on par with OpenAI o1 at roughly 1/20th the cost. Since then, the race has only accelerated.

This guide is for international developers who want to understand what's available, why they should care, and how to start using these models through LIO API.

---

## The Landscape at a Glance

| Provider | Parent Company | Flagship Model(s) | Key Strength | Equivalent US Competitor |
|----------|---------------|-------------------|--------------|-------------------------|
| **DeepSeek** | DeepSeek (Hangzhou) | R1 (reasoning), V3 (chat), V4 (next-gen) | Cost-effective reasoning, open weights | OpenAI o1 / GPT-4o |
| **Alibaba Qwen** | Alibaba Group | Qwen3-235B-A22B, QwQ-32B, Qwen2.5 series | Broad model family, strong across all benchmarks | GPT-4o / Claude 3.5 Sonnet |
| **Zhipu GLM** | Zhipu AI (Beijing) | GLM-4, GLM-4-Plus | Strong reasoning and coding, Claude-compatible API | Claude 3 / GPT-4 |
| **Moonshot Kimi** | Moonshot AI (Beijing) | K2, K2-Thinking | Ultra-long context (1M+ tokens), MoE reasoning | GPT-4o / Claude Opus |
| **Baidu ERNIE** | Baidu | ERNIE 4.0, ERNIE 3.5, ERNIE Speed | Comprehensive model ecosystem, mature platform | GPT-4 / GPT-3.5 |
| **ByteDance Doubao** | ByteDance (TikTok parent) | Doubao Pro 1.5, Doubao Thinking Pro, Seedream (video) | Extremely competitive pricing, multimodal | GPT-4o mini / Sora |
| **Tencent Hunyuan** | Tencent | Hunyuan Pro, Hunyuan Standard | Text + image + video generation | GPT-4o / Midjourney |
| **01.AI Yi** | LingyiWanwu (Beijing) | Yi-Large, Yi-Lightning, Yi-Vision | Strong open-weight models, fast inference | GPT-4o / Llama 3 |
| **MiniMax** | MiniMax (Shanghai) | MiniMax-M2.5, M2.7, Hailuo Video | Voice synthesis, video generation, text | GPT-4o / ElevenLabs / Sora |
| **iFlyTek Spark** | iFlyTek | Spark 4.0, Spark 3.5 | Voice-optimized, multimodal, education | GPT-4o / Whisper |
| **360 Zhinao** | 360 Group | 360GPT2-Pro, 360GPT-Pro | Enterprise safety, Chinese language expertise | GPT-4 / Claude |
| **SiliconFlow** | SiliconFlow (Beijing) | Hosts 100+ open-source models | Model hub for open-weight ecosystem | Together AI / Fireworks AI |

---

## What Makes Chinese LLMs Different

### 1. Cost Efficiency
The single biggest differentiator. Chinese LLMs are aggressively priced — often 5-50x cheaper than equivalent US models.

- **DeepSeek R1**: ~$0.55/M input tokens vs OpenAI o1 at ~$15/M for reasoning tokens
- **Qwen-Max**: ~$2/M input tokens vs GPT-4o at ~$5/M
- **Doubao Pro 1.5**: ~$0.40/M input tokens — some of the cheapest frontier-quality models available
- **DeepSeek V4**: ~$0.27/M tokens for chat

This makes them ideal for:
- High-volume applications (chatbots, customer service)
- Cost-sensitive startups
- Data processing pipelines that run millions of tokens daily

### 2. Long Context Windows
Chinese models compete aggressively on context length:

| Model | Max Context |
|-------|------------|
| Kimi K2 | 1M+ tokens |
| Qwen-Max | 128K tokens |
| ERNIE 3.5 | 128K tokens |
| Doubao Pro | 256K tokens |
| MiniMax M2.5 | 128K tokens |
| Tencent Hunyuan | 256K tokens |
| Yi-200K | 200K tokens |

Compare this to GPT-4o's 128K and Claude 3.5 Sonnet's 200K. For long-document analysis, codebase understanding, or conversation history, Kimi's 1M+ context is genuinely transformative.

### 3. Unique Capabilities
Chinese providers offer capabilities that are harder to find or significantly more expensive from US providers:

- **Video Generation**: Tencent Hunyuan Video, ByteDance Seedream (Jimeng), MiniMax Hailuo Video
- **Voice Synthesis**: MiniMax speech models, iFlyTek Spark voice interaction
- **Image Generation**: MiniMax image-01, Tencent Hunyuan Image, ByteDance Seedance
- **R1-Style Reasoning**: DeepSeek R1, Kimi K2-Thinking, QwQ-32B — available at much lower cost
- **Claude-Compatible APIs**: Zhipu GLM offers Claude-format endpoints with strong coding performance

### 4. Open-Weight Models
Many Chinese companies release serious open-weight models:
- **Qwen2.5** (0.5B-72B): One of the most popular open-source model families globally
- **DeepSeek V2/V3/R1**: R1 is the most talked-about open-weight reasoning model
- **Yi-1.5** (6B-34B): Strong multilingual options
- **GLM-4-9B**: Competitive 9B model
- **InternLM2.5** (7B-20B): From Shanghai AI Lab

These models are hosted by SiliconFlow and can be accessed through LIO API.

---

## When Should You Use Chinese LLMs?

| Use Case | Recommended Provider(s) |
|----------|------------------------|
| Cost-sensitive reasoning | DeepSeek R1, QwQ-32B |
| High-volume chat | DeepSeek V3, Qwen-Plus, Doubao Pro |
| Long-document analysis | Kimi K2, Yi-200K, ERNIE 128K |
| Code generation | DeepSeek, Zhipu GLM, Qwen-Coder |
| Video generation | Tencent Hunyuan, ByteDance Seedream, MiniMax Hailuo |
| Voice/TTS | MiniMax speech, iFlyTek Spark |
| Chinese language optimization | ERNIE, Qwen, GLM, Spark |
| Open-source model hub | SiliconFlow (100+ models) |
| Drop-in OpenAI replacement | Any — all use OpenAI-compatible API |

---

## Important Considerations

### Data Privacy
- LIO API is self-hosted — your API keys and data never leave your infrastructure
- Chinese providers have their own data policies; check their terms of service
- For sensitive workloads, you can route through LIO API locally and use Chinese providers' APIs

### Network Connectivity
- Most Chinese APIs are accessible from the US without a VPN, though latency varies
- Some providers offer US-region endpoints (e.g., DeepSeek, Qwen via Alibaba Cloud International)
- LIO API supports proxy configuration per channel for optimized routing

### Pricing and Currency
- Chinese providers price in Chinese Yuan (CNY) or USD depending on the provider
- LIO API lets you set custom price ratios per channel
- Some providers offer free tier credits for new users

### Quality Comparison
The gap between Chinese and US models has narrowed dramatically but is not zero:
- **Top-tier** (matching US frontier): DeepSeek R1, Qwen3-235B, Kimi K2
- **Upper-tier** (close match): Qwen-Max, GLM-4, ERNIE 4.0, Yi-Large
- **Mid-tier** (good value): Doubao Pro, Hunyuan Pro, MiniMax M2.5
- **Budget** (highly cost-effective): Doubao Lite, Qwen-Turbo, ERNIE Speed

---

## Getting Started

1. [Deploy LIO API](/docs/configuration/channel-setup/) with Docker
2. Create accounts at the providers you want to use
3. Add each provider as a "channel" in the LIO API dashboard
4. Start making requests with any OpenAI SDK

Each provider has its own guide in this documentation with model lists, configuration steps, and code examples.

---

> **Next**: Browse the [Provider Guides](./providers/deepseek.md) to get started with your first Chinese LLM.
