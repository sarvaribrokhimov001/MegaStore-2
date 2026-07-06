import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

  const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Bo'sh maydonni to'ldiring !", {
        duration: 2000,
        style: {
          backgroundColor: "black",
          color: "red",
          border: "5px solid red",
          fontWeight: "bold",
          fontSize: "20px",
          minWidth: "350px",
          borderRadius: "20px",
          boxShadow: `0 0 10px #ef4444, 0 0 20px #ef4444, 0 0 40px #ef4444, 0 0 80px #ef4444`,
        }
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find((user) => user.email.trim().toLowerCase() === email.trim().toLowerCase() && user.password === password);

    if (!foundUser) {
      toast.error("Email yoki password noto'g'ri kiritildi !", {
        duration: 2000,
        style: {
            backgroundColor: "black",
            color: "red",
            border: "5px solid red",
            fontWeight: "bold",
            fontSize: "20px",
            minWidth: "350px",
            borderRadius: "20px",
            boxShadow: `0 0 10px #ef4444, 0 0 20px #ef4444, 0 0 40px #ef4444, 0 0 80px #ef4444`,
        }
      })
      return;
    }

    login(foundUser);
    toast.success("Muvaffaqiyatli login qilindi !", {
        style: {
          backgroundColor: "black",
          color: "green",
          border: "5px solid green",
          fontWeight: "bold",
          fontSize: "20px",
          minWidth: "400px",
          borderRadius: "20px",
          boxShadow: `0 0 10px #22c55e, 0 0 20px #22c55e, 0 0 40px #22c55e, 0 0 80px #22c55e`,
        }   
    });
    navigate("/");
  };

  return (
    <div className="w-full h-211 flex justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-8 w-[500px] h-[390px] bg-black border rounded-3xl mx-auto mt-20">
        <input className="text-red-600 font-bold w-[350px] h-[50px] pl-5 text-2xl rounded-2xl border border-red-600" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="text-red-600 font-bold w-[350px] h-[50px] pl-5 text-2xl rounded-2xl border border-red-600" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button className="bg-black h-12 rounded-xl w-[120px] text-red-600 font-bold border-4 text-[20px] hover:text-yellow-400 transition"> Login </button>
      </form>
    </div>
  );
};
export default LoginPage;