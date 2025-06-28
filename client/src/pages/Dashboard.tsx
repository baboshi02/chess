import { useEffect, useState } from "react";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
  return (
    <div>
      <div>Users</div>
      <div className="grid grid-cols-6 gap-3">
        <h1 className="text-3xl">first name</h1>
        <h1 className="text-3xl">password</h1>
        <h1 className="text-3xl">lastname</h1>
        <h1 className="text-3xl">email</h1>
        <h1 className="text-3xl">id</h1>
        <div></div>
        {users?.map(
          (user: {
            firstName: string;
            lastName: string;
            password: string;
            email: string;
            _id: string;
          }) => (
            <>
              <div>{user.firstName}</div>
              <div>{user.password}</div>
              <div>{user.lastName}</div>
              <div>{user.email}</div>
              <div>{user._id}</div>
              <button className="bg-red-500 rounded hover:cursor-pointer hover:bg-red-200 ">
                delete
              </button>
            </>
          ),
        )}
      </div>
    </div>
  );
};

export default Dashboard;
