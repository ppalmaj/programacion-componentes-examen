function ProductCard({ product, onAdd }) {

    return (
        <div className="col-md-4">

            <div className="card mb-3">

                <div className="card-body">

                    <h5>
                        {product.name}
                    </h5>

                    <p>
                        ${product.price}
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => onAdd(product)}
                    >
                        Agregar al carrito
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;