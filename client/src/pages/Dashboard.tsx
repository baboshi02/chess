import axios from "axios";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios
      .get("/api/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div className=" mx-auto ">
      <div>Users</div>
      <div className="grid grid-cols-6 gap-3">
        <h1 className="text-xl">first name</h1>
        <h1 className="text-xl">password</h1>
        <h1 className="text-xl">lastname</h1>
        <h1 className="text-xl">email</h1>
        <h1 className="text-xl">id</h1>
        <div></div>
        {users?.map(
          (user: {
            firstName: string;
            lastName: string;
            password: string;
            email: string;
            _id: string;
          }) => (
            <div key={user._id}>
              <div>{user.firstName}</div>
              <div>{user.password}</div>
              <div>{user.lastName}</div>
              <div>{user.email}</div>
              <div>{user._id}</div>
              <button className="bg-red-500 rounded hover:cursor-pointer hover:bg-red-200 ">
                delete
              </button>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default Dashboard;
