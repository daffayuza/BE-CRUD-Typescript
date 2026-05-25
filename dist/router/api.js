"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = __importDefault(require("express"));
const address_controller_1 = require("../controller/address-controller");
const contact_controller_1 = require("../controller/contact-controller");
const user_controller_1 = require("../controller/user-controller");
const auth_middleware_1 = require("../middleware/auth-middleware");
exports.apiRouter = express_1.default.Router();
exports.apiRouter.use(auth_middleware_1.authMiddleware);
// API User
exports.apiRouter.get('/api/users/current', user_controller_1.UserController.get);
exports.apiRouter.patch('/api/users/current', user_controller_1.UserController.update);
exports.apiRouter.delete('/api/users/current', user_controller_1.UserController.logout);
// API Contact
exports.apiRouter.post('/api/contacts', contact_controller_1.contactController.create);
exports.apiRouter.get('/api/contacts/:contactId(\\d+)', contact_controller_1.contactController.get);
exports.apiRouter.put('/api/contacts/:contactId(\\d+)', contact_controller_1.contactController.update);
exports.apiRouter.delete('/api/contacts/:contactId(\\d+)', contact_controller_1.contactController.remove);
exports.apiRouter.get('/api/contacts', contact_controller_1.contactController.search);
// Address API
exports.apiRouter.post('/api/contacts/:contactId(\\d+)/addresses', address_controller_1.AddressController.create);
exports.apiRouter.get('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', address_controller_1.AddressController.get);
exports.apiRouter.put('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', address_controller_1.AddressController.update);
exports.apiRouter.delete('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', address_controller_1.AddressController.remove);
exports.apiRouter.get('/api/contacts/:contactId(\\d+)/addresses', address_controller_1.AddressController.list);
