"use strict";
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
exports.removeHobby = exports.updateHobby = exports.addHobbyForUser = exports.findHobbyWithId = exports.findAllHobbiesForUser = void 0;
var hobbies_model_1 = __importDefault(require("../models/hobbies.model"));
var user_model_1 = __importDefault(require("../models/user.model"));
var mongoose_1 = __importDefault(require("mongoose"));
var findAllHobbiesForUser = function (userId) { return __awaiter(void 0, void 0, void 0, function () {
    var user, populatedHobbies, hobbies, error;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, user_model_1.default.findById(userId).select({ name: 0, __v: 0, _id: 0 })];
            case 1:
                user = _a.sent();
                if (!user) return [3 /*break*/, 3];
                return [4 /*yield*/, user.populate('hobbies').execPopulate()];
            case 2:
                populatedHobbies = _a.sent();
                hobbies = populatedHobbies.hobbies;
                return [2 /*return*/, hobbies];
            case 3:
                error = { name: "User Not Found!", message: "The given user was not found" };
                return [2 /*return*/, error];
        }
    });
}); };
exports.findAllHobbiesForUser = findAllHobbiesForUser;
var findHobbyWithId = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var hobby, error;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, hobbies_model_1.default.findById(id)];
            case 1:
                hobby = _a.sent();
                if (hobby != null) {
                    return [2 /*return*/, hobby];
                }
                else {
                    error = { name: "Hobby not found", message: "Cannot find the specified hobby" };
                    return [2 /*return*/, error];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.findHobbyWithId = findHobbyWithId;
var addHobbyForUser = function (userId, hobby) { return __awaiter(void 0, void 0, void 0, function () {
    var hobbiesToSave, err, messageToShow, error, error, exception_1, error;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 6, , 7]);
                return [4 /*yield*/, user_model_1.default.findById(userId)];
            case 1:
                if (!((_a.sent()) != null)) return [3 /*break*/, 4];
                hobbiesToSave = new hobbies_model_1.default(hobby);
                err = hobbiesToSave.validateSync();
                err instanceof mongoose_1.default.Error;
                if (err) {
                    messageToShow = err.message;
                    error = { name: err.name, message: messageToShow };
                    return [2 /*return*/, error];
                }
                return [4 /*yield*/, hobbiesToSave.save()];
            case 2:
                _a.sent();
                return [4 /*yield*/, user_model_1.default.findByIdAndUpdate(userId, { $addToSet: { hobbies: hobbiesToSave._id.toString() } })];
            case 3:
                _a.sent();
                return [2 /*return*/, hobbiesToSave];
            case 4:
                error = { name: "Not Found!", message: "The user is not found" };
                return [2 /*return*/, error];
            case 5: return [3 /*break*/, 7];
            case 6:
                exception_1 = _a.sent();
                error = { name: exception_1.name, message: exception_1.message };
                return [2 /*return*/, error];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.addHobbyForUser = addHobbyForUser;
var updateHobby = function (hobbyId, hobby) { return __awaiter(void 0, void 0, void 0, function () {
    var updatedHobby, err, exception_2, err;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, hobbies_model_1.default.findByIdAndUpdate(hobbyId, hobby, { new: true })];
            case 1:
                updatedHobby = _a.sent();
                if (updatedHobby == null) {
                    err = { message: "No Records to Update!", name: "No Records to Update" };
                    return [2 /*return*/, err];
                }
                else {
                    return [2 /*return*/, updatedHobby];
                }
                return [3 /*break*/, 3];
            case 2:
                exception_2 = _a.sent();
                console.log(exception_2);
                err = { message: exception_2.message, name: exception_2.message };
                return [2 /*return*/, err];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateHobby = updateHobby;
var removeHobby = function (hobbyId) { return __awaiter(void 0, void 0, void 0, function () {
    var exception_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, hobbies_model_1.default.findByIdAndDelete(hobbyId)];
            case 1:
                _a.sent();
                return [2 /*return*/, true];
            case 2:
                exception_3 = _a.sent();
                console.log(exception_3);
                return [2 /*return*/, false];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.removeHobby = removeHobby;
