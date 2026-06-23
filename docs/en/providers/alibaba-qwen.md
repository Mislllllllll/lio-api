# Alibaba Cloud Qwen — Provider Guide

**Website**: [bailian.console.aliyun.com](https://bailian.console.aliyun.com)  
**API Base URL**: `https://dashscope.aliyuncs.com`  
**Channel Type**: Ali  
**Status**: Fully supported

---

## Overview

**Qwen** (pronounced "chwen") is Alibaba Group's flagship series of large language models, developed by Alibaba Cloud's DAMO Academy. The Qwen family spans from small 0.5B parameter models to the massive **Qwen3-235B-A22B** Mixture-of-Experts model. Qwen models consistently rank among the world's best on standard benchmarks (MMLU, HumanEval, GSM8K), competing directly with GPT-4o and Claude 3.5 Sonnet.

**Key Differentiators:**
- One of the broadest model families available — from 0.5B to 235B parameters
- Excellent multilingual performance (strong in both English and Chinese)
- QwQ-32B is a powerful reasoning model in the R1/o1 category
- Competitive pricing for enterprise-scale deployments
- Alibaba Cloud International provides US-accessible endpoints

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `qwen-turbo` | Chat | Fast, cost-efficient model for simple tasks. Best price/performance ratio. |
| `qwen-plus` | Chat | Balanced model for general-purpose use. Good quality at moderate cost. |
| `qwen-max` | Chat | Highest quality Qwen model. Best for complex reasoning, coding, and creative tasks. |
| `qwen-max-longcontext` | Chat | Extended context version of Qwen-Max. Handles very long documents. |
| `qwq-32b` | Reasoning | Qwen's reasoning model — think DeepSeek R1 or OpenAI o1 level. Excellent at math and logic. |
| `qwen3-235b-a22b` | MoE Chat | The newest flagship MoE model with 235B total / 22B active parameters. State-of-the-art. |
| `text-embedding-v1` | Embedding | Text embedding model for semantic search and RAG. |
| `gte-rerank-v2` | Rerank | Cross-encoder reranker for improving search results. |

---

## Configuration

### 1. Get Your API Key
- Go to [bailian.console.aliyun.com](https://bailian.console.aliyun.com) (Alibaba Cloud Model Studio)
- Sign up or log in with an Alibaba Cloud account
- Navigate to **API-KEY Management**
- Create a new API key

> Tips: Alibaba Cloud has an international site that works with US accounts. You may need to activate the "DashScope" (Model Studio) service first.

### 2. Add Channel in LIO API
- Open the LIO API dashboard (`http://localhost:3000`)
- Go to **Channels → Add Channel**
- Set **Type** to `Ali`
- Enter your Alibaba Cloud API key
- (Optional) You can set a custom model list or keep the default
- Save

### 3. Create a Token and Use It
- Go to **Tokens → Add Token**
- Select the Ali channel
- Save and use the token (`sk-...`) with any OpenAI SDK

---

## Usage Examples

### Chat with Qwen-Max

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "qwen-max",
    "messages": [
      {"role": "system", "content": "You are an expert software engineer."},
      {"role": "user", "content": "Write a Python function to merge two sorted lists."}
    ]
  }'
```

### Reasoning with QwQ-32B

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "qwq-32b",
    "messages": [
      {"role": "user", "content": "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost? Think step by step."}
    ]
  }'
```

### Python

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/v1",
    api_key="sk-your-new-api-token"
)

response = client.chat.completions.create(
    model="qwen-plus",
    messages=[{"role": "user", "content": "Explain the water cycle."}],
    stream=True
)
for chunk in response:
    print(chunk.choices[0].delta.content or "", end="")
```

---

## Pricing (Approximate)

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------:|-----------------------:|
| qwen-turbo | $0.20 | $0.60 |
| qwen-plus | $0.80 | $2.00 |
| qwen-max | $2.00 | $6.00 |
| qwq-32b | $1.20 | $3.60 |
| qwen3-235b-a22b | $3.00 | $8.00 |

*Prices are in USD and approximate. Check Alibaba Cloud pricing for current rates.*

---

## Tips

- For most use cases, `qwen-plus` offers the best balance of quality and cost
- Use `qwen-turbo` for high-throughput, latency-sensitive applications
- QwQ-32B is excellent for math, logic, and structured reasoning — comparable to DeepSeek R1
- Qwen models handle both English and Chinese exceptionally well
- The `text-embedding-v1` and `gte-rerank-v2` models are useful for building RAG pipelines

---

> **Back to [Provider Index](../index.md)**
