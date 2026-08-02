import Fastify from 'fastify'
import { pool } from './config/database.js';
import { AppError } from './errors/AppError.js';
import { userRoutes } from './routes/users.js';


const app = Fastify({
    logger: true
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

    return reply.status(500).send({
        message: 'Internal server error'
    });
});

app.get('/health', async () => {
    const result = await pool.query('SELECT NOW()');

    return {
        status: 'ok',
        database: result.rows[0]
    };
});

app.register(userRoutes);

app.listen({
    port: 3000,
    host: '0.0.0.0'
});
