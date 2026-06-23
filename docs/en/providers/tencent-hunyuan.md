# Tencent Hunyuan — Provider Guide

**Website**: [cloud.tencent.com/product/hunyuan](https://cloud.tencent.com/product/hunyuan)  
**API Base URL**: `https://hunyuan.tencentcloudapi.com`  
**Channel Type**: Tencent  
**Status**: Fully supported

---

## Overview

**Tencent** — one of the world's largest technology companies (WeChat, Tencent Games, QQ) — developed **Hunyuan** (混元) as their flagship LLM family. Hunyuan models cover text, image generation, and video generation. Hunyuan has recently gained international attention for its **video generation capabilities**, which rival tools like Runway and Pika.

**Key Differentiators:**
- Text, image, and video generation under one provider
- Hunyuan Video is one of the best AI video models available
- Long context variants (Standard 256K)
- Affordable pricing
- Well-integrated with Tencent Cloud ecosystem

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `hunyuan-lite` | Chat | Lightweight, fastest model |
| `hunyuan-standard` | Chat | Good quality for general use |
| `hunyuan-standard-256K` | Chat | Standard with 256K context |
| `hunyuan-pro` | Chat | Best quality model |

---

## Configuration

### 1. Get Your API Key
- Register at [cloud.tencent.com](https://cloud.tencent.com)
- Enable the Hunyuan service
- Create API keys in the **Access Management** section
- You will get a **SecretId** and **SecretKey** pair

### 2. Add Channel in LIO API
- Open the LIO API dashboard (`http://localhost:3000`)
- Go to **Channels → Add Channel**
- Set **Type** to `Tencent`
- Enter your Tencent Cloud API credentials
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "hunyuan-pro",
    "messages": [
      {"role": "user", "content": "Design a REST API for a blog platform."}
    ]
  }'
```

---

## Tips

- Use `hunyuan-pro` for complex reasoning; `hunyuan-standard` for everyday tasks
- The 256K context model handles very long documents
- Tencent Hunyuan Video can be used through the image/video generation endpoints
- Tencent Cloud accounts may require identity verification

---

> **Back to [Provider Index](../index.md)**
