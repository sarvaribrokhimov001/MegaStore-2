import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(user => user.email === form.email);

    if(exists) { 
      toast.error("Bu email allaqachon mavjud !", {
        style: {
          backgroundColor: "black",
          color: "red",
          border: "5px solid red",
          fontWeight: "bold",
          fontSize: "20px",
          minWidth: "400px",
          borderRadius: "20px",
          boxShadow: "0 0 10px #ef4444,0 0 20px #ef4444,0 0 40px #ef4444",
        },
      });
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("Account yaratildi !", {
      style: {
        backgroundColor: "black",
        color: "green",
        border: "5px solid green",
        fontWeight: "bold",
        fontSize: "20px",
        minWidth: "350px",
        borderRadius: "20px",
        boxShadow: `0 0 10px #22c55e, 0 0 20px #22c55e, 0 0 40px #22c55e, 0 0 80px #22c55e`,
      }
    });
    navigate("/login");
  };

  return (
    <div className="w-full h-211 flex justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-8 w-[500px] h-[390px] bg-black border rounded-3xl mx-auto mt-20">
        <input className="text-red-600 font-bold w-[350px] h-[50px] pl-5 text-2xl rounded-2xl border border-red-600" 
          placeholder="Username" onChange={(e) =>
            setForm({
              ...form,
              username: e.target.value,
            })
          }
        />

        <input className="text-red-600 font-bold w-[350px] h-[50px] pl-5 text-2xl rounded-2xl border border-red-600"
          placeholder="Email" onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input className="text-red-600 font-bold w-[350px] h-[50px] pl-5 text-2xl rounded-2xl border border-red-600"
          type="password" placeholder="Password" onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button className="bg-black h-12 rounded-xl w-[120px] text-red-600 font-bold border-4 text-[20px] hover:text-yellow-400 transition"> Register </button>
      </form>
    </div>
  );
};
export default RegisterPage;