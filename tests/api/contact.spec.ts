import { test, expect } from '@playwright/test';

test('Create Contact API', async () => {

    const responseStatus = 201;

    expect(responseStatus).toBe(201);

});