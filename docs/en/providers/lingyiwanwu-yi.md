# 01.AI / LingyiWanwu (Yi) — Provider Guide

**Website**: [platform.lingyiwanwu.com](https://platform.lingyiwanwu.com)  
**API Base URL**: `https://api.lingyiwanwu.com`  
**Channel Type**: LingYiWanWu  
**Status**: Fully supported

---

## Overview

**LingyiWanwu** (零一万物) — also known as **01.AI** — was founded by **Dr. Kai-Fu Lee**, a legendary figure in AI who previously led Google China, Microsoft Research Asia, and Apple's AI efforts. Their **Yi** model family includes both open-weight and proprietary models. Yi models are known for their strong multilingual performance and efficient architecture. Yi-Lightning is particularly popular for its speed and cost efficiency.

**Key Differentiators:**
- Founded by Kai-Fu Lee — world-renowned AI expert
- Strong multilingual performance (English + Chinese)
- Yi-Lightning is extremely fast and cost-effective
- Open-weight models available (Yi-1.5 series)
- Long context variants (Yi-200K)

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `yi-large` | Chat | Flagship model, top quality |
| `yi-large-turbo` | Chat | Fast variant of Yi-Large |
| `yi-large-preview` | Chat | Preview of next Yi model |
| `yi-large-rag` | Chat | Optimized for RAG use cases |
| `yi-medium` | Chat | Balanced quality/speed |
| `yi-medium-200k` | Chat | Medium with 200K context |
| `yi-vision` | Vision | Multimodal (image understanding) |
| `yi-spark` | Chat | Lightweight, fastest model |

---

## Configuration

### 1. Get Your API Key
- Register at [platform.lingyiwanwu.com](https://platform.lingyiwanwu.com)
- Navigate to API Key management
- Create a new API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `LingYiWanWu`
- Enter your Yi API key
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "yi-large",
    "messages": [
      {"role": "user", "content": "Explain the transformer architecture."}
    ]
  }'
```

---

## Tips

- `yi-large-turbo` offers excellent speed with minimal quality loss
- `yi-medium-200k` is great for long document processing at a budget price
- `yi-vision` handles image understanding (OCR, image description)
- Yi models have strong English proficiency
- Yi-Spark is one of the cheapest options if you need fast, simple responses

---

> **Back to [Provider Index](../index.md)**
