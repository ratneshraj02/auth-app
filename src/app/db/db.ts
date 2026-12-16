import mongoose from 'mongoose';

type ConnectionObject = {
	isConnected?: number;
};

const connection: ConnectionObject = {};

export default async function connectDB() {
	if (connection.isConnected) {
		return;
	}

	try {
		const mongoUrl = process.env.MONGODB_URL;
		if (!mongoUrl) {
			throw new Error('MONGODB_URL is not defined');
		}

		const db = await mongoose.connect(mongoUrl);
		connection.isConnected = db.connections[0].readyState;
		console.log('MongoDB connected:', db.connection.host);
	} catch (error) {
		console.error('MongoDB connection error:', error);
		throw error;
	}
}
