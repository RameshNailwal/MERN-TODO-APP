import mongoose from "mongoose";


export const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Mongo DB is connected, ${connection.connection.host}`)

    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}