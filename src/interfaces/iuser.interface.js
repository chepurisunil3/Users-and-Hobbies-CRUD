"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIUser = void 0;
function isIUser(object) {
    return 'name' in object;
}
exports.isIUser = isIUser;
