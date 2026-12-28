"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
// Mock the mongoose User model so these tests don't need a real database.
jest.mock('../models/user.model', function () {
    var mockConstructor = jest.fn().mockImplementation(function (data) { return (__assign(__assign({}, data), { validateSync: jest.fn().mockReturnValue(undefined), save: jest.fn().mockResolvedValue(undefined) })); });
    mockConstructor.find = jest.fn();
    mockConstructor.findById = jest.fn();
    mockConstructor.findByIdAndUpdate = jest.fn();
    mockConstructor.findByIdAndDelete = jest.fn();
    return { __esModule: true, default: mockConstructor };
});
var user_model_1 = __importDefault(require("../models/user.model"));
var user_service_1 = require("../services/user.service");
var MockedUser = user_model_1.default;
describe('user.service', function () {
    afterEach(function () {
        jest.clearAllMocks();
    });
    describe('findAll', function () {
        it('returns the list of users on success', function () { return __awaiter(void 0, void 0, void 0, function () {
            var users, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        users = [{ _id: '1', name: 'Alice' }];
                        MockedUser.find.mockReturnValue({ select: jest.fn().mockResolvedValue(users) });
                        return [4 /*yield*/, user_service_1.findAll()];
                    case 1:
                        result = _a.sent();
                        expect(result).toEqual(users);
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns an empty array if the query throws', function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MockedUser.find.mockReturnValue({
                            select: jest.fn().mockRejectedValue(new Error('db down')),
                        });
                        return [4 /*yield*/, user_service_1.findAll()];
                    case 1:
                        result = _a.sent();
                        expect(result).toEqual([]);
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('findUserWithId', function () {
        it('returns the user when found', function () { return __awaiter(void 0, void 0, void 0, function () {
            var user, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        user = { _id: '1', name: 'Alice' };
                        MockedUser.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });
                        return [4 /*yield*/, user_service_1.findUserWithId('1')];
                    case 1:
                        result = _a.sent();
                        expect(result).toEqual(user);
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns null when no user matches', function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MockedUser.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });
                        return [4 /*yield*/, user_service_1.findUserWithId('doesnotexist')];
                    case 1:
                        result = _a.sent();
                        expect(result).toBeNull();
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns an IError instead of throwing on a malformed id (CastError)', function () { return __awaiter(void 0, void 0, void 0, function () {
            var castError, result, error;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        castError = new mongoose_1.default.Error.CastError('ObjectId', 'not-a-valid-id', '_id');
                        MockedUser.findById.mockReturnValue({
                            select: jest.fn().mockRejectedValue(castError),
                        });
                        return [4 /*yield*/, user_service_1.findUserWithId('not-a-valid-id')];
                    case 1:
                        result = _a.sent();
                        expect(result).not.toBeNull();
                        error = result;
                        expect(error.name).toBe(castError.name);
                        expect(error.message).toBe(castError.message);
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('addUser', function () {
        it('saves and returns the new user when valid', function () { return __awaiter(void 0, void 0, void 0, function () {
            var newUser, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        newUser = { name: 'Bob' };
                        return [4 /*yield*/, user_service_1.addUser(newUser)];
                    case 1:
                        result = _a.sent();
                        expect(MockedUser).toHaveBeenCalledWith(newUser);
                        expect(result).toMatchObject({ name: 'Bob' });
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns an IError when validation fails', function () { return __awaiter(void 0, void 0, void 0, function () {
            var validationError, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        validationError = { name: 'ValidationError', message: 'name is required' };
                        MockedUser.mockImplementationOnce(function (data) { return (__assign(__assign({}, data), { validateSync: jest.fn().mockReturnValue(validationError), save: jest.fn() })); });
                        return [4 /*yield*/, user_service_1.addUser({})];
                    case 1:
                        result = _a.sent();
                        expect(result).toEqual({
                            name: validationError.name,
                            message: validationError.message,
                        });
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('updateUser', function () {
        it('returns a not-found IError when the user does not exist', function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MockedUser.findById.mockResolvedValue(null);
                        return [4 /*yield*/, user_service_1.updateUser('missing-id', { name: 'New' })];
                    case 1:
                        result = _a.sent();
                        expect(result).toMatchObject({ name: 'Not Found!' });
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns the updated user when it exists', function () { return __awaiter(void 0, void 0, void 0, function () {
            var updated, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        updated = { _id: '1', name: 'Updated' };
                        MockedUser.findById.mockResolvedValue({ _id: '1', name: 'Old' });
                        MockedUser.findByIdAndUpdate.mockResolvedValue(updated);
                        return [4 /*yield*/, user_service_1.updateUser('1', { name: 'Updated' })];
                    case 1:
                        result = _a.sent();
                        expect(result).toEqual(updated);
                        return [2 /*return*/];
                }
            });
        }); });
    });
    describe('removeUser', function () {
        it('returns true when deletion succeeds', function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MockedUser.findByIdAndDelete.mockResolvedValue({ _id: '1' });
                        return [4 /*yield*/, user_service_1.removeUser('1')];
                    case 1:
                        result = _a.sent();
                        expect(result).toBe(true);
                        return [2 /*return*/];
                }
            });
        }); });
        it('returns false when deletion throws', function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MockedUser.findByIdAndDelete.mockRejectedValue(new Error('db error'));
                        return [4 /*yield*/, user_service_1.removeUser('1')];
                    case 1:
                        result = _a.sent();
                        expect(result).toBe(false);
                        return [2 /*return*/];
                }
            });
        }); });
    });
});
