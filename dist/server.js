import app from './app.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
dotenv.config();
const MONGO_URI = process.env.MONGO_URI || "";
(async () => {
    await connectDB(MONGO_URI);
    app.listen(5000, () => {
        console.log(`Server running on port 5000`);
    });
})();
//# sourceMappingURL=server.js.map