import { useContext, useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { ErrorMessage, Input, RedSubmitButton } from "../components/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { logInSchema, type logInData } from "../interfaces/schemas/loginSchema";
const LogIn = () => {
  const { setIsAuthenticated } = useContext(UserContext)!;
  const [message, setMessage] = useState();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<logInData>({ resolver: zodResolver(logInSchema) });
  const onSubmit = async (data: logInData) => {
    const res = await fetch("http://localhost:3000/login", {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      method: "post",
      body: JSON.stringify(data),
    });
    if (res.status != 200) {
      const data = await res.json();
      setMessage(data.message);
      return;
    }
    setIsAuthenticated(true);
    navigate("/");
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
