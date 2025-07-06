import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { UserContext } from "../context/useContext";
import { ErrorMessage, Input, RedSubmitButton } from "../components/Input";
import {
  signInSchema,
  type signInData,
} from "../interfaces/schemas/signInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import axios, { isAxiosError } from "axios";

const SignIn = () => {
  const [message, setMessage] = useState("");
  const backend_url = "http://localhost:3000";
  const { setIsAuthenticated } = useContext(UserContext)!;
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signInData>({ resolver: zodResolver(signInSchema) });
  const onSubmit = async (data: signInData) => {
    try {
      const res = await axios.post(`${backend_url}/signin`, data, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res.status === 201) {
        setIsAuthenticated(true);
        navigate("/");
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
  return (
    <div className="h-screen bg-[#212121] flex justify-center items-center">
      <form
        className=" flex text-black flex-col gap-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        {message && (
          <ErrorMessage className="text-red-500">{message}</ErrorMessage>
        )}
        <h1 className="text-3xl text-white "> Sign in</h1>
        <Input {...register("firstName")} placeholder="first name" />
        {errors.firstName && (
          <ErrorMessage>{errors.firstName.message}</ErrorMessage>
        )}
        <Input {...register("lastName")} placeholder="last name" />
        {errors.lastName && (
          <ErrorMessage>{errors.lastName.message}</ErrorMessage>
        )}
        <Input {...register("email")} placeholder="email" />
        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
        <Input
          {...register("password")}
          placeholder="password"
          type="password"
        />
        {errors.password && (
          <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}
        <RedSubmitButton>submit</RedSubmitButton>
        <Link className="text-white" to="/login">
          Already have an account
        </Link>
      </form>
    </div>
  );
};

export default SignIn;
