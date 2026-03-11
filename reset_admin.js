const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const reset = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to DB");

        const email = "Admin@gmail.com";
        const password = "admin123";
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.findOneAndUpdate(
            { email: { $regex: new RegExp(`^${email}$`, "i") } },
            { password: hashedPassword, role: "admin", isActive: true },
            { new: true, upsert: true }
        );

        console.log(`Admin user ${user.email} updated/created with password: ${password}`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

reset();
