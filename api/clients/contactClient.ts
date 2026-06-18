import { BaseApiClient } from "./baseApiClient";

export class ContactClient extends BaseApiClient {

    async createContact(data: any) {
        return this.post("/contacts", data);
    }

    async getContact(id: number) {
        return this.get(`/contacts/${id}`);
    }

    async deleteContact(id: number) {
        return this.delete(`/contacts/${id}`);
    }
}