const obj: Record<string, number> = {
  a: 1,
  b: 2
}



function swapKeysAndValues<K extends string|number|symbol,V extends string|number|symbol>(obj: Record<K,V>): Record<V, K> {
	const newObj = {} as Record<V, K>;
	for (const [key, value] of Object.entries(obj) as [K, V][]) {
		newObj[value] = key;
	}
	return newObj;
}

const res = swapKeysAndValues(obj);
console.log(res);

/*
{
  1: 'a',
  2: 'b'
}
*/