"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var UserSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true
    },
    hobbies: {
        type: [{ type: mongoose_1.Types.ObjectId,
                ref: "hobbies" }],
        default: []
    }
}, { versionKey: false });
var User = mongoose_1.model('user', UserSchema);
exports.default = User;
