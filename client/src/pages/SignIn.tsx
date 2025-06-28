import { useState, type FormEvent } from "react";
import { Link } from "react-router";

const SignIn = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const backend_url = "http://localhost:3000";
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    fetch(`${backend_url}/signin`, {
      method: "post",
      body: JSON.stringify({ firstName, lastName, email, password }),
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      });
  };

  return (
    <div className="h-screen bg-[#212121] flex justify-center items-center">
      <form className=" flex text-black flex-col gap-2" onSubmit={onSubmit}>
        {message && <div className="text-red-500"> Message: {message}</div>}
        <h1 className="text-3xl text-white "> Sign in</h1>
        <input
          className="bg-gray-100"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="first name"
          required
        />
        <input
          className="bg-gray-100"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="last name"
          required
        />
        <input
          className="bg-gray-100"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
          required
        />
        <input
          className="bg-gray-100"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          required
        />
        <button
          type="submit"
          className="bg-red-500 rounded p-2 hover:bg-red-200 hover:cursor-pointer "
        >
          submit
        </button>
        <Link className="text-white" to="/login">
          Already have an account
        </Link>
      </form>
      <button
        onClick={() =>
          fetch(`${backend_url}/is_valid`, { credentials: "include" })
            .then((res) => res.json())
            .then((data) => console.log(data))
        }
        className="bg-red-500 rounded p-2 hover:bg-red-200 hover:cursor-pointer "
      >
        check cookie
      </button>
    </div>
  );
};

export default SignIn;
