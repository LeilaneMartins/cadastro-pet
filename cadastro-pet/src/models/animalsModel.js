import { ObjectId } from 'mongodb';
import connectToDatabase from '../config/db.js';

export const getAnimalsModel = async () => {
  const db = await connectToDatabase();

  return await db.collection('animals').find().toArray();
};

export const getAnimalModel = async (id) => {
  const db = await connectToDatabase();

  const animalId = id.id;

  console.log(animalId);

  return await db.collection('animals').findOne({
    _id: new ObjectId(animalId),
  });
};

export const addAnimalModel = async (animalData) => {
  const db = await connectToDatabase();

  const result = await db.collection('animals').insertOne(animalData);

  return {
    _id: result.insertedId,
    ...animalData,
  };
};

export const updateAnimalModel = async (id, animalData) => {
  const db = await connectToDatabase();

  const animalId = id.id;

  const result = await db
    .collection('animals')
    .findOneAndUpdate(
      { _id: new ObjectId(animalId) },
      { $set: animalData },
      { returnDocument: 'after' },
    );

  return result;
};

export const deleteAnimalModel = async (id) => {
  const db = await connectToDatabase();

  const animalId = id.id;

  const result = await db.collection('animals').findOneAndDelete({
    _id: new ObjectId(animalId),
  });

  return result;
};
