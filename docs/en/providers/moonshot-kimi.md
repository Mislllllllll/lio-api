# Moonshot AI (Kimi) — Provider Guide

**Website**: [platform.moonshot.cn](https://platform.moonshot.cn)  
**API Base URL**: `https://api.moonshot.cn`  
**Channel Type**: Moonshot  
**Status**: Fully supported

---

## Overview

**Moonshot AI** is the company behind **Kimi**, one of China's most innovative AI products. Kimi first gained attention for its **ultra-long context window** (up to 1M+ tokens), enabling use cases like analyzing entire codebases or book-length documents in a single prompt. Their latest model, **Kimi K2**, is a Mixture-of-Experts (MoE) model that delivers GPT-4-scale reasoning with strong multilingual performance.

**Key Differentiators:**
- Industry-leading context window (1M+ tokens)
- K2 is a powerful MoE reasoning model competitive with GPT-4 and Claude Opus
- K2-Thinking offers R1/o1-style reasoning
- Excellent at long-document analysis and codebase understanding

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `kimi-k2.5` | MoE Chat | Latest Kimi model. Best overall quality. |
| `kimi-k2-0905-preview` | MoE Chat | K2 preview version |
| `kimi-k2-turbo-preview` | MoE Chat | Fast K2 variant |
| `kimi-k2-thinking` | Reasoning | K2 with chain-of-thought reasoning |
| `kimi-k2-thinking-turbo` | Reasoning | Fast K2 reasoning variant |

---

## Configuration

### 1. Get Your API Key
- Register at [platform.moonshot.cn](https://platform.moonshot.cn)
- Navigate to API key management
- Create a new API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard (`http://localhost:3000`)
- Go to **Channels → Add Channel**
- Set **Type** to `Moonshot`
- Enter your Moonshot API key
- Save

### 3. Create Token and Use
- Create a token in the Tokens section
- Use with any OpenAI SDK

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "kimi-k2.5",
    "messages": [
      {"role": "user", "content": "Summarize this codebase for me."}
    ]
  }'
```

## Python Example — Long Document Analysis

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/v1",
    api_key="sk-your-new-api-token"
)

# Kimi's massive context window is perfect for long documents
with open("large_document.txt", "r") as f:
    document = f.read()

response = client.chat.completions.create(
    model="kimi-k2.5",
    messages=[
        {"role": "user", "content": f"Analyze this document:\n\n{document}"}
    ]
)
print(response.choices[0].message.content)
```

---

## Pricing (Approximate)

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------:|-----------------------:|
| kimi-k2-turbo-preview | $0.60 | $2.40 |
| kimi-k2-thinking-turbo | $0.80 | $3.20 |
| kimi-k2.5 | $1.20 | $4.80 |
| kimi-k2-thinking | $1.60 | $6.40 |

---

## Tips

- Kimi's 1M+ context window is transformative for document analysis — try it on entire books, codebases, or research papers
- For long context, make sure your prompt structure is clear
- K2-Thinking is excellent for complex reasoning tasks
- Turbo variants are significantly faster with minimal quality loss

---

> **Back to [Provider Index](../index.md)**
