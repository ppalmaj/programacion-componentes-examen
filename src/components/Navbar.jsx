import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <Link className="navbar-brand" to="/">
                    Examen Programación de Componentes
                </Link>

                <div className="navbar-nav">

                    <Link
                        className="nav-link"
                        to="/"
                    >
                        Inicio
                    </Link>

                    <Link
                        className="nav-link"
                        to="/formulario"
                    >
                        Formulario
                    </Link>

                    <Link
                        className="nav-link"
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