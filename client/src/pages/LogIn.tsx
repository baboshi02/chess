import { Link } from "react-router";
const LogIn = () => {
  return (
    <div className="h-screen bg-[#212121] flex justify-center items-center">
      <form className="text-white flex flex-col gap-2">
        <h1 className="text-3xl">Log in</h1>
        <input className="bg-gray-200" required placeholder="email" />
        <input className="bg-gray-200" required placeholder="password" />
        <button
          type="submit"
          className="bg-red-500 rounded p-1 hover:cursor-pointer hover:bg-red-200"
        >
          Submit
        </button>
        <Link to={"/signin"}>Create account</Link>
      </form>
    </div>
  );
};

export default LogIn;
