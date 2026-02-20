# Search Autocomplete Service (FAANG Edition) 🔍

A high-performance search suggestion engine designed for sub-50ms latency. This project implements the core data structures and ranking algorithms used by Google Search and Amazon for real-time autocomplete.

## 🏗️ Architectural Patterns

- **Trie Data Structure**: Used for efficient prefix matching (`O(L)` where L is the prefix length).
- **Top-K Ranking**: Uses frequency-based ranking to suggest the most popular terms.
- **Distributed Caching (Redis Sorted Sets)**: Stores the most frequent search terms for specific prefixes to avoid full Trie traversals in production.
- **Debounced Interaction**: The API is designed to handle rapid keystrokes with minimal resource overhead.

## ✨ Key Features

- **Blazing Fast**: Average response time under 20ms using in-memory structures.
- **Frequency Learning**: The system tracks which suggestions are selected and re-ranks them in real-time.
- **Scalable Ranking**: Implements Top-K logic using Redis ZSETs for high-throughput deployments.
- **Fuzzy Matching**: (Optional/Planned) Logic for handling minor typos in user input.

## 🧠 FAANG Interview Talking Points

- **Trie Optimization**: How to handle multi-billion word Tries (compressing nodes, distributing by prefix).
- **Update Strategy**: Should the Trie update in real-time or periodically in batches? (Eventual consistency vs write performance).
- **Personalization**: How would you layer user-specific history on top of global popularity?
- **Filtering**: Implementing harmful/PII content filtering at the Trie level.

## 🚀 Getting Started
1. `npm install`
2. `npm run dev`
3. Hit `GET /api/suggest?q=no` to see suggestions like "node.js", "nosql", etc.

---
Built by **Dilip Suthar**
