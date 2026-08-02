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

export async function createUser(
    data: CreateUserBody
): Promise<User> {
    const user: User = {
        id: users.length + 1,
        name: data.name,
        email: data.email
    };

    users.push(user);

    return user;
}
