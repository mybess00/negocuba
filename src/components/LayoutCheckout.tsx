import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ACCESS_TOKEN_KEY } from "../utils/const";
import { Outlet } from "react-router-dom";

export default function LayoutCheckout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!token) {
      //navigate("/user/login");
    }
  }, [navigate]);
  return <Outlet />;
}
