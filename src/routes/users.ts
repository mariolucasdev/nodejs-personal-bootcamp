import type { FastifyPluginAsync } from 'fastify';

import {
    index,
    show,
    store,
    update,
    destroy
} from '../controllers/userController.js';
    
import {
    createUserSchema,
    userIdSchema,
    updateUserSchema
} from '../schemas/userSchema.js';

export const userRoutes: FastifyPluginAsync = async (app) => {
    
    app.addHook(
        'preHandler',
        app.authenticate
    );
    
    app.get('/users', index);
    
    app.get('/users/:id', {
        schema: userIdSchema
    }, show);
    
    app.post('/users', {
        schema: createUserSchema
    }, store);
    
    app.put('/users/:id', {
        schema: {
            params: userIdSchema.params,
            body: createUserSchema.body
        }
    }, update);

    app.delete('/users/:id', {
        schema: userIdSchema
    },destroy);
};
