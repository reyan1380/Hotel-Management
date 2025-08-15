const { MongoClient } = require('mongodb');

async function run() {
    const uri = 'mongodb://localhost:27017/Hotel'; // Replace with your MongoDB connection string
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db('Hotel'); // Replace with your database name
        const collection = database.collection('rooms'); // Name of the collection

        // Array of documents to insert
        let rooms = [
            { room_id: 101, room_type: 'Single', is_available: true },
            { room_id: 102, room_type: 'Single', is_available: true },
            { room_id: 103, room_type: 'Single', is_available: true },
            { room_id: 104, room_type: 'Single', is_available: true },
            { room_id: 105, room_type: 'Single', is_available: true },
            { room_id: 106, room_type: 'Single', is_available: true },
            { room_id: 107, room_type: 'Single', is_available: true },
            { room_id: 108, room_type: 'Single', is_available: true },
            { room_id: 109, room_type: 'Single', is_available: true },
            { room_id: 110, room_type: 'Single', is_available: true },
            { room_id: 201, room_type: 'Double', is_available: true },
            { room_id: 202, room_type: 'Double', is_available: true },
            { room_id: 203, room_type: 'Double', is_available: true },
            { room_id: 204, room_type: 'Double', is_available: true },
            { room_id: 205, room_type: 'Double', is_available: true },
            { room_id: 206, room_type: 'Double', is_available: true },
            { room_id: 207, room_type: 'Double', is_available: true },
            { room_id: 208, room_type: 'Double', is_available: true },
            { room_id: 209, room_type: 'Double', is_available: true },
            { room_id: 210, room_type: 'Double', is_available: true },
            { room_id: 301, room_type: 'Deluxe', is_available: true },
            { room_id: 302, room_type: 'Deluxe', is_available: true },
            { room_id: 303, room_type: 'Deluxe', is_available: true },
            { room_id: 304, room_type: 'Deluxe', is_available: true },
            { room_id: 305, room_type: 'Deluxe', is_available: true },
            { room_id: 401, room_type: 'Suites', is_available: true },
            { room_id: 402, room_type: 'Suites', is_available: true },
            { room_id: 403, room_type: 'Suites', is_available: true },
            { room_id: 404, room_type: 'Suites', is_available: true },
            { room_id: 405, room_type: 'Suites', is_available: true },
        ];

        // Insert multiple documents
        const result = await collection.insertMany(rooms);
        console.log(`${result.insertedCount} new rooms created with the following ids:`, result.insertedIds);
    } finally {
        await client.close();
    }
}

run().catch(console.error);