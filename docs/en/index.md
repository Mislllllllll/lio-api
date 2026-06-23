<div align="center">

# LIO API — English Documentation

**Your gateway to the best Chinese and global AI models, unified under a single OpenAI-compatible API.**

</div>

---

## Documentation Index

| Section | Description |
|---------|-------------|
| [Chinese LLM Ecosystem Guide](./chinese-llm-ecosystem.md) | A comprehensive overview of China's AI landscape — why it matters, what models are available, and how they compare to US alternatives. |
| [SaaS Business Model](./business-model.md) | How to run LIO API as a hosted service — register users, sell API access, and collect payments via Stripe. |
| Provider Guides | Individual deep-dives for each Chinese LLM provider. |
| [Configuration Guide](./configuration/channel-setup.md) | How to configure channels (API providers) and environment variables. |
| [API Reference](./api-reference/openai-compatible.md) | The OpenAI-compatible API surface exposed by LIO API. |

---

## Supported Chinese LLM Providers

| Provider | Flag | Best Known For | Docs |
|----------|------|----------------|------|
| DeepSeek | China | Reasoning (R1), general chat (V3) — world-class performance at a fraction of OpenAI's cost | [Guide](./providers/deepseek.md) |
| Alibaba Cloud (Qwen) | China | Qwen3/2 series — versatile foundation models rivaling GPT-4o and Claude | [Guide](./providers/alibaba-qwen.md) |
| Zhipu AI (GLM) | China | GLM-4 series — strong reasoning and coding, available via Claude-compatible endpoints | [Guide](./providers/zhipu-glm.md) |
| Moonshot AI (Kimi) | China | Kimi K2 — huge context windows, Mixture-of-Experts reasoning | [Guide](./providers/moonshot-kimi.md) |
| Baidu (ERNIE) | China | ERNIE 4.0 — comprehensive model family for text, embedding, and fine-tuning | [Guide](./providers/baidu-ernie.md) |
| ByteDance (Doubao) | China | Doubao Pro/Lite — highly competitive pricing; video generation (Seedream, Jimeng) | [Guide](./providers/byte-dance-doubao.md) |
| Tencent (Hunyuan) | China | Hunyuan Pro/Standard — text, image, and video generation | [Guide](./providers/tencent-hunyuan.md) |
| 01.AI / LingyiWanwu (Yi) | China | Yi-Large, Yi-Lightning — strong open-weight models | [Guide](./providers/lingyiwanwu-yi.md) |
| MiniMax | China | M2.5/M2.7 models — text, voice synthesis, image generation | [Guide](./providers/minimax.md) |
| iFlyTek (Spark) | China | Spark Desk — optimized for voice, multimodal interaction | [Guide](./providers/xunfei-spark.md) |
| 360 Zhinao | China | 360GPT series — enterprise-grade LLMs for content safety and Chinese language tasks | [Guide](./providers/360-zhinao.md) |
| SiliconFlow | China | Hosts 100+ open-source models (Qwen, Llama, DeepSeek, etc.) — one API for the open-weight ecosystem | [Guide](./providers/siliconflow.md) |
| Coze (ByteDance) | China | Multi-provider platform — access Doubao, DeepSeek, Qwen, GLM, and more through a single channel | [Guide](./providers/coze.md) |
| MokaAI | China | M3E embedding models — lightweight multilingual text embeddings for RAG pipelines | [Guide](./providers/mokaai.md) |

---

## Quick Start

```bash
# 1. Start LIO API with Docker
docker run --name new-api -d --restart always \
  -p 3000:3000 \
  -e TZ=Asia/Shanghai \
  -v ./data:/data \
  calciumion/new-api:latest

# 2. Open the dashboard at http://localhost:3000
# 3. Add a channel (e.g., DeepSeek) with your API key
# 4. Create a token and start making requests

# 5. Use any OpenAI SDK to make requests
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-token" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

---

## Why Chinese LLMs?

Chinese AI models have made extraordinary strides. DeepSeek R1 matches or exceeds OpenAI o1 on reasoning benchmarks at a fraction of the cost. Qwen3 models rival GPT-4o and Claude 3.5 Sonnet. Kimi K2 delivers Mixture-of-Experts reasoning at GPT-4 scale with 1M+ token context windows. Chinese providers often offer significantly lower pricing — sometimes 10-50x cheaper per token — while delivering competitive quality.

LIO API unifies all these providers behind a single OpenAI-compatible gateway, so you can:
- Use a single API key and format to access 14+ Chinese providers
- Switch between providers effortlessly
- Monitor usage, set rate limits, and manage billing in one dashboard
- Deploy privately with Docker for full data control

---

> See the [Chinese LLM Ecosystem Guide](./chinese-llm-ecosystem.md) for a deep dive into why Chinese AI models matter for your next project.
