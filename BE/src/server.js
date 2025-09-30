import express from 'express';
import { CONNECT_DB } from '~/config/mongodb';
import { env } from '~/config/environment';
import { APIs_V1 } from '~/routes/v1/index';
import { errorHandlingMiddleware } from '~/middlewares/errorsHandling';

const START_SERVER = async () => {

  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use('/v1', APIs_V1);
  //middleware xử lý lỗi tập trung
  app.use(errorHandlingMiddleware);

  app.listen(env.APP_PORT, env.APP_HOST, () => {
    // eslint-disable-next-line no-console
    console.log(`I am running at ${ env.APP_HOST }:${ env.APP_PORT }/`);
  });
}

CONNECT_DB()
  .then(() => console.log('Connected to MongoDB!!!'))
  .then(() => START_SERVER())
  .catch(error => {
    console.error(error)
    process.exit(1)
  })