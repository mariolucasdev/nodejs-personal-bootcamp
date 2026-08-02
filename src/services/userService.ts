import bcrypt from 'bcrypt';
    
import type {
    User,
    CreateUserBody
} from '../types/user.js';

import * as userRepository
    from '../repositories/userRepository.js';
    
import { AppError } from '../errors/AppError.js';


export async function getUsers(): Promise<User[]> {
    return userRepository.findAll();
}


export async function getUserById(
    id: number
): Promise<User | null> {
    return userRepository.findById(id);
}


async function emailExists(
    email: string,
    ignoreUserId?: number
): Promise<boolean> {

    const user = await userRepository.findByEmail(email);

    if (!user) {
        return false;
    }

    if (ignoreUserId && user.id === ignoreUserId) {
        return false;
    }

    return true;
}


export async function createUser(
    data: CreateUserBody
): Promise<User> {

    const exists = await emailExists(data.email);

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


export async function updateUser(
    id: number,
    data: CreateUserBody
): Promise<User | null> {

    const user = await getUserById(id);

    if (!user) {
        throw new AppError(
            'User not found',
            404
        );
    }

    const existsEmail = await emailExists(
        data.email,
        id
    );

    if (existsEmail) {
        throw new AppError(
            'Email already exists',
            409
        );
    }
        
    return userRepository.update(id, data);
}


export async function deleteUser(
    id: number
): Promise<boolean> {

    const userExists = await getUserById(id);

    if (!userExists) {
        throw new AppError(
            'User not found',
            404
        );
    }

    return userRepository.remove(id);
}