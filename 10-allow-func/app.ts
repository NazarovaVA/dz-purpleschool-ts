class User {
  @allowFunc((a: number) => a > 0)
  age: number = 30;
}

const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person.age); // 30

person.age = 20;
console.log(person.age); // 20

function allowFunc(func: (v: any) => boolean){
	return function(target: any, propertyKey: string){
		let value = target[propertyKey];

		const getter = function() {
			return value;
		};

		const setter = function(newValue: any) {
			if (func(newValue)) {
				value = newValue;
			} else {
				console.log(`Значение свойства "${propertyKey}" не прошло проверку`);
			}
		};

		Object.defineProperty(target, propertyKey, {
			get: getter,
			set: setter,
			enumerable: true,
			configurable: true
		});
	};

}