const { MongoClient } = require("mongodb");

const url = 'mongodb+srv://shashanklal43_db_user:Rayleigh15@rayleigh.jz6829p.mongodb.net/?appName=Rayleigh';
const client = new MongoClient(url);

const dbName = "DATABASE";

async function main() {
    await client.connect();
    console.log('connected to server successfully');

    const db = client.db(dbName);
    const collection = db.collection('User');

    // Step 1: Insert a new document (optional)
    const data = {
        first: "shashank",
        last: "Lal",
        city: "Raigarh",
        phoneNo: "9575795142"
    };

    // await collection.insertOne(data);  // <- use only if you want to insert again

    // Step 2: Remove wrong key " last"
    await collection.updateMany(
        { " last": { $exists: true } },
        { $unset: { " last": "" } }
    );

    console.log("Removed wrong key ' last' if exists.");

    // Step 3: Update correct fields
    const update = {
        first: "Ruthless",
        last: "bewafa",
        city: "gandwa Talab"
    };

    const updation = await collection.updateMany(
        {},              // update all docs
        { $set: update } // correct update
    );

    console.log("Updated Documents => ", updation);

    // Step 4: Read all documents
    const findResult = await collection.find({}).toArray();
    console.log("Found Documents => ", findResult);

    const countResult = await collection.countDocuments({});
    console.log("count result : ",countResult)

    return "done";
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());
