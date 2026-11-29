import { useEffect, useState } from "react";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "firebase/auth";

import { auth } from "../services/firebase_temp";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [usuario, setUsuario] = useState(null);
    const registrar = async () => {

        try {

            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            alert("Usuario registrado");

        } catch (error) {

            alert(error.message);

        }

    };

    const iniciarSesion = async () => {

        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            alert("Sesión iniciada");

        } catch (error) {

            alert(error.message);

        }

    };

    const cerrarSesion = async () => {

        try {

            await signOut(auth);

            alert("Sesión cerrada");

        } catch (error) {

            alert(error.message);

        }

    };
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(
            auth,
            (user) => {
                setUsuario(user);
            }
        );

        return () => unsubscribe();

    }, []);

    return (

        <div className="container mt-4">

            <h1>
                Firebase Authentication
            </h1>

            <div className="mb-3">

                <label className="form-label">
                    Correo
                </label>

                <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

            </div>

            <div className="mb-3">

                <label className="form-label">
                    Contraseña
                </label>

                <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

            </div>

            {
                usuario && (
                    <div className="alert alert-success">

                        <p>
                            <strong>Usuario conectado:</strong>
                            {" "}
                            {usuario.email}
                        </p>

                        <p className="mb-0">
                            <strong>UID:</strong>
                            {" "}
                            {usuario.uid}
                        </p>

                    </div>
                )
            }

            <button
                className="btn btn-primary me-2"
                onClick={registrar}
            >
                Registrarse
            </button>

            <button
                className="btn btn-success me-2"
                onClick={iniciarSesion}
            >
                Iniciar Sesión
            </button>

            <button
                className="btn btn-danger"
                onClick={cerrarSesion}
            >
                Cerrar Sesión
            </button>

        </div>

    );
}

export default LoginPage;