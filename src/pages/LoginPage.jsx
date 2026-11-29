import { useEffect, useState } from "react";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "firebase/auth";

import { auth } from "../services/firebase";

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
            setEmail("");
            setPassword("");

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
            setEmail("");
            setPassword("");

        } catch (error) {

            alert(error.message);

        }

    };

    const cerrarSesion = async () => {

        try {

            await signOut(auth);

            alert("Sesión cerrada");

            setEmail("");
            setPassword("");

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

        <div className="container py-4">

            <div className="row justify-content-center">

                <div className="col-12 col-md-8 col-lg-6">

                    <div className="card shadow border-0">

                        <div className="card-header bg-primary text-white">

                            <h2 className="mb-0">
                                🔐 Firebase Authentication
                            </h2>

                        </div>

                        <div className="card-body">

                            <p className="text-muted">

                                Registra usuarios, inicia sesión y
                                administra la autenticación utilizando
                                Firebase Authentication.

                            </p>

                            <div className="mb-3">

                                <label className="form-label fw-bold">
                                    Correo Electrónico
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    disabled={usuario}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-bold">
                                    Contraseña
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    disabled={usuario}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                            </div>

                            {usuario && (

                                <div className="alert alert-success">

                                    <h5>
                                        ✅ Usuario Conectado
                                    </h5>

                                    <p className="mb-1">
                                        <strong>Email:</strong>
                                        {" "}
                                        {usuario.email}
                                    </p>

                                    <p className="mb-0">
                                        <strong>UID:</strong>
                                        {" "}
                                        {usuario.uid}
                                    </p>

                                </div>

                            )}

                            <div className="d-grid gap-2">

                                <button
                                    className="btn btn-primary"
                                    onClick={registrar}
                                >
                                    👤 Registrarse
                                </button>

                                <button
                                    className="btn btn-success"
                                    onClick={iniciarSesion}
                                >
                                    🔓 Iniciar Sesión
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={cerrarSesion}
                                >
                                    🚪 Cerrar Sesión
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default LoginPage;