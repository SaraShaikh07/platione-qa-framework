export class ActionFactory {

    static create(overrides = {}) {

        return {
            title: "Call Customer",
            status: "PENDING",
            dueDate: new Date(),
            ...overrides
        };
    }
}