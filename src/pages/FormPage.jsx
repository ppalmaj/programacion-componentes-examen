import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebase_temp";

function FormPage() {

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");

    const [errores, setErrores] = useState({});

    const guardar = async (e) => {

        e.preventDefault();

        const nuevosErrores = {};

        if (!nombre.trim()) {
            nuevosErrores.nombre = "El nombre es obligatorio";
        } else if (nombre.length < 3) {
            nuevosErrores.nombre =
                "El nombre debe tener al menos 3 caracteres";
        }

        if (!correo.trim()) {
            nuevosErrores.correo = "El correo es obligatorio";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)
        ) {
            nuevosErrores.correo = "Ingrese un correo válido";
        }

        if (!telefono.trim()) {
            nuevosErrores.telefono =
                "El teléfono es obligatorio";
        } else if (telefono.length < 8) {
            nuevosErrores.telefono =
                "El teléfono debe tener al menos 8 caracteres";
        }

        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        try {

            await addDoc(
                collection(db, "clientes"),
                {
                    nombre,
                    correo,
                    telefono,
                    fecha: new Date()
                }
            );

            alert("Cliente guardado correctamente");

            setNombre("");
            setCorreo("");
            setTelefono("");
            setErrores({});

        } catch (error) {

            console.error(error);

            alert("Error al guardar");

        }

    };

    return (
        <div className="container mt-4">

            <h1>Formulario de Contacto</h1>

            <form onSubmit={guardar}>

                <div className="mb-3">

                    <label className="form-label">
                        Nombre
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={nombre}
                        onChange={(e) =>
                            setNombre(e.target.value)
                        }
                    />

                    {errores.nombre && (
                        <div className="text-danger mt-1">
                            {errores.nombre}
                        </div>
                    )}

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Correo
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        value={correo}
                        onChange={(e) =>
                            setCorreo(e.target.value)
                        }
                    />

                    {errores.correo && (
                        <div className="text-danger mt-1">
                            {errores.correo}
                        </div>
                    )}

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Teléfono
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={telefono}
                        onChange={(e) =>
                            setTelefono(e.target.value)
                        }
                    />

                    {errores.telefono && (
                        <div className="text-danger mt-1">
                            {errores.telefono}
                        </div>
                    )}

                </div>

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    Guardar
                </button>

            </form>

        </div>
    );
}

export default FormPage;