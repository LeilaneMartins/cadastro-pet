import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

if (!process.env.mongoURI) {
  console.error('A variavel mongoURI não existe');
  process.exit(1);
}

const client = new MongoClient(process.env.mongoURI);
let db;

async function connectToDatabase() {
  if (db) {
    return db;
  }

  try {
    await client.connect();
    console.log('Conectado ao MongoDB com sucesso!');
    db = client.db('CMPDWE2');
    return db;
  } catch (error) {
    console.error('Não foi possível conectar ao banco de dados.', error);
    process.exit(1);
  }
}

export default connectToDatabase;
