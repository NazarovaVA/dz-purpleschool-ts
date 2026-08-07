"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class HashMap {
    buckets = [];
    hashFunction(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i)) % 16384;
        }
        return hash.toString();
    }
    set(key, value) {
        const hash = this.hashFunction(key);
        let bucket = this.buckets.find(b => b.hash === hash);
        if (!bucket) {
            bucket = { hash, entries: [] };
            this.buckets.push(bucket);
        }
        // Ищем существующую запись
        const entry = bucket.entries.find(e => e[0] === key);
        if (entry) {
            entry[1] = value; // обновляем значение
        }
        else {
            bucket.entries.push([key, value]);
        }
    }
    get(key) {
        const hash = this.hashFunction(key);
        const bucket = this.buckets.find(b => b.hash === hash);
        if (!bucket)
            return undefined;
        const entry = bucket.entries.find(e => e[0] === key);
        return entry ? entry[1] : undefined;
    }
    delete(key) {
        const hash = this.hashFunction(key);
        const bucketIndex = this.buckets.findIndex(b => b.hash === hash);
        if (bucketIndex === -1)
            return false;
        const bucket = this.buckets[bucketIndex];
        const entryIndex = bucket.entries.findIndex(e => e[0] === key);
        if (entryIndex === -1)
            return false;
        bucket.entries.splice(entryIndex, 1);
        // Если бакет стал пуст, можно удалить его (необязательно)
        if (bucket.entries.length === 0) {
            this.buckets.splice(bucketIndex, 1);
        }
        return true;
    }
    clear() {
        this.buckets = [];
    }
}
let newHashMap = new HashMap();
newHashMap.set("name", "Anton");
newHashMap.set("age", "23");
newHashMap.set("skill", "sing");
newHashMap.set("pet", "cat");
console.log(newHashMap);
console.log(newHashMap.get("age"));
newHashMap.delete("skill");
console.log(newHashMap);
newHashMap.clear();
console.log(newHashMap);
//# sourceMappingURL=app.js.map