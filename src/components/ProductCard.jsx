function ProductCard({ product, onAdd }) {

    const iconos = {
        Notebook: "💻",
        Mouse: "🖱️",
        Teclado: "⌨️"
    };

    return (
        <div className="col-12 col-md-4 mb-4">

            <div className="card h-100 shadow border-0">

                <div className="card-body text-center">

                    <div
                        style={{
                            fontSize: "3rem"
                        }}
                    >
                        {iconos[product.name] || "📦"}
                    </div>

                    <h4 className="mt-3">
                        {product.name}
                    </h4>

                    <h5 className="text-success fw-bold my-3">
                        $
                        {product.price.toLocaleString()}
                    </h5>

                    <button
                        className="btn btn-primary w-100"
                        onClick={() => onAdd(product)}
                    >
                        ➕ Agregar al carrito
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;