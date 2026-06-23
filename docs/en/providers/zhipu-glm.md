# Zhipu AI (GLM) — Provider Guide

**Website**: [open.bigmodel.cn](https://open.bigmodel.cn)  
**API Base URL**: `https://open.bigmodel.cn`  
**Channel Type**: Zhipu or ZhipuV4  
**Status**: Fully supported

---

## Overview

**Zhipu AI** (officially "Zhipu Huasheng") is one of China's most respected AI companies, backed by Tsinghua University. Their flagship **GLM (General Language Model)** series includes GLM-4, which consistently ranks among the most capable models globally. Zhipu is unique among Chinese providers in offering a **Claude-compatible API endpoint** alongside the standard OpenAI-compatible format, making it especially interesting for developers who want to test Claude-like behavior through a different backend.

**Key Differentiators:**
- Strong coding and reasoning performance
- Offers both OpenAI-compatible and Claude-compatible endpoints
- GLM-4-Plus is competitive with GPT-4 and Claude 3
- Coding-specific plan endpoints for structured code generation

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `chatglm_turbo` | Chat | Fast, lightweight GLM variant |
| `chatglm_pro` | Chat | Full-featured GLM model |
| `chatglm_std` | Chat | Standard GLM variant |
| `chatglm_lite` | Chat | Smallest GLM variant, fastest inference |

### Special Coding Plans

Zhipu also offers Claude-compatible coding endpoints:

| Plan ID | Endpoint | Format |
|---------|----------|--------|
| `glm-coding-plan` | `open.bigmodel.cn/api/anthropic` | Claude Messages |
| `glm-coding-plan-international` | `api.z.ai/api/anthropic` | Claude Messages |

---

## Configuration

### 1. Get Your API Key
- Register at [open.bigmodel.cn](https://open.bigmodel.cn)
- Go to **API Keys** and create a new key

### 2. Add Channel in LIO API
- Open the LIO API dashboard (`http://localhost:3000`)
- Go to **Channels → Add Channel**
- Set **Type** to `Zhipu` (or `ZhipuV4` for the newer API format)
- Enter your Zhipu API key
- Save

### 3. Create Token and Use
- Create a token in the Tokens section
- Use with any OpenAI SDK

---

## Usage Examples

### Chat Completion

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "chatglm_pro",
    "messages": [
      {"role": "user", "content": "Write a binary search function in Rust."}
    ]
  }'
```

### Claude-Format Request

```bash
curl http://localhost:3000/v1/messages \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk-your-new-api-token" \
  -H "anthropic-version: 2023-06-01" \
  -d '{
    "model": "claude-sonnet-4-20250514",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello, world!"}]
  }'
```

---

## Tips

- Zhipu's Claude-compatible endpoints are unique — great for testing Claude workflows without Claude pricing
- Start with `chatglm_pro` for best quality; fall back to `chatglm_turbo` for speed
- The coding-plan endpoints accept Claude Messages format natively

---

> **Back to [Provider Index](../index.md)**
