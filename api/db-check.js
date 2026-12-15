import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return res.status(500).json({
      ok: false,
      error: "MONGODB_URI is not set in environment variables",
    });
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    return res.status(200).json({
      ok: true,
      message: "Connected to MongoDB successfully",
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err.message,
    });
  } finally {
    await client.close();
  }
}
