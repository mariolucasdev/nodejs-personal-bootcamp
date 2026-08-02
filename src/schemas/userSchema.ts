export const createUserSchema = {
    body: {
        type: 'object',
        required: ['name', 'email'],
        properties: {
            name: {
                type: 'string',
                minLength: 2,
                maxLength: 100
            },
            email: {
                type: 'string',
                format: 'email'
            }
        },
        additionalProperties: false
    }
} as const;
    
export const userIdSchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: {
                type: 'integer',
                minimum: 1
            }
        }
    }
} as const;
    
export const updateUserSchema = createUserSchema;