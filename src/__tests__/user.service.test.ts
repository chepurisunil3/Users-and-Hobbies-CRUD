import mongoose from 'mongoose';

// Mock the mongoose User model so these tests don't need a real database.
jest.mock('../models/user.model', () => {
    const mockConstructor: any = jest.fn().mockImplementation((data: any) => ({
        ...data,
        validateSync: jest.fn().mockReturnValue(undefined),
        save: jest.fn().mockResolvedValue(undefined),
    }));
    mockConstructor.find = jest.fn();
    mockConstructor.findById = jest.fn();
    mockConstructor.findByIdAndUpdate = jest.fn();
    mockConstructor.findByIdAndDelete = jest.fn();
    return { __esModule: true, default: mockConstructor };
});

import User from '../models/user.model';
import {
    findAll,
    findUserWithId,
    addUser,
    updateUser,
    removeUser,
} from '../services/user.service';
import { IError } from '../interfaces/ierror.interface';

const MockedUser = User as unknown as jest.Mock & {
    find: jest.Mock;
    findById: jest.Mock;
    findByIdAndUpdate: jest.Mock;
    findByIdAndDelete: jest.Mock;
};

describe('user.service', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('findAll', () => {
        it('returns the list of users on success', async () => {
            const users = [{ _id: '1', name: 'Alice' }];
            MockedUser.find.mockReturnValue({ select: jest.fn().mockResolvedValue(users) });

            const result = await findAll();

            expect(result).toEqual(users);
        });

        it('returns an empty array if the query throws', async () => {
            MockedUser.find.mockReturnValue({
                select: jest.fn().mockRejectedValue(new Error('db down')),
            });

            const result = await findAll();

            expect(result).toEqual([]);
        });
    });

    describe('findUserWithId', () => {
        it('returns the user when found', async () => {
            const user = { _id: '1', name: 'Alice' };
            MockedUser.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });

            const result = await findUserWithId('1');

            expect(result).toEqual(user);
        });

        it('returns null when no user matches', async () => {
            MockedUser.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });

            const result = await findUserWithId('doesnotexist');

            expect(result).toBeNull();
        });

        it('returns an IError instead of throwing on a malformed id (CastError)', async () => {
            const castError = new mongoose.Error.CastError('ObjectId', 'not-a-valid-id', '_id');
            MockedUser.findById.mockReturnValue({
                select: jest.fn().mockRejectedValue(castError),
            });

            const result = await findUserWithId('not-a-valid-id');

            expect(result).not.toBeNull();
            const error = result as IError;
            expect(error.name).toBe(castError.name);
            expect(error.message).toBe(castError.message);
        });
    });

    describe('addUser', () => {
        it('saves and returns the new user when valid', async () => {
            const newUser = { name: 'Bob' } as any;

            const result = await addUser(newUser);

            expect(MockedUser).toHaveBeenCalledWith(newUser);
            expect(result).toMatchObject({ name: 'Bob' });
        });

        it('returns an IError when validation fails', async () => {
            const validationError = { name: 'ValidationError', message: 'name is required' };
            MockedUser.mockImplementationOnce((data: any) => ({
                ...data,
                validateSync: jest.fn().mockReturnValue(validationError),
                save: jest.fn(),
            }));

            const result = await addUser({} as any);

            expect(result).toEqual({
                name: validationError.name,
                message: validationError.message,
            });
        });
    });

    describe('updateUser', () => {
        it('returns a not-found IError when the user does not exist', async () => {
            MockedUser.findById.mockResolvedValue(null);

            const result = await updateUser('missing-id', { name: 'New' } as any);

            expect(result).toMatchObject({ name: 'Not Found!' });
        });

        it('returns the updated user when it exists', async () => {
            const updated = { _id: '1', name: 'Updated' };
            MockedUser.findById.mockResolvedValue({ _id: '1', name: 'Old' });
            MockedUser.findByIdAndUpdate.mockResolvedValue(updated);

            const result = await updateUser('1', { name: 'Updated' } as any);

            expect(result).toEqual(updated);
        });
    });

    describe('removeUser', () => {
        it('returns true when deletion succeeds', async () => {
            MockedUser.findByIdAndDelete.mockResolvedValue({ _id: '1' });

            const result = await removeUser('1');

            expect(result).toBe(true);
        });

        it('returns false when deletion throws', async () => {
            MockedUser.findByIdAndDelete.mockRejectedValue(new Error('db error'));

            const result = await removeUser('1');

            expect(result).toBe(false);
        });
    });
});
