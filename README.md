# Agent Memory Steroid

![Agent Memory Steroid](assets/hero.svg)

**See what your agent actually retrieves — chunk by chunk.**

> Proof: local chunking, TF-IDF indexing and search in the browser, so retrieval choices are visible instead of buried in a framework.
> **Try it: open `index.html`, paste a document, query it.**

## Problem
RAG quality lives or dies on chunking and retrieval, but those choices are usually buried inside a framework where you cannot see what the model actually receives.

## Result
A local-first memory sandbox in one HTML file. Paste documents, tune chunk size and overlap, and search with a real TF-IDF index and cosine ranking built entirely in the browser. Every hit shows its source document, chunk number, score and highlighted match terms — the exact context a prompt would get. Documents persist in `localStorage`; export/import JSON to move a corpus.

## Try it
1. Open `index.html` in any modern browser (no server, no account).
2. Click **Load samples**, then search “refund window”.
3. Shrink the chunk size to 120 and search again — watch ranking and chunk boundaries change.

## Honest limits
TF-IDF is keyword matching, not semantic embeddings: synonyms will not match. It is perfect for learning chunking/retrieval trade-offs and for small local corpora, not a replacement for a vector database at scale.

## Tests
```bash
node tests/test.js
```

## Privacy
No network calls, no CDN, no tracking. Your documents never leave the browser.
