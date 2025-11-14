import { MongoClient } from 'mongodb';

const uri = 'mongodb+srv://vladazolotarevskaa9_db_user:gbfcnhf20012008@cluster0.xyrpzmk.mongodb.net/';
const client = new MongoClient(uri);

let db;

export async function connectDB() {
  try {
    await client.connect();
    db = client.db('project0');
    console.log('MongoDB connected!');
  } catch (err) {
    console.error(err);
  }
}

export function getDB() {
  if (!db) throw new Error('Database not connected!');
  return db;
}
