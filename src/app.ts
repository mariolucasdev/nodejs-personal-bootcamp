import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import crypto from 'node:crypto';

import { pool } from './config/database.js';
import { AppError } from './errors/AppError.js';

import { authRoutes } from './routes/auth.js';
import { userRoutes } from './routes/users.js';

export function buildApp() {

    const app = Fastify({
        logger: {
            level: process.env.LOG_LEVEL ?? 'info'
        },
        genReqId: (request) => {
            return request.headers['x-request-id']?.toString()
                ?? crypto.randomUUID();
        }
    });

    app.setErrorHandler((error, request, reply) => {

        request.log.error(error);

        if (
            error instanceof Error &&
            'validation' in error
        ) {
            return reply.status(400).send({
                message: 'Validation error',
                errors: error.validation
            });
        }

        if (error instanceof AppError) {
            return reply.status(error.statusCode).send({
                message: error.message
            });
        }

        if (
            error instanceof Error &&
            'statusCode' in error &&
            typeof error.statusCode === 'number'
        ) {
            return reply.status(error.statusCode).send({
                message: error.message
            });
        }

        return reply.status(500).send({
            message: 'Internal server error'
        });
    });

    app.register(fastifyJwt, {
        secret: process.env.JWT_SECRET!
    });

    app.decorate(
        'authenticate',
        async function (request, reply) {
            await request.jwtVerify();
        }
    );
    
    app.get('/health/live', async () => {
        return {
            status: 'ok'
        };
    });
    
    app.get('/health/ready', async () => {
        await pool.query('SELECT 1');

           return {
            status: 'ok',
            database: 'connected'
        };
    });

    app.register(authRoutes);
    app.register(userRoutes);

    return app;
}