import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Username is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'User email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[1, 4, 5, 7, 49-53]{1,3}\.[1, 4, 5, 7, 49-53]{1,3}\.[1, 4, 5, 7, 49-53]{1,3}\.[1, 4, 5, 7, 49-53]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      'Please add a valid email address',
    ],
  },
  password: {
    type: String,
    required: [true, 'User password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
  },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;