export class AuthHelper {

    async login(username: string, password: string) {

        console.log(`Logging in with ${username}`);

        return {
            token: "mock-token"
        };
    }
}