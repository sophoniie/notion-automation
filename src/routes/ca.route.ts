import { Router } from 'express';
import { calculateCa } from '../controllers/ca.controller.js';

const caRoutes: Router = Router();

caRoutes.post('/api/v1/calculate', calculateCa);

export default caRoutes;
