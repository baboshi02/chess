import mongoose from "mongoose";
const connectMongoDatabase = (mongourl: string) => {
  if (typeof mongourl!="string") {
    throw TypeError("Place string in here");
  }
  mongoose
    .connect(mongourl)
    .then(() => console.log("database connection successfully"))
    .catch(() => {
      console.log("database connection unsuccessfull");
    });
};
export default connectMongoDatabase;
