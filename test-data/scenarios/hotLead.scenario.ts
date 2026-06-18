import { ContactFactory } from "../factories/contact.factory";

export class HotLeadScenario {

    static create() {

        return ContactFactory.create({
            status: "HOT",
            leadScore: 95
        });
    }
}