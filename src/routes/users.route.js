"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var users_controller_1 = require("../controllers/users.controller");
var router = express_1.default.Router();
router.get('/', users_controller_1.getAllUsers);
router.get('/:id', users_controller_1.getSpecificUser);
router.post('/', users_controller_1.addNewUser);
router.put('/:id', users_controller_1.updateExistingUser);
router.delete('/:id', users_controller_1.deleteUser);
exports.default = router;
