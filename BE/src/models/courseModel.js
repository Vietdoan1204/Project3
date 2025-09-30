import Joi from 'joi';
import { GET_DB } from '~/config/mongodb';

const EXAMPLE_COLLECTION_NAME = 'courses';
const EXAMPLE_COLLECTION_SCHEMA = Joi.object({
  name: Joi.string().required().min(3).max(30).trim().strict(),
  slug: Joi.string().required().min(3).trim().strict(),
  description: Joi.string().required().min(3).max(256).trim().strict(),
  videoId: Joi.string().required().min(3).trim().strict(),

  createAt: Joi.date().timestamp().default(Date.now()),
  updateAt: Joi.date().timestamp().default(null),
  destroy: Joi.boolean().default(false)
})

const createNewCourse = async (data) => {
  try {
    const createdNewCourse = await GET_DB().collection(EXAMPLE_COLLECTION_NAME).insertOne(data);
    return createdNewCourse;
  } catch (error) {
    throw new Error(error);
  }
}

export const courseModel = {
  EXAMPLE_COLLECTION_NAME,
  EXAMPLE_COLLECTION_SCHEMA,
  createNewCourse
}