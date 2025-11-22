import { log } from "console";
import mongoose from "mongoose";
const connectDB = async (mongouri) => {
    try {
        await mongoose.connect(mongouri);
        console.log('MongoDB connected');
    }
    catch (err) {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    }
};
export default connectDB;
//# sourceMappingURL=db.js.map