# SiliconFlow — Provider Guide

**Website**: [siliconflow.cn](https://siliconflow.cn)  
**API Base URL**: `https://api.siliconflow.cn`  
**Channel Type**: SiliconFlow  
**Status**: Fully supported

---

## Overview

**SiliconFlow** (硅基流动) is a Chinese AI infrastructure platform that hosts **100+ open-source and proprietary models** under a single OpenAI-compatible API. Think of it as the "Together AI" or "Fireworks AI" of China — a unified hub where you can access all the major open-weight models without managing individual deployments.

**Key Differentiators:**
- 100+ models available through a single API
- Includes Qwen, DeepSeek, Yi, GLM, Llama, Mistral, InternLM and many more
- Embedding and reranker models for RAG pipelines
- Image generation (FLUX.1-Schnell)
- Pro tier for higher-performance inference
- Excellent for experimentation and model comparison

---

## Supported Models (Selected Highlights)

### Chat Models

| Model ID | Description |
|----------|-------------|
| `Qwen/Qwen2-72B-Instruct` | Large Qwen2 model |
| `Qwen/Qwen2-7B-Instruct` | Smaller Qwen2 |
| `Qwen/Qwen1.5-110B-Chat` | 110B parameter Qwen |
| `deepseek-ai/DeepSeek-V2-Chat` | DeepSeek V2 chat |
| `deepseek-ai/DeepSeek-Coder-V2-Instruct` | DeepSeek for coding |
| `deepseek-ai/deepseek-llm-67b-chat` | DeepSeek 67B |
| `01-ai/Yi-1.5-34B-Chat-16K` | Yi 34B with 16K context |
| `01-ai/Yi-1.5-9B-Chat-16K` | Yi 9B with 16K context |
| `THUDM/glm-4-9b-chat` | GLM-4 9B |
| `THUDM/chatglm3-6b` | Legacy GLM |
| `internlm/internlm2_5-20b-chat` | InternLM 20B |
| `internlm/internlm2_5-7b-chat` | InternLM 7B |

### Pro Tier (Higher Quality)

Prefix model IDs with `Pro/` to access higher-performance inference:
| Model ID | Description |
|----------|-------------|
| `Pro/Qwen/Qwen2-7B-Instruct` | Qwen2 7B (pro) |
| `Pro/THUDM/glm-4-9b-chat` | GLM-4 9B (pro) |
| `Pro/01-ai/Yi-1.5-9B-Chat-16K` | Yi 1.5 9B (pro) |
| `Pro/meta-llama/Meta-Llama-3-8B-Instruct` | Llama 3 8B (pro) |

### Embedding & Reranker

| Model ID | Description |
|----------|-------------|
| `BAAI/bge-large-en-v1.5` | English embedding |
| `BAAI/bge-large-zh-v1.5` | Chinese embedding |
| `BAAI/bge-m3` | Multilingual embedding |
| `BAAI/bge-reranker-v2-m3` | Multilingual reranker |
| `netease-youdao/bce-embedding-base_v1` | Embedding model |

### Image Generation

| Model ID | Description |
|----------|-------------|
| `black-forest-labs/FLUX.1-schnell` | Black Forest FLUX image generation |

---

## Configuration

### 1. Get Your API Key
- Register at [siliconflow.cn](https://siliconflow.cn)
- Go to **API Keys** section
- Create a new API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `SiliconFlow`
- Enter your API key
- (Optional) Expand the model list to include all models you want to use
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "Qwen/Qwen2-72B-Instruct",
    "messages": [
      {"role": "user", "content": "Explain the differences between L1 and L2 regularization."}
    ]
  }'
```

---

## Tips

- This is the best channel for experimentation — try different open-source models without setup
- Use Pro/ prefix for better quality on supported models
- The embedding models (BGE) are excellent for RAG pipelines
- FLUX.1 is a great open-source image generation model
- Model IDs use the format `organization/model-name`, matching HuggingFace naming

---

> **Back to [Provider Index](../index.md)**
