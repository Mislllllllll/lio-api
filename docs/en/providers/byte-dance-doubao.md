# ByteDance (Doubao / Volcengine) — Provider Guide

**Website**: [console.volcengine.com/ark](https://console.volcengine.com/ark)  
**API Base URL**: `https://ark.cn-beijing.volces.com`  
**Channel Type**: VolcEngine (also Coze, Jimeng, DoubaoVideo)  
**Status**: Fully supported

---

## Overview

**ByteDance** — the parent company of TikTok/Douyin — has invested heavily in AI through its **Volcengine** (火山引擎) cloud platform. Their **Doubao** model family is one of the best values in the AI market, offering competitive quality at extremely low prices. ByteDance also has a **video generation** subsidiary with **Seedream** (image-to-video / text-to-video) and **Jimeng** (AI image generation), and **Coze** (扣子), their multi-provider AI bot platform.

**Key Differentiators:**
- Extremely competitive pricing — some of the cheapest models available
- Doubao Pro 1.5 rivals GPT-4o in quality
- Video generation with Seedream (doubao-seedream, seedance)
- Image generation with Jimeng
- Long context windows (up to 256K tokens)
- Thinking/reasoning models (Doubao 1.5 Thinking Pro)

---

## Supported Models

### Chat Models

| Model ID | Type | Description |
|----------|------|-------------|
| `Doubao-pro-32k` | Chat | Pro model, 32K context |
| `Doubao-pro-128k` | Chat | Pro model, 128K context |
| `Doubao-pro-4k` | Chat | Pro model, 4K context |
| `Doubao-lite-32k` | Chat | Lightweight, 32K context |
| `Doubao-lite-128k` | Chat | Lightweight, 128K context |
| `Doubao-lite-4k` | Chat | Lightweight, 4K context |
| `Doubao-1.5-pro-32k` | Chat | Latest Doubao Pro 1.5 |
| `Doubao-1.5-pro-256k` | Chat | Doubao Pro 1.5 with 256K context |
| `Doubao-1.5-lite-32k` | Chat | Latest Doubao Lite |
| `Doubao-1.5-thinking-pro` | Reasoning | Doubao with chain-of-thought reasoning |

### Video Generation (Seedream)

| Model ID | Type | Description |
|----------|------|-------------|
| `doubao-seedream-4-0-250828` | Video | Text-to-video / image-to-video generation |
| `seedream-4-0-250828` | Video | Seedream alias |
| `doubao-seedance-1-0-pro-250528` | Video | Dance/motion video generation |
| `seedance-1-0-pro-250528` | Video | Dance alias |
| `doubao-seed-1-6-thinking-250715` | Video | Video thinking model |
| `seed-1-6-thinking-250715` | Video | Video thinking alias |

### Image Generation (Jimeng)

| Model ID | Type | Description |
|----------|------|-------------|
| `jimeng_high_aes_general_v21_L` | Image | High-aesthetic image generation |

---

## Configuration

### 1. Get Your API Key
- Go to [console.volcengine.com/ark](https://console.volcengine.com/ark)
- Sign up for a Volcengine account
- Enable the **Ark** (方舟) model service
- Create an API key in the API Key Management section

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- For chat models, set **Type** to `VolcEngine`
- For Jimeng (image), set **Type** to `Jimeng`
- For video, set **Type** to `DoubaoVideo`
- Enter your API key
- Save

### 3. Create Token and Use

---

## Usage Examples

### Chat with Doubao

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "Doubao-pro-128k",
    "messages": [
      {"role": "user", "content": "Tell me about machine learning."}
    ]
  }'
```

### Image Generation (Jimeng)

```bash
curl http://localhost:3000/v1/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "jimeng_high_aes_general_v21_L",
    "prompt": "A serene mountain landscape at sunset"
  }'
```

---

## Pricing (Approximate)

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------:|-----------------------:|
| Doubao-lite-32k | $0.08 | $0.12 |
| Doubao-pro-32k | $0.30 | $0.60 |
| Doubao-1.5-lite-32k | $0.20 | $0.40 |
| Doubao-1.5-pro-32k | $0.40 | $1.20 |
| Doubao-1.5-thinking-pro | $1.20 | $2.40 |

---

## Tips

- ByteDance's models offer the best price/performance ratio among Chinese providers
- Use `Doubao-lite` for cost-sensitive applications; `Doubao-pro` for quality-sensitive ones
- The Seedream video models are worth trying for short video generation
- Coze channel provides access to multiple models (Doubao, DeepSeek, Qwen) through a single ByteDance key
- Long context models (128K, 256K) are very affordable compared to US equivalents

---

> **Back to [Provider Index](../index.md)**
