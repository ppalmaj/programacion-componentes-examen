function Cart({ cart, onRemove }) {

    const productosAgrupados = cart.reduce(
        (acumulado, producto) => {

            if (!acumulado[producto.id]) {

                acumulado[producto.id] = {
                    ...producto,
                    cantidad: 0
                };

            }

            acumulado[producto.id].cantidad++;

            return acumulado;

        },
        {}
    );

    const productos = Object.values(
        productosAgrupados
    );

    const total = cart.reduce(
        (acumulado, producto) =>
            acumulado + producto.price,
        0
    );

    return (

        <div className="mt-5">

            <h2>
                Carrito ({cart.length} productos)
            </h2>

            {
                cart.length === 0 ? (

                    <div className="alert alert-warning">
                        No hay productos en el carrito.
                    </div>

                ) : (

                    <>
                        <ul className="list-group">

                            {productos.map(producto => (

                                <li
                                    key={producto.id}
                                    className="list-group-item d-flex justify-content-between align-items-center"
                                >

                                    <div>

                                        <strong>
                                            {producto.name}
                                        </strong>

                                        <br />

                                        Cantidad:
                                        {" "}
                                        {producto.cantidad}

                                    </div>

                                    <div>

                                        <div className="text-end mb-2">

                                            $
                                            {(producto.price * producto.cantidad)
                                                .toLocaleString()}

                                        </div>

                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() =>
                                                onRemove(producto.id)
                                            }
                                        >
                                            Eliminar
                                        </button>

                                    </div>

                                </li>

                            ))}

                        </ul>

                        <div className="alert alert-success mt-3">

                            <strong>
                                Total:
                            </strong>

                            {" "}

                            $
                            {total.toLocaleString()}

                        </div>

                    </>
                )
            }

        </div>

    );
}

export default Cart;