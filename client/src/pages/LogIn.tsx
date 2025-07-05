import { useContext, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { Input, RedSubmitButton } from "../components/Input";
const LogIn = () => {
  const emptyFields = { email: "", password: "" };
  const [message, setMessage] = useState<string | null>(null);
  const [inputFields, setInputFields] = useState(emptyFields);
  const { setIsAuthenticated } = useContext(UserContext)!;
  const navigate = useNavigate();
  const submitHandler = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3000/login", {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      method: "post",
      body: JSON.stringify(inputFields),
    });
    const data = await res.json();
    if (res.status != 200) return setMessage("Error: " + data.message);
    setIsAuthenticated(true);
    navigate("/");
  };
  return (
    <div className="h-screen bg-[#212121] flex flex-col justify-center items-center">
      <form
        onSubmit={(e) => submitHandler(e)}
        className="text-white flex flex-col gap-2"
      >
        <h1 className="text-3xl">Log in</h1>
        <Input
          value={inputFields.email}
          onChange={(e) =>
            setInputFields((prev) => {
              return { ...prev, email: e.target.value };
            })
          }
          placeholder="email"
        />
        <Input
          placeholder="password"
          type="password"
          value={inputFields.password}
          onChange={(e) =>
            setInputFields((prev) => {
              return { ...prev, password: e.target.value };
            })
          }
        />
        <RedSubmitButton>Submit</RedSubmitButton>
        <Link to={"/signin"}>Create account</Link>
      </form>
      {message && <div className="text-red-500 text-xl">{message}</div>}
    </div>
  );
};

export default LogIn;
