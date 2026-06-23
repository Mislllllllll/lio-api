# Baidu ERNIE — Provider Guide

**Website**: [cloud.baidu.com](https://cloud.baidu.com/doc/WENXINWORKSHOP/index.html)  
**API Base URL**: `https://aip.baidubce.com` (v2: `https://qianfan.baidubce.com`)  
**Channel Type**: Baidu or BaiduV2  
**Status**: Fully supported

---

## Overview

**Baidu** is often called "the Google of China", and their **ERNIE** (Enhanced Representation through Knowledge Integration) model series is one of the most mature and comprehensive LLM families in the Chinese market. ERNIE 4.0 is Baidu's flagship model, trained on Baidu's vast search, knowledge graph, and content ecosystem. Baidu offers both a legacy API (Baidu) and a newer "Qianfan" platform API (BaiduV2) with broader model support.

**Key Differentiators:**
- One of the most comprehensive model lineups — from tiny to frontier
- Deep integration with Baidu's knowledge graph and search data
- Excellent Chinese language understanding
- ERNIE Speed offers great performance at very low cost
- BaiduV2 channel also supports DeepSeek models through Baidu's platform

---

## Supported Models

### Baidu Channel (Legacy)

| Model ID | Type | Description |
|----------|------|-------------|
| `ERNIE-4.0-8K` | Chat | Flagship model. Best quality. |
| `ERNIE-3.5-8K` | Chat | Previous generation flagship. |
| `ERNIE-Speed-8K` | Chat | Fast, cost-efficient option. |
| `ERNIE-Speed-128K` | Chat | Speed variant with 128K context. |
| `ERNIE-Lite-8K-0922` | Chat | Lightweight model. |
| `ERNIE-Tiny-8K` | Chat | Smallest, fastest ERNIE. |
| `Embedding-V1` | Embedding | Text embedding for RAG. |
| `bge-large-zh` | Embedding | Chinese-optimized embedding. |
| `bge-large-en` | Embedding | English-optimized embedding. |

### BaiduV2 Channel (Qianfan Platform)

| Model ID | Type | Description |
|----------|------|-------------|
| `ernie-4.0-8k-latest` | Chat | Latest ERNIE 4.0 |
| `ernie-4.0-turbo-8k` | Chat | Faster ERNIE 4.0 |
| `ernie-4.0-turbo-128k` | Chat | ERNIE 4.0 with 128K context |
| `ernie-3.5-8k-preview` | Chat | ERNIE 3.5 preview |
| `ernie-3.5-128k` | Chat | ERNIE 3.5 with 128K context |
| `ernie-speed-8k` | Chat | Fast, cheap ERNIE |
| `ernie-speed-128k` | Chat | Fast with 128K context |
| `ernie-lite-pro-128k` | Chat | Lite with 128K context |
| `deepseek-v3` | Chat | DeepSeek V3 via Baidu |
| `deepseek-r1` | Reasoning | DeepSeek R1 via Baidu |

---

## Configuration

### 1. Get Your API Key
- Go to [console.bce.baidu.com](https://console.bce.baidu.com) (Baidu Cloud Console)
- Enable the "Qianfan" (千帆) service
- Create an API key under security credentials
- You will typically get an **API Key** and **Secret Key** pair

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `Baidu` or `BaiduV2`
- Enter your API Key and Secret Key (format depends on version)
- Save

### 3. Create Token and Use
- Create a token and use with any OpenAI SDK

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "ERNIE-4.0-8K",
    "messages": [
      {"role": "user", "content": "Explain the Chinese economic reform in simple terms."}
    ]
  }'
```

---

## Tips

- Use `BaiduV2` channel for the latest models and broader selection
- ERNIE-Speed variants offer excellent value for high-volume applications
- Baidu's embedding models work well for Chinese-language RAG pipelines
- The BaiduV2 channel also gives access to DeepSeek models through Baidu's platform
- ERNIE 4.0 is particularly strong on Chinese language and cultural knowledge

---

> **Back to [Provider Index](../index.md)**
