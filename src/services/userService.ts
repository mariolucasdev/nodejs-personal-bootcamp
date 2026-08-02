import type {
    CreateUserBody,
    User
} from '../types/user.js';

import * as userRepository
    from '../repositories/userRepository.js';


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
        throw new Error('Email already exists');
    }

    return userRepository.create(data);
}


export async function updateUser(
    id: number,
    data: CreateUserBody
): Promise<User | null> {

    const user = await getUserById(id);

    if (!user) {
        throw new Error('User not found');
    }

    const existsEmail = await emailExists(
        data.email,
        id
    );

    if (existsEmail) {
        throw new Error('Email already exists');
    }

    return userRepository.update(id, data);
}


export async function deleteUser(
    id: number
): Promise<boolean> {

    return userRepository.remove(id);
}