// let info: {
//     "officeId": number,
//     "isOpened": boolean,
//     "contacts": {
//         "phone": string,
//         "email": string,
//         "address": {
//             "city": string
//         }
//     }
// }


// /* Запрос */
// {
//     "topicId": 5,
//     "status": "published" // "draft", "deleted"
// }
// /* Ответ */
// [
//     {
//         "question": "Как осуществляется доставка?",
//         "answer": "быстро!",
//         "tags": [
//             "popular",
//             "new"
//         ],
//         "likes": 3,
//         "status": "published"
//     }
// ]

// enum QuestionStatus {
// 	Published = 'published',
// 	Draft = 'draft',
// 	Deleted = 'deleted'
// }

// async function getFaqs(req: {topicId: number, status: QuestionStatus}): Promise<{question: string, answer: string, tags: string[], likes: number, status: QuestionStatus}[]> {
//     const res = await fetch('/faqs', {
//         method: 'POST',
//         body: JSON.stringify(req)
//     });
//     const data = await res.json();
//     return data;
// }


// interface IPayment{
// 	sum: number;
// 	from: number;
// 	to: number;
// }

// interface IPaymentRequest extends IPayment{}

// enum PaymentStatus {
// 	SUCCESS = 'success',
// 	FAILED = 'failed'
// }

// interface IDataSuccess extends IPayment{
// 	databaseId: number
// }

// interface IDataFailed {
// 	errorMessage: string,
// 	errorCode: number
// }

// interface IResponseSuccess {
// 	status: PaymentStatus.SUCCESS;
// 	data: IDataSuccess;
// }

// interface IResponseFailed {
// 	status: PaymentStatus.FAILED,
// 	data: IDataFailed
// }

// type f = (res: IResponseSuccess | IResponseFailed) => number;

// type Res = IResponseSuccess | IResponseFailed;

// function isSuccess(res: Res): res is IResponseSuccess {
// 	if (res.status === PaymentStatus.SUCCESS) {
// 		return true;
// 	}
// 	return false;
// }

// function getIdFromData(res: Res): number {
// 	if (isSuccess(res)){
// 		return res.data.databaseId;
// 	}
// 	else {
// 		throw new Error(res.data.errorMessage);
// 	}
// }

// class User {
// 	skills: string[];

// 	constructor(skills: string[]){
// 		this.skills = skills;
// 	}

// 	addSkill(skill: string): void;
// 	addSkill(skills: string[]): void;
// 	addSkill(skill: string | string[]): void{
// 		if (Array.isArray(skill)){
// 			skill.forEach(el => {
// 				this.skills.push(el);
// 			});
// 		}
// 		else{
// 			this.skills.push(skill);
// 		};
// 	}
// }

// class Product {
// 	constructor(public id: number, public name: string, public price: number){}
// }

// class Delivery {
// 	constructor(public date: Date){}
// }

// class HomeDelivery extends Delivery {
// 	constructor(date: Date, public address: string){
// 		super(date);
// 	}
// }

// class PointDelivery extends Delivery {
// 	constructor(public shopId: number){
// 		super(new Date());
// 	}
// }

// type DeliveryOptions = HomeDelivery | PointDelivery;

// class Cart {
// 	private products: Product[] = [];
// 	private delivery: DeliveryOptions | undefined;

// 	public addToCart(product: Product): void {
// 		this.products.push(product);
// 	}

// 	public deleteFromCart(id: number): void {
// 		this.products = this.products.filter((el: Product) => el.id !== id);
// 	}

// 	public countPrice(): number {
// 		return this.products
// 		.map((p: Product) => p.price)
// 		.reduce((p1: number, p2: number) => p1 + p2);
// 	}

// 	public setDelivery(delivery: DeliveryOptions): void {
// 		this.delivery = delivery;
// 	}

// 	public checkOut(): object {
// 		if (this.products.length = 0){
// 			throw new Error('Нет ни одного товара в корзине');
// 		}
// 		if (!this.delivery){
// 			throw new Error('Не указан тип доставки');
// 		}
// 		return {success: true};
// 	}
// }


// abstract class Logger {
// 	abstract log(message: string): void;

// 	printDate(date: Date){
// 		this.log(date.toString());
// 	}
// }

// class MyLogger extends Logger {
// 	log(message: string): void {
// 		console.log(message);
// 	}

// 	logWithDate(message: string){
// 		this.printDate(new Date());
// 		this.log(message);
// 	}
// }

// function toString<T>(data: T): string | undefined {
//     if (Array.isArray(data)) {
//         return data.toString()
//     }
//     switch (typeof data) {
//         case 'string':
//             return data;
// 		case 'number':
//         case 'symbol':
//         case 'bigint':
//         case 'boolean':
// 		case 'function':
//             return data.toString();
//         case 'object':
//             return JSON.stringify(data);
//         default:
//             return undefined;
//     }
// }


// const data = [
// 	{ id: 2, name: 'Петя' },
// 	{ id: 1, name: 'Вася' },
// 	{ id: 3, name: 'Надя' },
// ];

// interface ID {
// 	id: number;
// }

// function sort<T extends ID>(data: T[], type: 'asc' | 'desc' = 'asc'): T[] {
// 	return data.sort((a,b) => {
// 		switch (type) {
// 			case 'asc':
// 				return a.id - b.id;
// 			case 'desc':
// 				return b.id - a.id;
// 		}
// 	});
// }


// interface Data {
// 	group: number;
// 	name: string;
// }
// const data = [
// 	{ group: 1, name: 'a' },
// 	{ group: 1, name: 'b' },
// 	{ group: 2, name: 'c' },
// ];
// // ```При группировке по 'group'

// // ```ts
// // {
// // '1': [ { group: 1, name: 'a' }, { group: 1, name: 'b' } ],
// // '2': [ { group: 2, name: 'c' } ]
// // }

// interface IGroup<T> {
// 	[key: string]: T[];
// }

// type key = string | number | symbol;

// function group<T extends Record<key,any>>(array: T[], key: keyof T): IGroup<T> {
// 	return array.reduce<IGroup<T>>((map: IGroup<T>, item) => {
// 		const itemKey = item[key];
// 		let curEl = map[itemKey];
// 		if (Array.isArray(curEl)) {
// 			curEl.push(item);
// 		} else {
// 			curEl = [item];
// 		}
// 		map[itemKey] = curEl;
// 		return map;
// 	}, {})
// }

// const res = group<Data>(data, 'group');
// console.log(res);

// interface IForm {
// 	name: string;
// 	password: string;
// }

// const form: IForm = {
// 	name: 'Вася',
// 	password: '123'
// }

// const formValidation: Validation<IForm> = {
// 	name: {isValid: true},
// 	password: { isValid: false, errorMessage: 'Должен быть длиннее 5 символов'}
// }

// type Validation<T> = {
// 	[K in keyof T]: {
// 		isValid: true;
// 	} | {
// 		isValid: false;
// 		errorMessage: string;
// 	}
// }


// interface IUserService {
//   users: number;
//   getUsersInDatabase(): number;
// }

// @CreatedAt
// class UserService implements IUserService {
//   users: number = 1000;
//   getUsersInDatabase(): number {
//     return this.users;
//   }
// }

// function CreatedAt<T extends {new(...args: any[]): {}}>(constructor: T){
// 	return class extends constructor {
// 		createdAt = new Date();
// 	}
// }

// type CreatedAt = {
// 	createdAt: Date;
// }

// console.log((new UserService() as IUserService & CreatedAt).createdAt);


interface IUserService {
  users: number;
  getUsersInDatabase(): number;
}

class UserService implements IUserService {
  users: number = 1000;

  @Catch({ rethrow: true})
  getUsersInDatabase(): number {
	throw new Error('Ошибка');
  }
}

function Catch({ rethrow }: {rethrow: boolean } = { rethrow: false }) {
	return (
		target: Object,
		// propertyKey: string | symbol,
		_: string | symbol,
		descriptor: TypedPropertyDescriptor<(...args: any[]) => any>
	): TypedPropertyDescriptor<(...args: any[]) => any> | void => {
		const method = descriptor.value;
		descriptor.value = (...args: any[]) => {
			try {
				const res = method?.apply(target, args);
				return res;
			} catch(e) {
				if (e instanceof Error) {
					console.log(e);
					if (rethrow) {
						throw e;
					}
				}
			}
		}
	}
}

console.log(new UserService().getUsersInDatabase());