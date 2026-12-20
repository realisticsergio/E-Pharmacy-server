const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, select: false },
    token: { type: String, default: null, select: false },
  },
  { versionKey: false, timestamps: true },
);

const User = model('User', userSchema);

module.exports = User;
