import mongoose from 'mongoose';

export default async function connectDB() {
	try {
		const mongoUrl: string = process.env.MONGODB_URL!;
		const connection = await mongoose.connect(mongoUrl);

		connection.connection.on('connected', () => {
			console.log(connection.connection.host);
			console.log('DB connected successfully!!');
		});

		connection.connection.on('error', (error) => {
			console.log(
				'MongoDB connection error. Please make sure MongoDB is running',
				error,
			);
		});
	} catch (error) {
		console.log('Something went wrong!!');
		console.log('DB Error : ', error);
	}
}
