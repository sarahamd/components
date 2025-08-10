import { connect } from "mongoose";

const dbConnect = async () => {
  try {
    const connected = await connect(process.env.Notif_MONGOOSE);
    console.log("MongoDB connected");

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};


export default dbConnect;