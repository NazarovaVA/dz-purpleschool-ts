interface IA {
  a: number;
  b: string;
}

interface IB {
  a: number;
  c: boolean;
}

let a: IA = { a: 5, b: '' };
let b: IB = { a: 10, c: true };

interface IDifference {
  b: string;
}

function difference<T extends object,U extends object>(a: T, b: U): Omit<T, keyof U> {
  const res = {} as Omit<T, keyof U>;
  for (const key of Object.keys(a) as (keyof T)[]) {
    if (!(key in b)) {
      const k = key as Exclude<keyof T, keyof U>;
      res[k] = a[k];
    }
  }
  return res;
}

let v0: IDifference = difference(a, b);

console.log(v0);
