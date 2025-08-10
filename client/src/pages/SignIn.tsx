import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { UserContext } from "@src/context/useContext";
import { ErrorMessage } from "@src/components/Message";
import { RedSubmitButton } from "@src/components/Button";
import { Input } from "@src/components/Input";
import {
  signInSchema,
  type signInData,
} from "../interfaces/schemas/signInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import axios, { isAxiosError } from "axios";
import type User from "@src/interfaces/user";
import { ROUTES } from "@src/routes/MyRoutes";

const SignIn = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState<string>();
  const { setIsAuthenticated, setUser } = useContext(UserContext)!;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signInData>({ resolver: zodResolver(signInSchema) });
  const onSubmit = async (data: signInData) => {
    try {
      const res = await axios.post("/api/signin", data, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res.status === 201) {
        const res = await axios.get<User>("/api/users/me");
        setIsAuthenticated(true);
        setUser(res.data);
        navigate(ROUTES.HOME);
        setMessage("");
      }
    } catch (err) {
      if (isAxiosError(err)) {
        console.error("Error message: ", err.message);
        if (err.response?.data) {
          console.error("Server message: ", err.response.data.message);
          setMessage(err.response.data.message);
        }
      }
    }
  };
  errors.userName && setMessage(errors.userName.message);
  errors.email && setMessage(errors.email.message);
  errors.password && setMessage(errors.password.message);
  return (
    <div className="h-screen bg-[#212121] flex justify-center items-center">
      <form
        className=" flex text-black flex-col gap-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="text-3xl text-white "> Sign in</h1>
        <Input {...register("userName")} placeholder="username" />
        <Input {...register("email")} placeholder="email" />
        <Input
          {...register("password")}
          placeholder="password"
          type="password"
        />
        <RedSubmitButton>submit</RedSubmitButton>
        {message && (
          <ErrorMessage className="text-red-500">{message}</ErrorMessage>
        )}
        <Link className="text-white" to="/login">
          Already have an account
        </Link>
      </form>
    </div>
  );
};

export default SignIn;
