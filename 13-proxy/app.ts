class API {
	private userId: number;

	constructor(id: number) {
		this.userId = id;
	}

	async get(): Promise<any> {
		const ans: Response = await fetch(`https://dummyjson.com/products/${this.userId}`);
		return await ans.json();
	}
}

class ProxyVerification {
	private userId: number;

	constructor(id: number){
		this.userId = id;
	}

	async getProduct(): Promise<any> {
		if (this.userId <= 10){
			const res: any = await new API(this.userId).get();
			return res;
		} else {
			throw new Error(`Ошибка получения данных, у вашего id: ${this.userId} нет необходимых прав доступа`);
		}
	}
}

async function getResponseById(id: number): Promise<void>{
	const response: any = await new ProxyVerification(id).getProduct();
    console.log(response);
}

getResponseById(3);
async function ErrorId(){
	try {
		await getResponseById(11);
	} catch (error) {
		if (error instanceof Error){
			console.error(error.message);
		}
	}
}

ErrorId();