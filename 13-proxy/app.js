"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class API {
    userId;
    constructor(id) {
        this.userId = id;
    }
    async get() {
        const ans = await fetch(`https://dummyjson.com/products/${this.userId}`);
        return await ans.json();
    }
}
class ProxyVerification {
    userId;
    constructor(id) {
        this.userId = id;
    }
    async getProduct() {
        if (this.userId <= 10) {
            const res = await new API(this.userId).get();
            return res;
        }
        else {
            throw new Error(`Ошибка получения данных, у вашего id: ${this.userId} нет необходимых прав доступа`);
        }
    }
}
async function getResponseById(id) {
    const response = await new ProxyVerification(id).getProduct();
    console.log(response);
}
getResponseById(3);
async function ErrorId() {
    try {
        await getResponseById(11);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
    }
}
ErrorId();
//# sourceMappingURL=app.js.map