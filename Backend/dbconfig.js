import { MongoClient } from "mongodb";

const url =  "mongodb+srv://Harsh:todo123@cluster0.f9kyv7f.mongodb.net/?appName=Cluster0";
const dbName = "node-project";

const client = new MongoClient(url)
export const connection= async()=>{
      const connect = await client.connect();
      return await connect.db(dbName)
      
}

export const collectionName = "todo";