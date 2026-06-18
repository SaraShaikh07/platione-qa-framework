export class BaseApiClient {

    async get(url: string) {
        console.log(`GET Request: ${url}`);
    }

    async post(url: string, body: any) {
        console.log(`POST Request: ${url}`);
        console.log(body);
    }

    async put(url: string, body: any) {
        console.log(`PUT Request: ${url}`);
        console.log(body);
    }

    async delete(url: string) {
        console.log(`DELETE Request: ${url}`);
    }
}