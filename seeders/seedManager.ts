import { ContactSeeder } from "./api/contactSeeder";

export class SeedManager {

    private contactSeeder = new ContactSeeder();

    async createHotLeadScenario() {

        const contact = await this.contactSeeder.createContact({
            firstName: "John",
            lastName: "Doe",
            status: "HOT"
        });

        return contact;
    }
}