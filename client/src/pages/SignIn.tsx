import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { Input, RedSubmitButton } from "../components/Input";

const SignIn = () => {
  const [message, setMessage] = useState("");
  const emptyFields = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  };
  const [inputFields, setInputFields] = useState(emptyFields);
  const backend_url = "http://localhost:3000";
  const { setIsAuthenticated } = useContext(UserContext)!;
  const navigate = useNavigate();
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${backend_url}/signin`, {
      method: "post",
      body: JSON.stringify(inputFields),
      headers: { "Content-Type": "application/json" },
      mode: "cors",
      credentials: "include",
    });
    if (res.status > 400) {
      setMessage("There seems to be an error");
      return;
    }
    if (res.status === 201) {
      setIsAuthenticated(true);
      setInputFields(emptyFields);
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
        <Input
          value={inputFields.firstName}
          onChange={(e) =>
            setInputFields((prev) => {
              return { ...prev, firstName: e.target.value };
            })
          }
          placeholder="first name"
        />
        <Input
          value={inputFields.lastName}
          onChange={(e) =>
            setInputFields((prev) => {
              return { ...prev, lastName: e.target.value };
            })
          }
          placeholder="last name"
        />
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
          className="bg-gray-100"
          value={inputFields.password}
          onChange={(e) =>
            setInputFields((prev) => {
              return { ...prev, password: e.target.value };
            })
          }
          placeholder="password"
        />
        <RedSubmitButton>submit</RedSubmitButton>
        <Link className="text-white" to="/login">
          Already have an account
        </Link>
      </form>
    </div>
  );
};

export default SignIn;
