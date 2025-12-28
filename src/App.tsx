import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./contexts/AuthContext";
import AppRouter from "./routes/AppRouter";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </BrowserRouter>

      <ToastContainer
        theme="light"
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        pauseOnHover
        closeOnClick
      />
    </>
  );
}
