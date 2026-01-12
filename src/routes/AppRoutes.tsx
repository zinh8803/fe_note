import MainPage from "@/pages/MainPage";
import SignInPage from "@/pages/SignInPage";
import SignUpPage from "@/pages/SignUpPage";
import { BrowserRouter, Route, Routes } from "react-router";
import { Toaster } from "sonner";
import PrivateRoute from "./PrivateRoute";

const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<SignInPage />} />

          <Route path="/register" element={<SignUpPage />} />

          <Route element={<PrivateRoute />}>
            <Route path="/" element={<MainPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </>
  );
};
export default AppRoutes;
