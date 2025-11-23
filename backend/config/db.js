import mongoose from 'mongoose'

const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGOOSE_URL);
        console.log('successfully connected to db')
    } catch (error) {
       console.log(error.message) ;
       process.error(1)
    }
}


export default connectDb;