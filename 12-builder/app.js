"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class HTTP {
    Response = {};
    method(method) {
        this.Response['method'] = method;
        return this;
    }
    url(url) {
        this.Response['url'] = url;
        return this;
    }
    body(body) {
        this.Response['body'] = body;
        return this;
    }
    headers(headers) {
        this.Response['headers'] = headers;
        return this;
    }
    async exec() {
        const res = await fetch(this.Response.url, { method: this.Response.method, headers: this.Response.headers, body: JSON.stringify(this.Response.body) });
        const data = res.text();
        return data;
    }
}
async function generateHTTP() {
    const http = await new HTTP()
        .method('POST')
        .url('https://example.com/api')
        .body({ name: 'test' })
        .headers({ 'Content-Type': 'application/json' })
        .exec();
    console.log(http);
}
generateHTTP();
//# sourceMappingURL=app.js.map