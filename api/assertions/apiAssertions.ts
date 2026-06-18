export class ApiAssertions {

    static verifyStatusCode(
        actual: number,
        expected: number
    ) {

        if (actual !== expected) {
            throw new Error(
                `Expected ${expected} but got ${actual}`
            );
        }
    }
}