export default interface UserInterface extends Document {
  _id: string;
  username: string;
  password: string;
  email: string;
  createdAt: string;
}
