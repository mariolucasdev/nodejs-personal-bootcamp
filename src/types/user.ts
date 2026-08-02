interface UserParams {
    id: string;
}

interface UserQuery {
    page?: string;
    limit?: string;
}

interface CreateUserBody {
    name: string;
    email: string;
}

interface User {
    id: number;
    name: string;
    email: string;
}

export type { UserParams, UserQuery, CreateUserBody, User }
