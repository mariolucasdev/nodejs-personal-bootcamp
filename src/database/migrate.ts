import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { pool } from '../config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationsPath = path.resolve(
    __dirname,
    '../../migrations'
);

async function migrate(): Promise<void> {

    const client = await pool.connect();

    try {

        await client.query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE,
                executed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const files = await fs.readdir(migrationsPath);

        const migrations = files
            .filter(file => file.endsWith('.sql'))
            .sort();

        for (const migration of migrations) {

            const alreadyExecuted = await client.query(
                `
                SELECT id
                FROM migrations
                WHERE name = $1
                `,
                [migration]
            );

            if (alreadyExecuted.rowCount) {
                continue;
            }

            const filePath = path.join(
                migrationsPath,
                migration
            );

            const sql = await fs.readFile(
                filePath,
                'utf-8'
            );

            await client.query('BEGIN');

            try {

                await client.query(sql);

                await client.query(
                    `
                    INSERT INTO migrations (name)
                    VALUES ($1)
                    `,
                    [migration]
                );

                await client.query('COMMIT');

                console.log(
                    `Migration executed: ${migration}`
                );

            } catch (error) {

                await client.query('ROLLBACK');

                throw error;
            }
        }

    } finally {

        client.release();

        await pool.end();
    }
}

migrate().catch(error => {

    console.error(
        'Migration failed:',
        error
    );

    process.exit(1);
});