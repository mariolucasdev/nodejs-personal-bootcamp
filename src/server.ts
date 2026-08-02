import Fastify from 'fastify'
import { userRoutes } from './routes/users.js';

const app = Fastify({
    logger: true
});

app.get('/health', async () => {
    return {
      status: 'ok',
      service: 'backend'
    };
});

app.register(userRoutes);

app.listen({
    port: 3000,
    host: '0.0.0.0'
});
