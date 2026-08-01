const user = {
  name: "Vasiliy",
  age: 8,
  skills: ['typescript', 'javascript']
}


function pickObjectKeys<O extends object, K extends keyof O>(obj: O, keys: K[]): Pick<O, K>{
	const newObj = {} as Record<K, any>;
	for (const [key, value] of Object.entries(obj) as [K, any][]) {
		if (keys.includes(key as K)){
			newObj[key] = value;
		}
	}
	return newObj;
}

const res = pickObjectKeys(user, ['age', 'skills']);

console.log(res);

/*
{
  age: 8,
  skills: ['typescript', 'javascript']
}
*/
