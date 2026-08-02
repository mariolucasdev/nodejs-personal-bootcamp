export interface User {
    id: number;
    name: string;
    email: string;
}

export interface CreateUserBody {
    name: string;
    email: string;
    password: string;
}

export interface UserParams {
    id: string;
}

export interface LoginBody {
    email: string;
    password: string;
}

export interface UserWithPassword extends User {
    password_hash: string;
}