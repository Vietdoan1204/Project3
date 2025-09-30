import Joi from 'joi';
import { GET_DB } from '~/config/mongodb';

const EXAMPLE_COLLECTION_NAME = 'users';
const EXAMPLE_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required().min(3).max(30).trim().strict(),
  slug: Joi.string().required().min(3).trim().strict(),
  age: Joi.number().min(0).required(),

  createAt: Joi.date().timestamp().default(Date.now()),
  updateAt: Joi.date().timestamp().default(null),
  destroy: Joi.boolean().default(false)
})

const createNew = async (data) => {
  try {
    const createdNew = await GET_DB().collection(EXAMPLE_COLLECTION_NAME).insertOne(data);
    return createdNew;
  } catch (error) {
    throw new Error(error);
  }
}

const findOneById = async (id) => {
  try {
    const result = await GET_DB().collection(EXAMPLE_COLLECTION_NAME).findOne({ _id: id });
    return result;
  } catch (error) {
    throw new Error(error);
  }
}

export const exampleModel = {
  EXAMPLE_COLLECTION_NAME,
  EXAMPLE_COLLECTION_SCHEMA,
  createNew,
  findOneById
}