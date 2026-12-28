"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = void 0;
var dotenv = __importStar(require("dotenv"));
var express_1 = __importDefault(require("express"));
var cors_1 = __importDefault(require("cors"));
var mongoconnection_1 = __importDefault(require("./config/mongoconnection"));
var users_route_1 = __importDefault(require("./routes/users.route"));
var hobbies_route_1 = __importDefault(require("./routes/hobbies.route"));
var swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
var fs_1 = __importDefault(require("fs"));
var swaggerData = fs_1.default.readFileSync('src/config/swagger.json', 'utf8');
var swaggerDocument = JSON.parse(swaggerData);
dotenv.config();
var PORT = parseInt(process.env.PORT, 10);
var app = express_1.default();
mongoconnection_1.default();
app.use(cors_1.default());
app.use(express_1.default.json());
app.use('/users', users_route_1.default);
app.use('/hobbies', hobbies_route_1.default);
app.get('/', function (req, res) {
    res.status(200).send("Welcome!");
});
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocument));
exports.server = app.listen(PORT, function () {
    console.log("Server running on " + PORT);
});
