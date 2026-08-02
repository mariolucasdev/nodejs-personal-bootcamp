import type { FastifyPluginAsync } from 'fastify';

import {
    index,
    show,
    store
} from '../controllers/userController.js';

export const userRoutes: FastifyPluginAsync = async (app) => {
    app.get('/users', index);
    app.get('/users/:id', show);
    app.post('/users', store);
};
