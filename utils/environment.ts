import { config } from "../configs/config";

export class Environment {

    static getBaseUrl() {
        return config.baseUrl;
    }

    static getApiUrl() {
        return config.apiUrl;
    }
}