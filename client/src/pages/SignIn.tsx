import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { UserContext } from "../context/useContext";

const SignIn = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const backend_url = "http://localhost:3000";
  const { setUser, setIsAuthenticated } = useContext(UserContext)!;
  const navigate = useNavigate();
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${backend_url}/signin`, {
      method: "post",
      body: JSON.stringify({ firstName, lastName, email, password }),
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
    });
    const data = await res.json();
    if (res.status > 400) {
      setMessage("There seems to be an error");
      return;
    }
    if (res.status === 201) {
      setUser(data.user);
      setIsAuthenticated(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      navigate("/");
      setMessage("");

      return;
    }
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
    </div>
  );
};

export default SignIn;
