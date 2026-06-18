import { faker } from '@faker-js/faker';

export class ContactFactory {

    static create(overrides = {}) {

        return {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            phone: faker.phone.number(),
            status: 'ACTIVE',
            ...overrides
        };
    }
}