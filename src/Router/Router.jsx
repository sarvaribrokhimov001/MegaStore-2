import HomePage from "../pages/HomePage";
import Navbar from "../components/Navbar";
import ViewPage from "../components/ViewPage";
import { Route, Routes } from 'react-router-dom'
import Footer from "../components/Footer";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

const Router = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ViewPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>

      <Footer />
    </>
  );
};
export default Router