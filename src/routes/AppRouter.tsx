import { Routes } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getRoutes } from "./routes";

export default function AppRouter() {
  const { user } = useAuth();

  return (
    <Routes>{getRoutes(user)}</Routes>
  );
}

