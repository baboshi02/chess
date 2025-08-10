import { useContext, useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { UserContext } from "@src/context/useContext";
import { ErrorMessage } from "@src/components/Message";
import { RedSubmitButton } from "@src/components/Button";
import { Input } from "@src/components/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  logInSchema,
  type logInData,
} from "@src/interfaces/schemas/loginSchema";
import axios, { isAxiosError } from "axios";
import type User from "@src/interfaces/user";
import { ROUTES } from "@src/routes/MyRoutes";
const LogIn = () => {
  const { setIsAuthenticated, setUser } = useContext(UserContext)!;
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
      const res = await axios.get<User>("/api/users/me");
      setIsAuthenticated(true);
      setUser(res.data);
      navigate(ROUTES.HOME);
    } catch (err: any) {
      if (isAxiosError(err)) {
        console.error("Axios error: ", err.message);
        console.error("Status: ", err.response?.status);
        console.error("Data: ", err.response?.data);
        err.response?.status == 500
          ? setMessage("Error Connecting to server")
          : err.response?.data.message
            ? setMessage(err.response?.data.message)
            : setMessage(err.message);
        return;
      }
      console.error(err);
      err.message && setMessage("unknown error occured");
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
        <Input
          placeholder="password"
          type="password"
          {...register("password", { required: "Password is required" })}
        />
        <RedSubmitButton>Submit</RedSubmitButton>
        {message && <ErrorMessage>{message}</ErrorMessage>}
        {errors.email ? (
          <ErrorMessage>{errors.email.message}</ErrorMessage>
        ) : (
          errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )
        )}
        <Link to={"/signin"}>Create account</Link>
      </form>
    </div>
  );
};

export default LogIn;
