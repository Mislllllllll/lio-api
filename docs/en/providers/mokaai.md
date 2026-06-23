# MokaAI — Provider Guide

**Website**: [moka.ai](https://moka.ai)  
**API Base URL**: `https://api.moka.ai`  
**Channel Type**: MokaAI  
**Status**: Fully supported

---

## Overview

**MokaAI** (北京莫卡) specializes in **embedding models** for text representation. Their **M3E** (Moka Massive Mixed Embedding) models are widely used in the Chinese AI ecosystem for semantic search, text classification, and RAG (Retrieval-Augmented Generation) pipelines. M3E models support both Chinese and English text.

**Key Differentiators:**
- Dedicated embedding models optimized for Chinese text
- Good multilingual support (Chinese + English)
- Lightweight and fast inference
- Widely adopted in the Chinese developer community

---

## Supported Models

| Model ID | Dimensions | Description |
|----------|-----------|-------------|
| `m3e-large` | 1024 | Largest embedding model, best quality |
| `m3e-base` | 768 | Balanced quality and speed |
| `m3e-small` | 512 | Fastest, most lightweight |

---

## Configuration

### 1. Get Your API Key
- Register at [moka.ai](https://moka.ai)
- Create an API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `MokaAI`
- Enter your API key
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "m3e-large",
    "input": "Text to embed for semantic search"
  }'
```

---

## Tips

- M3E models are best suited for Chinese text embedding and RAG pipelines
- For English-dominant use cases, consider OpenAI's `text-embedding-3-*` or BGE models via SiliconFlow
- `m3e-base` offers the best balance for most use cases

---

> **Back to [Provider Index](../index.md)**
