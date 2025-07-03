import { useContext, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
const LogIn = () => {
  const { setIsAuthenticated, setUser } = useContext(UserContext)!;
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3000/login", {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      method: "post",
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.status != 200) return setMessage("Error: " + data.message);
    setIsAuthenticated(true);
    setUser(data.user);
    navigate("/");
  };
  return (
    <div className="h-screen bg-[#212121] flex flex-col justify-center items-center">
      <form
        onSubmit={(e) => submitHandler(e)}
        className="text-white flex flex-col gap-2"
      >
        <h1 className="text-3xl">Log in</h1>
        <input
          className="text-black bg-gray-200"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
        <input
          className="text-black bg-gray-200"
          required
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-red-500 rounded p-1 hover:cursor-pointer hover:bg-red-200"
        >
          Submit
        </button>
        <Link to={"/signin"}>Create account</Link>
      </form>
      {message && <div className="text-red-500 text-xl">{message}</div>}
    </div>
  );
};

export default LogIn;
