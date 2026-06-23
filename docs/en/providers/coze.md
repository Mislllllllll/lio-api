# Coze (ByteDance) — Provider Guide

**Website**: [coze.cn](https://www.coze.cn)  
**API Base URL**: `https://api.coze.cn`  
**Channel Type**: Coze  
**Status**: Fully supported

---

## Overview

**Coze** (扣子) is ByteDance's AI bot-building platform, similar to OpenAI's GPTs. However, Coze also exposes an API that provides access to **multiple underlying models** from different providers through a single Coze API key. This makes it a convenient multi-provider gateway: with one Coze account, you can access Doubao, DeepSeek, Qwen, GLM, Baichuan, and Step models.

**Key Differentiators:**
- Multi-provider access through a single API key
- Includes Doubao, DeepSeek, GLM, Qwen, Baichuan, Step
- Useful as a simplified entry point to Chinese models
- Bot-building platform for no-code AI applications

---

## Supported Models

| Model ID | Source Provider | Description |
|----------|---------------|-------------|
| `Doubao-pro-32k` | ByteDance | Doubao Pro |
| `Doubao-pro-256k` | ByteDance | Doubao with 256K context |
| `Doubao-lite-128k` | ByteDance | Lightweight with 128K |
| `Doubao-1.5-pro-32k` | ByteDance | Latest Doubao Pro |
| `Doubao-1.5-thinking-pro` | ByteDance | Reasoning model |
| `deepseek-v3` | DeepSeek | DeepSeek V3 |
| `deepseek-r1` | DeepSeek | DeepSeek R1 reasoning |
| `qwen-max` | Alibaba | Qwen flagship |
| `glm-4-0520` | Zhipu | GLM-4 |
| `abab6.5s-chat-pro` | MiniMax | MiniMax chat |
| `Baichuan4` | Baichuan | Baichuan 4 |
| `step-1v-8k` | Step | Step vision model |
| `step-1.5v-mini` | Step | Step vision mini |

---

## Configuration

### 1. Get Your API Key
- Register at [coze.cn](https://www.coze.cn)
- Go to API management
- Create a new API token
- Note: Coze has a CN site (coze.cn) and an international site (coze.com)

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `Coze`
- Enter your Coze API key
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "deepseek-r1",
    "messages": [
      {"role": "user", "content": "Solve: 3x + 7 = 22"}
    ]
  }'
```

---

## Tips

- Coze is useful as a single-entry gateway if you don't want to manage multiple provider accounts
- The model selection through Coze may be more limited than direct API access
- Coze's international site (coze.com) may be more accessible for US users
- DeepSeek R1 through Coze offers reasoning at competitive prices
- For production use, consider direct provider channels for reliability

---

> **Back to [Provider Index](../index.md)**
