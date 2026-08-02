import {
    describe,
    it,
    expect,
    vi,
    beforeEach
} from 'vitest';

import * as userRepository
    from '../src/repositories/userRepository.js';

import {
    createUser,
    updateUser,
    deleteUser
} from '../src/services/userService.js';

describe('User Service', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should create a user', async () => {

        vi.spyOn(
            userRepository,
            'findByEmail'
        ).mockResolvedValue(null);

        vi.spyOn(
            userRepository,
            'create'
        ).mockResolvedValue({
            id: 1,
            name: 'Mário',
            email: 'mario@example.com'
        });

        const user = await createUser({
            name: 'Mário',
            email: 'mario@example.com',
            password: '123456'
        });
        
        expect(
            userRepository.create
        ).toHaveBeenCalledTimes(1);
        
        expect(
            userRepository.create
        ).toHaveBeenCalledWith(
            {
                name: 'Mário',
                email: 'mario@example.com',
                password: '123456'
            },
            expect.any(String)
        );

        expect(user).toEqual({
            id: 1,
            name: 'Mário',
            email: 'mario@example.com'
        });

    });
    
    it('should not create user when email already exists', async () => {

        vi.spyOn(
            userRepository,
            'findByEmail'
        ).mockResolvedValue({
            id: 1,
            name: 'Mário',
            email: 'mario@example.com'
        });

        await expect(
            createUser({
                name: 'Outro',
                email: 'mario@example.com',
                password: '123456'
            })
        ).rejects.toMatchObject({
            message: 'Email already exists',
            statusCode: 409
        });

    });
    
    
    it('should not update user with user not found', async () => {
        
        vi.spyOn(
            userRepository,
            'findById'
        ).mockResolvedValue(null);

           await expect(
            updateUser(999, {
                name: 'Mário',
                email: 'mario@example.com'
            })
        ).rejects.toMatchObject({
            message: 'User not found',
            statusCode: 404
        });

    });
    
    it('should not delete user with user not found', async () => {
        
        vi.spyOn(
            userRepository,
            'findById'
        ).mockResolvedValue(null);

           const removeSpy = vi.spyOn(
            userRepository,
            'remove'
        );

           await expect(
            deleteUser(999)
        ).rejects.toMatchObject({
            message: 'User not found',
            statusCode: 404
        });
        

        expect(removeSpy).not.toHaveBeenCalled();

    });
});