import express from 'express';
const Router = express.Router();
import { exampleRoute } from './exampleRoute';

Router.get('/status', (req, res) => {
  res.status(200).json({ message: 'API is running' })
})

Router.use('/example', exampleRoute);

export const APIs_V1 = Router;
