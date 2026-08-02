import type {
    FastifyReply,
    FastifyRequest
} from 'fastify';

import type {
    CreateUserBody,
    LoginBody
} from '../types/user.js';

import {
    registerUser,
    loginUser
} from '../services/authService.js';

export async function register(
    request: FastifyRequest<{
        Body: CreateUserBody;
    }>,
    reply: FastifyReply
) {
    const user = await registerUser(request.body);

    return reply.status(201).send(user);
}

export async function login(
    request: FastifyRequest<{
        Body: LoginBody;
    }>,
    reply: FastifyReply
) {
    const user = await loginUser(
        request.body.email,
        request.body.password
    );

    const token = await reply.jwtSign({
        sub: user.id,
        email: user.email
    });

    return reply.send({
        user,
        token
    });
}