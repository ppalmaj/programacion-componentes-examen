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

        <div className="card shadow border-0 mt-5">

            <div className="card-header bg-success text-white">

                <h3 className="mb-0">
                    🛒 Resumen de Compra
                </h3>

            </div>

            <div className="card-body">

                {
                    cart.length === 0 ? (

                        <div className="alert alert-warning text-center">

                            Tu carrito está vacío.

                        </div>

                    ) : (

                        <>
                            <p className="text-muted">

                                Productos agregados:
                                {" "}
                                <strong>
                                    {cart.length}
                                </strong>

                            </p>

                            <ul className="list-group">

                                {productos.map(producto => (

                                    <li
                                        key={producto.id}
                                        className="list-group-item"
                                    >

                                        <div className="d-flex justify-content-between align-items-center">

                                            <div>

                                                <h5 className="mb-1">
                                                    {producto.name}
                                                </h5>

                                                <small className="text-muted">

                                                    Cantidad:
                                                    {" "}
                                                    {producto.cantidad}

                                                </small>

                                            </div>

                                            <div className="text-end">

                                                <div className="fw-bold text-success mb-2">

                                                    $
                                                    {(producto.price * producto.cantidad)
                                                        .toLocaleString()}

                                                </div>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        onRemove(producto.id)
                                                    }
                                                >
                                                    🗑️ Eliminar
                                                </button>

                                            </div>

                                        </div>

                                    </li>

                                ))}

                            </ul>

                            <div className="card mt-4 border-success">

                                <div className="card-body text-center">

                                    <h5 className="text-muted">
                                        Total de la compra
                                    </h5>

                                    <h2 className="text-success fw-bold">

                                        $
                                        {total.toLocaleString()}

                                    </h2>

                                </div>

                            </div>

                        </>
                    )
                }

            </div>

        </div>

    );
}

export default Cart;