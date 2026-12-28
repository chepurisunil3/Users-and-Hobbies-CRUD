"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIHobbies = exports.PassionLevel = void 0;
var PassionLevel;
(function (PassionLevel) {
    PassionLevel[PassionLevel["Low"] = 0] = "Low";
    PassionLevel[PassionLevel["Medium"] = 1] = "Medium";
    PassionLevel[PassionLevel["High"] = 2] = "High";
    PassionLevel[PassionLevel["VeryHigh"] = 3] = "VeryHigh";
})(PassionLevel = exports.PassionLevel || (exports.PassionLevel = {}));
function isIHobbies(object) {
    return 'name' in object;
}
exports.isIHobbies = isIHobbies;
