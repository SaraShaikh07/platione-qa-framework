export class ContactSeeder {

    async createContact(data: any) {

        console.log("Creating Contact via API");

        return {
            id: 1,
            ...data
        };
    }

    async deleteContact(id: number) {

        console.log(`Deleting Contact ${id}`);
    }
}