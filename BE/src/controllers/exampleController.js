import { StatusCodes } from 'http-status-codes';
import { exampleService } from '~/services/exampleService.js';

const createNew = async(req, res, next) => {
  try {
    // console.log(req.body);
    const createdExampleService = await exampleService.createNew(req.body);
    res.status(StatusCodes.CREATED).json(createdExampleService);
  } catch (error) { next(error); }
}

export const exampleController = {
  createNew
}