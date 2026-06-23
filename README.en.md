<div align="center">

![LIO API](/web/default/public/logo.png)

# LIO API

**A unified gateway to the best Chinese and global AI models — all behind a single OpenAI-compatible API.**

<p align="center">
  <a href="./README.md">中文</a> |
  <strong>English</strong> |
  <a href="./README.fr.md">Français</a> |
  <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/Calcium-Ion/new-api/main/LICENSE">
    <img src="https://img.shields.io/github/license/Calcium-Ion/new-api?color=brightgreen" alt="license">
  </a>
  <a href="https://github.com/Calcium-Ion/new-api/releases/latest">
    <img src="https://img.shields.io/github/v/release/Calcium-Ion/new-api?color=brightgreen&include_prereleases" alt="release">
  </a>
  <a href="https://hub.docker.com/r/CalciumIon/new-api">
    <img src="https://img.shields.io/docker/pulls/calciumion/new-api" alt="docker pulls">
  </a>
  <a href="https://goreportcard.com/report/github.com/Calcium-Ion/new-api">
    <img src="https://goreportcard.com/badge/github.com/Calcium-Ion/new-api" alt="GoReportCard">
  </a>
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-why-new-api">Why LIO API</a> •
  <a href="#-supported-providers">Supported Providers</a> •
  <a href="#-documentation">Documentation</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-help-support">Help</a>
</p>

</div>

---

## Access the Chinese AI Ecosystem with Zero Friction

**China is now home to some of the world's most advanced and cost-effective AI models.** DeepSeek R1 rivals OpenAI o1 at 1/20th the cost. Qwen3 goes toe-to-toe with GPT-4o. Kimi K2 handles 1M+ token contexts. MiniMax voice synthesis competes with ElevenLabs — and most of these models cost 5-50x less than their US counterparts.

LIO API gives you a single, self-hosted gateway to **14+ Chinese providers** alongside global providers like OpenAI, Anthropic, Google, and AWS — all behind a unified OpenAI-compatible interface. Point any OpenAI SDK at it and you instantly have access to the best of both worlds.

> **New to Chinese LLMs?** Read our [Chinese LLM Ecosystem Guide](./docs/en/chinese-llm-ecosystem.md) for a deep dive into the landscape, model comparisons, and use-case recommendations.

---

## Quick Start

```bash
# Start LIO API with Docker
docker run --name new-api -d --restart always \
  -p 3000:3000 \
  -v ./data:/data \
  calciumion/new-api:latest

# Open http://localhost:3000, add a DeepSeek API key as a channel,
# create a token, and start making requests with any OpenAI SDK:

curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-token" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "Hello from LIO API!"}]
  }'
```

### Python

```python
from openai import OpenAI
client = OpenAI(base_url="http://localhost:3000/v1", api_key="sk-your-token")
response = client.chat.completions.create(
    model="deepseek-reasoner",
    messages=[{"role": "user", "content": "Solve for x: 2x + 5 = 13"}]
)
print(response.choices[0].message.content)
```

---

## Why LIO API

| Problem | Solution |
|---------|----------|
| Chinese providers require separate accounts, SDKs, and auth flows | **One API for all providers** — OpenAI-compatible interface for every model |
| US models are expensive at scale | **Save 5-50x** by routing to cost-effective Chinese model alternatives |
| No unified usage tracking or billing | **Dashboard with quotas, rate limits, and cost analytics** per user and per model |
| Vendor lock-in | **Switch between providers instantly** by changing one parameter: `"model"` |
| Data privacy concerns | **Self-hosted** — your keys and data never leave your infrastructure |
| Multi-instance management | **Weighted load balancing, automatic retry, and failover** across channels |

**What makes Chinese LLMs worth your attention:**

- **DeepSeek R1/V4** — Reasoning that matches o1 at a fraction of the price
- **Qwen3-235B-A22B** — GPT-4o-class performance in a MoE architecture
- **Kimi K2** — 1M+ token context windows for whole-codebase analysis
- **Doubao 1.5 Pro** — Frontier quality at $0.40/M input tokens
- **MiniMax Speech** — ElevenLabs-competitive voice synthesis
- **Hunyuan / Seedream** — Text-to-video generation

---

## Supported Providers

### Chinese Providers

| Provider | Models | Category |
|----------|--------|----------|
| **DeepSeek** | `deepseek-chat`, `deepseek-reasoner`, `deepseek-v4-*` | Reasoning, Chat |
| **Alibaba (Qwen)** | `qwen-turbo`, `qwen-plus`, `qwen-max`, `qwq-32b`, `qwen3-235b-a22b` | Chat, Reasoning, Embedding |
| **Zhipu AI (GLM)** | `chatglm_pro`, `chatglm_turbo`, Claude-compatible endpoints | Chat, Coding |
| **Moonshot (Kimi)** | `kimi-k2.5`, `kimi-k2-thinking`, `kimi-k2-turbo` | MoE Chat, Reasoning |
| **Baidu (ERNIE)** | `ERNIE-4.0-8K`, `ERNIE-Speed-128K`, embeddings | Chat, Embedding |
| **ByteDance (Doubao)** | `Doubao-pro-*`, `Doubao-1.5-*`, `Doubao-1.5-thinking-pro` | Chat, Reasoning |
| **ByteDance (Jimeng)** | `jimeng_high_aes_general_v21_L` | Image Generation |
| **ByteDance (Coze)** | Multi-provider access via single key | Chat, Reasoning |
| **Tencent (Hunyuan)** | `hunyuan-pro`, `hunyuan-standard-256K` | Chat, Video |
| **01.AI (Yi)** | `yi-large`, `yi-medium`, `yi-vision`, `yi-spark` | Chat, Vision |
| **MiniMax** | `MiniMax-M2.7`, `speech-*`, `image-01` | Chat, TTS, Image |
| **iFlyTek (Spark)** | `SparkDesk-v4.0`, `SparkDesk-v3.5` | Chat, Voice |
| **360 (Zhinao)** | `360gpt2-pro`, `360gpt-turbo`, embeddings | Chat, Embedding |
| **SiliconFlow** | 100+ open-source models (Qwen, DeepSeek, GLM, Yi, Llama, etc.) | Hub, Embedding, Image |
| **MokaAI** | `m3e-large`, `m3e-base`, `m3e-small` | Embedding |

### Global Providers

| Provider | Category |
|----------|----------|
| **OpenAI** | Chat, Image, Audio, Embedding, Realtime |
| **Anthropic (Claude)** | Chat (Messages format), Thinking |
| **Google (Gemini)** | Chat, Vision, Thinking |
| **AWS Bedrock** | Chat, Foundation Models |
| **Azure** | OpenAI-compatible via Azure |
| **xAI (Grok)** | Chat |
| **Mistral AI** | Chat |
| **Cohere** | Chat, Rerank |
| **Perplexity** | Search-grounded chat |
| **Cloudflare Workers AI** | Serverless inference |
| **Replicate** | Open-source model hosting |
| **OpenRouter** | Multi-provider gateway |
| **Ollama** | Local models |
| **Vertex AI (Google)** | Enterprise AI platform |

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Unified API** | One OpenAI-compatible endpoint for 30+ providers |
| **Format Conversion** | OpenAI <-> Claude, OpenAI -> Gemini, and more |
| **Reasoning Models** | Full support for DeepSeek R1, QwQ-32B, Gemini Thinking, Claude Thinking |
| **Streaming** | SSE-based streaming with `reasoning_content` support |
| **Realtime API** | WebSocket-based real-time sessions (including Azure) |
| **Rate Limiting** | Per-user and per-model rate limiting |
| **Retry & Failover** | Automatic retry on failure, weighted random selection |
| **Usage Tracking** | Token counting, cost accounting, and billing |
| **Multi-language UI** | Chinese, English, French, Japanese |
| **OAuth Login** | GitHub, Discord, LinuxDO, Telegram, OIDC |
| **Stripe Integration** | Payment processing for API access |
| **Self-Hosted** | Full data control — deploy with Docker on your infrastructure |

---

## Documentation

| Resource | Link |
|----------|------|
| **Chinese LLM Ecosystem Guide** | [docs/en/chinese-llm-ecosystem.md](./docs/en/chinese-llm-ecosystem.md) |
| **Provider Guides** | [docs/en/providers/](./docs/en/providers/) |
| **Configuration Guide** | [docs/en/configuration/channel-setup.md](./docs/en/configuration/channel-setup.md) |
| **API Reference** | [docs/en/api-reference/openai-compatible.md](./docs/en/api-reference/openai-compatible.md) |
| **Official Documentation** | [/docs/](/docs/) |
| **Installation Guide** | [/docs/](/docs/configuration/channel-setup/) |
| **Environment Variables** | [/docs/configuration/channel-setup/#environment-variables](/docs/configuration/channel-setup/#environment-variables) |
| **FAQ** | [/docs/](/docs/) |

---

## Deployment

### Docker (Quick Start)

```bash
docker run --name new-api -d --restart always \
  -p 3000:3000 \
  -v ./data:/data \
  calciumion/new-api:latest
```

### Docker Compose (Recommended for Production)

```bash
git clone https://github.com/QuantumNous/new-api.git
cd new-api
docker-compose up -d
```

### Requirements

| Component | Requirement |
|-----------|-------------|
| **Database** | SQLite (default) or MySQL >= 5.7.8 or PostgreSQL >= 9.6 |
| **Container** | Docker / Docker Compose |

> **Note:** For multi-node deployments, set `SESSION_SECRET` and `CRYPTO_SECRET` environment variables.

---

## Help & Support

| Resource | Link |
|----------|------|
| **Official Docs** | [/docs/](/docs/) |


---

## License

This project is open source under the MIT License. See [LICENSE](./LICENSE) for details.

<div align="center">

<sub>Made with love by the LIO API team</sub>

</div>
