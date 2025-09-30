import express from 'express';
const Router = express.Router();
import { StatusCodes } from 'http-status-codes'
import { exampleValidation } from '~/validations/exampleValidation';
import { exampleController } from '~/controllers/exampleController';

Router.route('/')
  .get((req, res) => {
    res.status(StatusCodes.OK).json({ message: 'GET request to the example route' });
  })
  .post(exampleValidation.createNew, exampleController.createNew);

export const exampleRoute = Router;