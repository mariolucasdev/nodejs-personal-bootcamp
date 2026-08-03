import {
    describe,
    it,
    expect
} from 'vitest';

import { buildApp } from '../src/app.js';

describe('Health Route', () => {
    
    it('should return 200', async () => {

        const app = buildApp();

        const response = await app.inject({
            method: 'GET',
            url: '/health/live'
        });

        expect(response.statusCode).toBe(200);

        await app.close();
    });
    
    it('should return 401 without token', async () => {

        const app = buildApp();

           const response = await app.inject({
            method: 'GET',
            url: '/users'
        });

        expect(response.statusCode).toBe(401);

        await app.close();
    });

});