import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";

import Home from "../pages/Home";
import FormPage from "../pages/FormPage";
import LoginPage from "../pages/LoginPage";

function AppRouter() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/formulario"
                    element={<FormPage />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default AppRouter;