export class InteractionFactory {

    static create(overrides = {}) {

        return {
            interactionType: "PHONE_CALL",
            notes: "Customer interested",
            completed: true,
            ...overrides
        };
    }
}