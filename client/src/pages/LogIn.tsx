import { useContext, useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { ErrorMessage, Input, RedSubmitButton } from "../components/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { logInSchema, type logInData } from "../interfaces/schemas/loginSchema";
import axios, { isAxiosError } from "axios";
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
    } catch (err) {
      if (isAxiosError(err)) {
        console.error("Axios error: ", err.message);
        console.error("Status: ", err.response?.status);
        console.error("Data: ", err.response?.data);
        err.response?.status == 500
          ? setMessage("Error Connecting to server")
          : err.response?.data.message
            ? setMessage(err.response?.data.message)
            : setMessage(err.message);
      } else console.error("Unknown", err);
    }
  };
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
        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
        <Input
          placeholder="password"
          type="password"
          {...register("password", { required: "Password is required" })}
        />
        {errors.password && (
          <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}
        <RedSubmitButton>Submit</RedSubmitButton>
        {message && <ErrorMessage>{message}</ErrorMessage>}
        <Link to={"/signin"}>Create account</Link>
      </form>
    </div>
  );
};

export default LogIn;
