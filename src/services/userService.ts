import type { CreateUserBody, User } from '../types/user.js';

const users: User[] = [
    {
        id: 1,
        name: 'Mário',
        email: 'mario@example.com'
    },
    {
        id: 2,
        name: 'João',
        email: 'joao@example.com'
    }
];

export async function getUsers(): Promise<User[]> {
    return users;
}

export async function getUserById(id: number): Promise<User | null> {
    const user = users.find((user) => user.id === id);

    return user ?? null;
}

export async function emailExists(email: string): Promise<boolean> {
    return users.some((user) => user.email === email);
}

export async function createUser(
    data: CreateUserBody
): Promise<User> {

    const exists = await emailExists(data.email);

    if (exists) {
        throw new Error('Email already exists');
    }

    const user: User = {
        id: users.length + 1,
        name: data.name,
        email: data.email
    };

    users.push(user);

    return user;
}
    
export async function updateUser(
    id: number,
    data: CreateUserBody
): Promise<User | null> {
    const userIndex = users.findIndex(
        (user) => user.id === id
    );

    if (userIndex === -1) {
        return null;
    }

    const emailAlreadyExists = users.some(
        (user) =>
            user.email === data.email &&
            user.id !== id
    );

    if (emailAlreadyExists) {
        throw new Error('Email already exists');
    }

    users[userIndex] = {
        id,
        name: data.name,
        email: data.email
    };

    return users[userIndex];
}

export async function deleteUser(
    id: number
): Promise<boolean> {
    const userIndex = users.findIndex(
        (user) => user.id === id
    );

    if (userIndex === -1) {
        return false;
    }

    users.splice(userIndex, 1);

    return true;
}
