import { MongoClient, ServerApiVersion } from 'mongodb';
import { env } from '~/config/environment'

let dbConnection = null;

const client = new MongoClient(env.MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  }
})

export const CONNECT_DB = async () => {
  //connect to mongo server
  await client.connect();
  //connect to db
  dbConnection = await client.db(env.DATABASE_NAME);
}

export const GET_DB = () => {
  if (!dbConnection) throw new Error('Database not connected!');
  return dbConnection;
}
