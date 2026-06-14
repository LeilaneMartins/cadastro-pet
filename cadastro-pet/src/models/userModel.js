import connectToDatabase from '../config/db.js';

export const addUserModel = async (data) => {
  console.log('[UserModel addUserModel]');

  const db = await connectToDatabase();
  const result = await db.collection('users').insertOne(data);
  const addedUser = { _id: result.insertedId, ...data };

  console.log(
    `Novo usuário incluso no banco de dados com o seguinte id ${result.insertedId}`,
  );

  return addedUser;
};

export const findByEmail = async (email) => {
  console.log(`[Users Model - Find By Email] Buscando por: ${email}`);

  const db = await connectToDatabase();
  const user = await db.collection('users').findOne({ email });

  return user || null;
};

export const getUsersModel = async () => {
  console.log('[Users Model] Buscando todos os usuários...');

  const db = await connectToDatabase();
  const users = await db.collection('users').find().toArray();

  return users;
};
