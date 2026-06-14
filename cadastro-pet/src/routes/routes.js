import express from 'express';

import {
  getAnimalsController,
  getAnimalController,
  addAnimalController,
  updateAnimalController,
  deleteAnimalController,
} from '../controllers/animalsController.js';

import * as Users from '../controllers/userController.js';

import { isAuth, isAdmin } from '../utils/isAuth.js';

const router = express.Router();

router.get('/api/animais', getAnimalsController);
router.get('/api/animais/:id', getAnimalController);
router.post('/api/animais', isAuth, addAnimalController);
router.put('/api/animais/:id', isAuth, updateAnimalController);
router.delete('/api/animais/:id', isAuth, isAdmin, deleteAnimalController);

router.get('/api/users', isAuth, Users.getUsers);
router.post('/api/users', isAuth, isAdmin, Users.addUser);
router.post('/api/users/auth', Users.authUser);

export default router;
