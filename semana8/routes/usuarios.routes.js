import { Router } from 'express';
import {getAll, getOne, create, update, remove} from '../controllers/usuarios.controller.js';

const router = Router();

router.get('/usuarios', getAll);
router.get('/usuarios/:id', getOne);
router.post('/usuarios', create);
router.put('/usuarios/:id', update);
router.delete('/usuarios/:id', remove);

export default router;
