import slugify from 'slugify';
import { exampleModel } from '~/models/exampleModel';

const createNew = async (reqBody) => {
  try {
    const newExample = {
      ...reqBody,
      slug: slugify(reqBody.name, { lower: true })
    }
    const createdNew = await exampleModel.createNew(newExample);
    return createdNew;
  } catch (error) {
    // next(error);
    throw new Error(error);
  }
}

export const exampleService = {
  createNew
}