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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteHobbyForUser = exports.updateExistingHobby = exports.addNewHobby = exports.getSpecificHobbyForUser = exports.getAllHobbiesForUser = void 0;
var ierror_interface_1 = require("../interfaces/ierror.interface");
var hobbies_service_1 = require("../services/hobbies.service");
var getAllHobbiesForUser = function (req, res, next) { return __awaiter(void 0, void 0, void 0, function () {
    var userId, hobbies;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                userId = req.params.userId;
                return [4 /*yield*/, hobbies_service_1.findAllHobbiesForUser(userId)];
            case 1:
                hobbies = _a.sent();
                if (!ierror_interface_1.isIError(hobbies)) {
                    return [2 /*return*/, res.status(200).json(hobbies)];
                }
                else {
                    return [2 /*return*/, res.status(400).json({ name: "User not found!", message: "Cannot find the user to retrieve the hobbies" })];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.getAllHobbiesForUser = getAllHobbiesForUser;
var getSpecificHobbyForUser = function (req, res, next) { return __awaiter(void 0, void 0, void 0, function () {
    var id, hobby;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                id = req.params.id;
                return [4 /*yield*/, hobbies_service_1.findHobbyWithId(id)];
            case 1:
                hobby = _a.sent();
                if (!ierror_interface_1.isIError(hobby))
                    return [2 /*return*/, res.status(200).json(hobby)];
                else
                    return [2 /*return*/, res.status(400).json({ success: false, message: "Cannot find the Hobby!" })];
                return [2 /*return*/];
        }
    });
}); };
exports.getSpecificHobbyForUser = getSpecificHobbyForUser;
var addNewHobby = function (req, res, next) { return __awaiter(void 0, void 0, void 0, function () {
    var hobby, userId, newHobby;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                hobby = req.body;
                userId = req.params.userId;
                return [4 /*yield*/, hobbies_service_1.addHobbyForUser(userId, hobby)];
            case 1:
                newHobby = _a.sent();
                if (!ierror_interface_1.isIError(newHobby)) {
                    return [2 /*return*/, res.status(200).json(newHobby)];
                }
                else {
                    return [2 /*return*/, res.status(400).json({ name: newHobby.name, message: newHobby.message })];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.addNewHobby = addNewHobby;
var updateExistingHobby = function (req, res, next) { return __awaiter(void 0, void 0, void 0, function () {
    var hobbyId, updateData, updatedHobby;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                hobbyId = req.params.id;
                updateData = req.body;
                return [4 /*yield*/, hobbies_service_1.updateHobby(hobbyId, updateData)];
            case 1:
                updatedHobby = _a.sent();
                if (!ierror_interface_1.isIError(updatedHobby)) {
                    return [2 /*return*/, res.status(200).json(updatedHobby)];
                }
                else {
                    return [2 /*return*/, res.status(200).json({ success: false, message: "Cannot find the hobby" })];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.updateExistingHobby = updateExistingHobby;
var deleteHobbyForUser = function (req, res, next) { return __awaiter(void 0, void 0, void 0, function () {
    var id, isDeleted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                id = req.params.id;
                return [4 /*yield*/, hobbies_service_1.removeHobby(id)];
            case 1:
                isDeleted = _a.sent();
                if (isDeleted) {
                    return [2 /*return*/, res.status(200).json({ success: true })];
                }
                else {
                    return [2 /*return*/, res.status(400).json({ name: "User not found", message: "Cannot find the User Specified" })];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.deleteHobbyForUser = deleteHobbyForUser;
