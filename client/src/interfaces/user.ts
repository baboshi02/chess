export default interface UserInterface extends Document {
  _id: string;
  userName: string;
  password: string;
  email: string;
  createdAt: string;
}
