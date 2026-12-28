"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var ihobbies_interface_1 = require("../interfaces/ihobbies.interface");
var HobbiesSchema = new mongoose_1.Schema({
    passionLevel: {
        type: String,
        required: true,
        enum: ihobbies_interface_1.PassionLevel
    },
    name: {
        type: String,
        required: true
    },
    year: Number
}, { versionKey: false });
var Hobbies = mongoose_1.model('hobbies', HobbiesSchema);
exports.default = Hobbies;
