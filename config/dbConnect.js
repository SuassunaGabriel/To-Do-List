import mongoose from "mongoose";

async function connection () {
    mongoose.connect(process.env.DB_CONNECT_STRING,{
        family:4
    });

    return mongoose.connection;
}

export default connection; 