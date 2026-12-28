"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var hobbies_controller_1 = require("../controllers/hobbies.controller");
var router = express_1.default.Router();
router.get('/:userId', hobbies_controller_1.getAllHobbiesForUser);
router.get('/hobby/:id', hobbies_controller_1.getSpecificHobbyForUser);
router.post('/:userId', hobbies_controller_1.addNewHobby);
router.put('/:id', hobbies_controller_1.updateExistingHobby);
router.delete('/:id', hobbies_controller_1.deleteHobbyForUser);
exports.default = router;
