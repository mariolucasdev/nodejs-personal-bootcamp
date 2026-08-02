import type { FastifyPluginAsync } from 'fastify';

import {
    register,
    login
} from '../controllers/authController.js';

export const authRoutes: FastifyPluginAsync = async (app) => {

    app.post('/auth/register', register);

    app.post('/auth/login', login);
};