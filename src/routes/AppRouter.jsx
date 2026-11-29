import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";

import Home from "../pages/Home";
import FormPage from "../pages/FormPage";
import LoginPage from "../pages/LoginPage";

function AppRouter() {
    return (
        <HashRouter>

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

        </HashRouter>
    );
}

export default AppRouter;