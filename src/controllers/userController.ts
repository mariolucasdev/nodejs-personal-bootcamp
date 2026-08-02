import type { FastifyReply, FastifyRequest } from 'fastify';

import type {
    CreateUserBody,
    UserParams
} from '../types/user.js';

import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from '../services/userService.js';

export async function index(
    request: FastifyRequest,
    reply: FastifyReply
) {
    const users = await getUsers();

    return reply.send({
        data: users
    });
}

export async function show(
    request: FastifyRequest<{
        Params: UserParams
    }>,
    reply: FastifyReply
) {
    const id = Number(request.params.id);

    const user = await getUserById(id);

    if (!user) {
        return reply.status(404).send({
            message: 'User not found'
        });
    }

    return reply.send(user);
}

export async function store(
    request: FastifyRequest<{
        Body: CreateUserBody;
    }>,
    reply: FastifyReply
) {
    try {
        const user = await createUser(request.body);

        return reply.status(201).send(user);
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Email already exists'
        ) {
            return reply.status(409).send({
                message: error.message
            });
        }

        throw error;
    }
}
    
export async function update(
    request: FastifyRequest<{
        Params: UserParams;
        Body: CreateUserBody;
    }>,
    reply: FastifyReply
) {
    try {
        const id = Number(request.params.id);

        const user = await updateUser(
            id,
            request.body
        );

        if (!user) {
            return reply.status(404).send({
                message: 'User not found'
            });
        }

        return reply.send(user);
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Email already exists'
        ) {
            return reply.status(409).send({
                message: error.message
            });
        }

        throw error;
    }
}

export async function destroy(
    request: FastifyRequest<{
        Params: UserParams;
    }>,
    reply: FastifyReply
) {
    const id = Number(request.params.id);

    const deleted = await deleteUser(id);

    if (!deleted) {
        return reply.status(404).send({
            message: 'User not found'
        });
    }

    return reply.status(204).send();
}

