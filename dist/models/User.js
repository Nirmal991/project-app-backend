import mongoose, { Schema, Document } from "mongoose";
const UserSchema = new Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("User", UserSchema);
//# sourceMappingURL=User.js.map