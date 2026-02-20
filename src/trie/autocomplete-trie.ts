class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEndOfWord: boolean = false;
    frequency: number = 0;
}

/**
 * In-memory Trie implementation for prefix matching.
 * In a production FAANG-scale system, this might be distributed or 
 * combined with Redis Sorted Sets for ranking.
 */
export class AutocompleteTrie {
    private root: TrieNode = new TrieNode();

    insert(word: string, frequency: number = 1): void {
        let current = this.root;
        for (const char of word.toLowerCase()) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
        }
        current.isEndOfWord = true;
        current.frequency += frequency;
    }

    search(prefix: string): string[] {
        let current = this.root;
        for (const char of prefix.toLowerCase()) {
            if (!current.children.has(char)) return [];
            current = current.children.get(char)!;
        }

        const results: { word: string; frequency: number }[] = [];
        this.collectAllWords(current, prefix.toLowerCase(), results);

        // Rank by frequency and return top matches
        return results
            .sort((a, b) => b.frequency - a.frequency)
            .slice(0, 10)
            .map(r => r.word);
    }

    private collectAllWords(
        node: TrieNode,
        prefix: string,
        results: { word: string; frequency: number }[]
    ): void {
        if (node.isEndOfWord) {
            results.push({ word: prefix, frequency: node.frequency });
        }

        for (const [char, childNode] of node.children) {
            this.collectAllWords(childNode, prefix + char, results);
        }
    }
}
