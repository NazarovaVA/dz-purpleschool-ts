type Bucket = { hash: string; entries: [string, string][] };

class HashMap {
  private buckets: Array<Bucket> = [];

  private hashFunction(key: string): string {
    let hash: number = 0;
    for (let i: number = 0; i < key.length; i++) {
      hash = (hash + key.charCodeAt(i)) % 16384;
    }
    return hash.toString();
  }

  public set(key: string, value: string): void {
    const hash: string = this.hashFunction(key);
    let bucket: Bucket | undefined = this.buckets.find(b => b.hash === hash);
    if (!bucket) {
      bucket = { hash, entries: [] };
      this.buckets.push(bucket);
    }
    // Ищем существующую запись
    const entry: string[] | undefined = bucket.entries.find(e => e[0] === key);
    if (entry) {
      entry[1] = value; // обновляем значение
    } else {
      bucket.entries.push([key, value]);
    }
  }

  public get(key: string): string | undefined {
    const hash: string = this.hashFunction(key);
    const bucket: Bucket | undefined = this.buckets.find(b => b.hash === hash);
    if (!bucket) return undefined;
    const entry: string[] | undefined = bucket.entries.find(e => e[0] === key);
    return entry ? entry[1] : undefined;
  }

  public delete(key: string): boolean {
    const hash: string = this.hashFunction(key);
    const bucketIndex: number = this.buckets.findIndex(b => b.hash === hash);
    if (bucketIndex === -1) return false;
    const bucket: Bucket | undefined = this.buckets[bucketIndex]!;
    const entryIndex: number = bucket.entries.findIndex(e => e[0] === key);
    if (entryIndex === -1) return false;
    bucket.entries.splice(entryIndex, 1);
    // Если бакет стал пуст, можно удалить его (необязательно)
    if (bucket.entries.length === 0) {
      this.buckets.splice(bucketIndex, 1);
    }
    return true;
  }

  public clear(): void {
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