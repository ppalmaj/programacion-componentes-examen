import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar navbar-dark bg-dark shadow-sm">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    💻 Examen React
                </Link>

                <div className="d-flex gap-2">

                    <Link
                        className="btn btn-outline-light btn-sm"
                        to="/"
                    >
                        Inicio
                    </Link>

                    <Link
                        className="btn btn-outline-light btn-sm"
                        to="/formulario"
                    >
                        Formulario
                    </Link>

                    <Link
                        className="btn btn-outline-light btn-sm"
                        to="/login"
                    >
                        Login
                    </Link>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;