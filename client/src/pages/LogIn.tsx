import { useContext, useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { ErrorMessage } from "../components/Message";
import { RedSubmitButton } from "../components/Button";
import { Input } from "../components/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { logInSchema, type logInData } from "../interfaces/schemas/loginSchema";
import axios from "axios";
const LogIn = () => {
  const { setIsAuthenticated } = useContext(UserContext)!;
  const [message, setMessage] = useState<string>();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<logInData>({ resolver: zodResolver(logInSchema) });
  const onSubmit = async (data: logInData) => {
    try {
      await axios.post("/api/login", data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      setIsAuthenticated(true);
      navigate("/");
    } catch (err: any) {
      console.error(err);
      err.message && setMessage(err.message);
    }
  };
  errors.email && setMessage(errors.email.message);
  errors.password && setMessage(errors.password.message);
  return (
    <div className="h-screen bg-[#212121] flex flex-col justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="text-white flex flex-col gap-2"
      >
        <h1 className="text-3xl">Log in</h1>
        <Input
          {...register("email", { required: "Email is required" })}
          placeholder="email"
        />
        <Input
          placeholder="password"
          type="password"
          {...register("password", { required: "Password is required" })}
        />
        <RedSubmitButton>Submit</RedSubmitButton>
        {message && <ErrorMessage>{message}</ErrorMessage>}
        <Link to={"/signin"}>Create account</Link>
      </form>
    </div>
  );
};

export default LogIn;
