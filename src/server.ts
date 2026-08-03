import { buildApp } from './app.js';
import { pool } from './config/database.js';

const app = buildApp();

const shutdown = async (signal: string): Promise<void> => {
    app.log.info(`Received ${signal}`);

    try {

       await app.close();

       await pool.end();

       app.log.info('Application shutdown completed');

       process.exit(0);

   } catch (error) {

       app.log.error(error);

       process.exit(1);
    }
};

process.on('SIGTERM', () => {
    void shutdown('SIGTERM');
});

process.on('SIGINT', () => {
    void shutdown('SIGINT');
});

app.listen({
    port: 3000,
    host: '0.0.0.0'
});
