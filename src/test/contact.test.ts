import supertest from 'supertest';
import { logger } from '../application/logging';
import { web } from '../application/web';
import { ContactTest, UserTest } from './test-utils';

describe('POST /api/contacts', () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it('should create new contact', async () => {
    const response = await supertest(web).post('/api/contacts').set('X-API-TOKEN', 'test').send({
      first_name: 'daffa',
      last_name: 'yuza',
      email: 'daffa@gmail.com',
      phone: '08123123213',
    });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe('daffa');
    expect(response.body.data.last_name).toBe('yuza');
    expect(response.body.data.email).toBe('daffa@gmail.com');
    expect(response.body.data.phone).toBe('08123123213');
  });

  it('should reject create new contact if data is invalid', async () => {
    const response = await supertest(web).post('/api/contacts').set('X-API-TOKEN', 'test').send({
      first_name: '',
      last_name: '',
      email: 'daffa',
      phone: 'uhuy',
    });

    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });
});

describe('GET /api/contacts/:contactId', () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it('should be able to get contact', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web).get(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(contact.id);
    expect(response.body.data.first_name).toBe('test');
    expect(response.body.data.last_name).toBe('test');
    expect(response.body.data.email).toBe('test@gmail.com');
    expect(response.body.data.phone).toBe('08123123');
  });

  it('should reject get contact if contactId is invalid', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web)
      .get(`/api/contacts/${contact.id + 1}`)
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe('UPDATE /api/contacts/:contactId', () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it('should be able to update contact', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web).put(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test').send({
      first_name: 'daffa',
      last_name: 'yuza',
      email: 'daffa@gmail.com',
      phone: '0812',
    });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(contact.id);
    expect(response.body.data.first_name).toBe('daffa');
    expect(response.body.data.last_name).toBe('yuza');
    expect(response.body.data.email).toBe('daffa@gmail.com');
    expect(response.body.data.phone).toBe('0812');
  });

  it('should reject update contact if request is invalid', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web).put(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test').send({
      first_name: '',
      last_name: '',
      email: 'daffa',
      phone: 'uyu',
    });

    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });
});

describe('DELETE /api/contacts/:contactId', () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it('should be able to delete contact', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web).delete(`/api/contacts/${contact.id}`).set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data).toBe('OK');
  });

  it('should reject delete contact if contact is not found', async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web)
      .delete(`/api/contacts/${contact.id + 1}`)
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe('GET /api/contacts', () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it('should be able to search contact', async () => {
    const response = await supertest(web).get(`/api/contacts`).set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it('should be able to search contact using name', async () => {
    const response = await supertest(web)
      .get(`/api/contacts`)
      .query({
        name: 'es',
      })
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it('should be able to search contact using email', async () => {
    const response = await supertest(web)
      .get(`/api/contacts`)
      .query({
        email: '.com',
      })
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it('should be able to search contact using phone', async () => {
    const response = await supertest(web)
      .get(`/api/contacts`)
      .query({
        phone: '123',
      })
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it('should be able to search contact no result', async () => {
    const response = await supertest(web)
      .get(`/api/contacts`)
      .query({
        name: 'salah',
      })
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(0);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(0);
    expect(response.body.paging.size).toBe(10);
  });

  it('should be able to search contact with paging', async () => {
    const response = await supertest(web)
      .get(`/api/contacts`)
      .query({
        page: 1,
        size: 1
      })
      .set('X-API-TOKEN', 'test');

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(1);
  });
});
