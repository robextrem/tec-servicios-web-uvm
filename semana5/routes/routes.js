import { Router } from 'express'
import controlAprobado from '../middleware/controlAprobado.js'
import {examenCalif, calificacion, saludar, perrito} from '../controllers/examen.js'
const router = Router()

router.get('/examen', examenCalif)

router.put('/calificacion', controlAprobado, calificacion)

router.post('/saludo/:nombre', saludar)

// /perrito?raza=bulldog&edad=3
router.get("/perrito", perrito)

export default router;