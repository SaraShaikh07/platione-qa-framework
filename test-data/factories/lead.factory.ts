import { faker } from '@faker-js/faker';

export class LeadFactory {

    static create(overrides = {}) {

        return {
            companyName: faker.company.name(),
            leadScore: faker.number.int({ min: 1, max: 100 }),
            status: 'HOT',
            ...overrides
        };
    }
}