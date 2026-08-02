import bcrypt from 'bcrypt';

import * as userRepository
    from '../repositories/userRepository.js';

import { AppError } from '../errors/AppError.js';

import type {
    CreateUserBody,
    User
} from '../types/user.js';
    
export async function registerUser(
    data: CreateUserBody
): Promise<User> {

    const exists = await userRepository.findByEmail(
        data.email
    );

    if (exists) {
        throw new AppError(
            'Email already exists',
            409
        );
    }

    const passwordHash = await bcrypt.hash(
        data.password,
        12
    );

    return userRepository.create(
        data,
        passwordHash
    );
}
    
export async function loginUser(
    email: string,
    password: string
) {
    const user = await userRepository.findByEmailWithPassword(
        email
    );

    if (!user) {
        throw new AppError(
            'Invalid credentials',
            401
        );
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatches) {
        throw new AppError(
            'Invalid credentials',
            401
        );
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email
    };
}