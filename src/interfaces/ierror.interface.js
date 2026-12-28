"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIError = void 0;
function isIError(object) {
    return 'message' in object;
}
exports.isIError = isIError;
