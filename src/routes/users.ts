import type { FastifyPluginAsync } from 'fastify';

import {
    index,
    show,
    store,
    update,
    destroy
} from '../controllers/userController.js';

export const userRoutes: FastifyPluginAsync = async (app) => {
    app.get('/users', index);
    
    app.get('/users/:id', show);
    
    app.post('/users', store);
    
    app.put('/users/:id', update);

    app.delete('/users/:id', destroy);
};
