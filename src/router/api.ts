import express from 'express';
import { AddressController } from '../controller/address-controller';
import { contactController } from '../controller/contact-controller';
import { UserController } from '../controller/user-controller';
import { authMiddleware } from '../middleware/auth-middleware';

export const apiRouter = express.Router();
apiRouter.use(authMiddleware);

// API User
apiRouter.get('/api/users/current', UserController.get);
apiRouter.patch('/api/users/current', UserController.update);
apiRouter.delete('/api/users/current', UserController.logout);

// API Contact
apiRouter.post('/api/contacts', contactController.create);
apiRouter.get('/api/contacts/:contactId(\\d+)', contactController.get);
apiRouter.put('/api/contacts/:contactId(\\d+)', contactController.update);
apiRouter.delete('/api/contacts/:contactId(\\d+)', contactController.remove);
apiRouter.get('/api/contacts', contactController.search);

// Address API
apiRouter.post('/api/contacts/:contactId(\\d+)/addresses', AddressController.create);
apiRouter.get('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', AddressController.get);
apiRouter.put('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', AddressController.update);
apiRouter.delete('/api/contacts/:contactId(\\d+)/addresses/:addressId(\\d+)', AddressController.remove);
apiRouter.get('/api/contacts/:contactId(\\d+)/addresses', AddressController.list);

