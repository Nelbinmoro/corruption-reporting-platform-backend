const mongoose = require('mongoose');
require('dotenv').config();

const test = async () => {
    try {
        console.log("Connecting...");
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connection state:", mongoose.connection.readyState);
        console.log("Host:", mongoose.connection.host);

        // Try a query immediately
        const start = Date.now();
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log("Query took:", Date.now() - start, "ms");
        console.log("Collections:", collections.map(c => c.name));

        process.exit(0);
    } catch (err) {
        console.error("Error:", err.message);
        process.exit(1);
    }
};

test();
