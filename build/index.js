"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const graphql_1 = __importDefault(require("./graphql"));
const express5_1 = require("@as-integrations/express5");
async function init() {
    const app = (0, express_1.default)();
    const PORT = Number(process.env.PORT) || 8000;
    app.use(express_1.default.json());
    app.get('/', (req, resp) => {
        resp.json('Server is Running');
    });
    const gqlServer = await (0, graphql_1.default)();
    app.use('/graphql', (0, express5_1.expressMiddleware)(gqlServer));
    app.listen(8000, () => console.log("Server running"));
}
init();
//# sourceMappingURL=index.js.map