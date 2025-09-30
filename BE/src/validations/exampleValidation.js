import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';
import ApiError from '~/utils/ApiError';

const createNew = async(req, res, next) => {
  const correctCondition = Joi.object({
    name: Joi.string().required().min(3).max(30).trim().strict(),
    age: Joi.number().min(0).required()
  });

  try {
    // abortEarly: false trả về tất cả lỗi
    await correctCondition.validateAsync(req.body, { abortEarly: false });
    // Validate xong thì cho sang controller
    next();
  } catch (error) {
    console.log(error);
    const errorMessage = new Error(error).message;
    const customError = new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, errorMessage);
    next(customError);
  }
}

export const exampleValidation = {
  createNew
}