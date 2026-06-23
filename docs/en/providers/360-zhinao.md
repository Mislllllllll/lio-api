# 360 Zhinao — Provider Guide

**Website**: [ai.360.cn](https://ai.360.cn)  
**API Base URL**: `https://api.360.cn`  
**Channel Type**: 360  
**Status**: Fully supported

---

## Overview

**360** (Qihoo 360) is a major Chinese internet security company. Their **Zhinao** (智脑) series of LLMs — the **360GPT** family — is designed for enterprise use with strong emphasis on content safety, information security, and Chinese language processing. 360 also offers embedding models for search and similarity tasks.

**Key Differentiators:**
- Enterprise-grade content safety
- Strong Chinese language capabilities
- Embedding and semantic similarity models
- Good for security-conscious enterprise deployments

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `360gpt-turbo` | Chat | Fast, cost-effective model |
| `360gpt-turbo-responsibility-8k` | Chat | Safety-focused variant |
| `360gpt-pro` | Chat | Professional quality model |
| `360gpt2-pro` | Chat | Second generation pro model |
| `360GPT_S2_V9` | Chat | Specialized version |
| `embedding-bert-512-v1` | Embedding | Text embedding model |
| `embedding_s1_v1` | Embedding | Semantic embedding |
| `semantic_similarity_s1_v1` | Similarity | Semantic similarity scoring |

---

## Configuration

### 1. Get Your API Key
- Register at [ai.360.cn](https://ai.360.cn)
- Enable the API service
- Create an API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `360`
- Enter your API key
- Save

### 3. Create Token and Use

---

## Tips

- 360 models are best suited for Chinese-language applications with security requirements
- The embedding models are useful for building Chinese-language search/RAG systems
- `360gpt2-pro` is the recommended model for best quality

---

> **Back to [Provider Index](../index.md)**
