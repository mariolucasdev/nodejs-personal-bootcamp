import Fastify from 'fastify'
import { pool } from './config/database.js';

import { userRoutes } from './routes/users.js';

const app = Fastify({
    logger: true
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
