"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const logging_1 = require("../application/logging");
const web_1 = require("../application/web");
const test_utils_1 = require("./test-utils");
describe('POST /api/contacts', () => {
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.UserTest.create();
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.ContactTest.deleteAll();
        yield test_utils_1.UserTest.delete();
    }));
    it('should create new contact', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web).post('/api/contacts').set('X-API-TOKEN', 'test').send({
            first_name: 'daffa',
            last_name: 'yuza',
            email: 'daffa@gmail.com',
            phone: '08123123213',
        });
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.id).toBeDefined();
        expect(response.body.data.first_name).toBe('daffa');
        expect(response.body.data.last_name).toBe('yuza');
        expect(response.body.data.email).toBe('daffa@gmail.com');
        expect(response.body.data.phone).toBe('08123123213');
    }));
    it('should reject create new contact if data is invalid', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web).post('/api/contacts').set('X-API-TOKEN', 'test').send({
            first_name: '',
            last_name: '',
            email: 'daffa',
            phone: 'uhuy',
        });
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(400);
        expect(response.body.errors).toBeDefined();
    }));
});
describe('GET /api/contacts/:contactId', () => {
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.UserTest.create();
        yield test_utils_1.ContactTest.create();
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.ContactTest.deleteAll();
        yield test_utils_1.UserTest.delete();
    }));
    it('should be able to get contact', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web).get(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.id).toBe(contact.id);
        expect(response.body.data.first_name).toBe('test');
        expect(response.body.data.last_name).toBe('test');
        expect(response.body.data.email).toBe('test@gmail.com');
        expect(response.body.data.phone).toBe('08123123');
    }));
    it('should reject get contact if contactId is invalid', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts/${contact.id + 1}`)
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(404);
        expect(response.body.errors).toBeDefined();
    }));
});
describe('UPDATE /api/contacts/:contactId', () => {
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.UserTest.create();
        yield test_utils_1.ContactTest.create();
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.ContactTest.deleteAll();
        yield test_utils_1.UserTest.delete();
    }));
    it('should be able to update contact', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web).put(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test').send({
            first_name: 'daffa',
            last_name: 'yuza',
            email: 'daffa@gmail.com',
            phone: '0812',
        });
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.id).toBe(contact.id);
        expect(response.body.data.first_name).toBe('daffa');
        expect(response.body.data.last_name).toBe('yuza');
        expect(response.body.data.email).toBe('daffa@gmail.com');
        expect(response.body.data.phone).toBe('0812');
    }));
    it('should reject update contact if request is invalid', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web).put(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test').send({
            first_name: '',
            last_name: '',
            email: 'daffa',
            phone: 'uyu',
        });
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(400);
        expect(response.body.errors).toBeDefined();
    }));
});
describe('DELETE /api/contacts/:contactId', () => {
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.UserTest.create();
        yield test_utils_1.ContactTest.create();
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.ContactTest.deleteAll();
        yield test_utils_1.UserTest.delete();
    }));
    it('should be able to delete contact', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web).delete(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data).toBe('OK');
    }));
    it('should reject delete contact if contact is not found', () => __awaiter(void 0, void 0, void 0, function* () {
        const contact = yield test_utils_1.ContactTest.get();
        const response = yield (0, supertest_1.default)(web_1.web)
            .delete(`/api/contacts/${contact.id + 1}`)
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(404);
        expect(response.body.errors).toBeDefined();
    }));
});
describe('GET /api/contacts', () => {
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.UserTest.create();
        yield test_utils_1.ContactTest.create();
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield test_utils_1.ContactTest.deleteAll();
        yield test_utils_1.UserTest.delete();
    }));
    it('should be able to search contact', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web).get(`/api/contacts`).set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
    }));
    it('should be able to search contact using name', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts`)
            .query({
            name: 'es',
        })
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
    }));
    it('should be able to search contact using email', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts`)
            .query({
            email: '.com',
        })
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
    }));
    it('should be able to search contact using phone', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts`)
            .query({
            phone: '123',
        })
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
    }));
    it('should be able to search contact no result', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts`)
            .query({
            name: 'salah',
        })
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(0);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(0);
        expect(response.body.paging.size).toBe(10);
    }));
    it('should be able to search contact with paging', () => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield (0, supertest_1.default)(web_1.web)
            .get(`/api/contacts`)
            .query({
            page: 1,
            size: 1
        })
            .set('X-API-TOKEN', 'test');
        logging_1.logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.current_page).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(1);
    }));
});
