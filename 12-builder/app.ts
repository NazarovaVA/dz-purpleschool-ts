
class HTTP {
	private Response: Record<string,any> = {};

	method (method: string)  {
		this.Response['method'] = method;
		return this;
	}

	url (url: string) {
		this.Response['url'] = url;
		return this;
	}

	body (body: object) {
		this.Response['body'] = body;
		return this;
	}

	headers (headers: object) {
		this.Response['headers'] = headers;
		return this;
	}

	async exec () {
		const res = await fetch(this.Response.url, {method: this.Response.method, headers: this.Response.headers, body: JSON.stringify(this.Response.body)});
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