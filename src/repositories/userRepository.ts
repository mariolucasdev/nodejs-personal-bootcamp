import { pool } from '../config/database.js';

import type {
    User,
    UserWithPassword,
    CreateUserBody
} from '../types/user.js';

export async function findAll(): Promise<User[]> {
    const result = await pool.query<User>(`
        SELECT
            id,
            name,
            email
        FROM users
        ORDER BY id
    `);

    return result.rows;
}

export async function findById(
    id: number
): Promise<User | null> {

    const result = await pool.query<User>(
        `
        SELECT
            id,
            name,
            email
        FROM users
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] ?? null;
}
    
export async function findByEmail(
    email: string
): Promise<User | null> {

    const result = await pool.query<User>(
        `
        SELECT
            id,
            name,
            email
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0] ?? null;
}
    
export async function findByEmailWithPassword(
    email: string
): Promise<UserWithPassword | null> {

    const result = await pool.query<UserWithPassword>(
        `
        SELECT
            id,
            name,
            email,
            password_hash
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0] ?? null;
}

export async function create(
    data: CreateUserBody,
    passwordHash: string
): Promise<User> {

    const result = await pool.query<User>(
        `
        INSERT INTO users (
            name,
            email,
            password_hash
        )
        VALUES ($1, $2, $3)
        RETURNING id, name, email
        `,
        [
            data.name,
            data.email,
            passwordHash
        ]
    );

    const user = result.rows[0];

    if (! user) {
        throw new Error('Failed to create user');
    }

    return user;
}
    
export async function update(
    id: number,
    data: CreateUserBody
): Promise<User | null> {

    const result = await pool.query<User>(
        `
        UPDATE users
        SET
            name = $1,
            email = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $3
        RETURNING id, name, email
        `,
        [
            data.name,
            data.email,
            id
        ]
    );

    return result.rows[0] ?? null;
}

export async function remove(
    id: number
): Promise<boolean> {

    const result = await pool.query(
        `
        DELETE FROM users
        WHERE id = $1
        `,
        [id]
    );

    return result.rowCount === 1;
}
