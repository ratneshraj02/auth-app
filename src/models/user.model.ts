import mongoose, { mongo, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new Schema(
	{
		username: {
			type: String,
			required: [true, 'Please provide username'],
			lowercase: true,
			trim: true,
			unique: true,
		},

		email: {
			type: String,
			required: [true, 'Pleas provide email'],
			unique: true,
			lowercase: true,
			trim: true,
			index: true,
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
		},
		isVerify: {
			type: Boolean,
			default: false,
		},
		forgotPasswordToken: {
			type: String,
		},
		forgotPasswordTokenExpiry: {
			type: String,
		},
		verifyToken: {
			type: String,
		},
		verifyTokenExpiry: {
			type: String,
		},
	},
	{
		timestamps: true,
	},
);

const User = mongoose.models.users || mongoose.model('User', userSchema);

export default User;
