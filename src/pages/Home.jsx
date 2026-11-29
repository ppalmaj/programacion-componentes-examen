import { useState } from "react";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";

function Home() {

    const [cart, setCart] = useState([]);

    const products = [
        {
            id: 1,
            name: "Notebook",
            price: 500000
        },
        {
            id: 2,
            name: "Mouse",
            price: 15000
        },
        {
            id: 3,
            name: "Teclado",
            price: 30000
        }
    ];

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const removeFromCart = (productId) => {

        const index = cart.findIndex(
            item => item.id === productId
        );

        if (index === -1) return;

        const nuevoCarrito = [...cart];

        nuevoCarrito.splice(index, 1);

        setCart(nuevoCarrito);
    };

    return (

        <div className="container py-4">

            <div className="bg-primary text-white p-4 rounded shadow mb-5">

                <h1 className="display-5 fw-bold">
                    💻 Tienda Tecnológica
                </h1>

                <p className="mb-0">
                    Aplicación desarrollada con React,
                    Bootstrap y Firebase para el examen de
                    Programación de Componentes.
                </p>

            </div>

            <div className="mb-4">

                <h2>
                    🛍️ Productos Disponibles
                </h2>

                <p className="text-muted">
                    Selecciona los productos que deseas agregar
                    al carrito.
                </p>

            </div>

            <div className="row">

                {products.map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                        onAdd={addToCart}
                    />

                ))}

            </div>

            <Cart
                cart={cart}
                onRemove={removeFromCart}
            />

        </div>

    );
}

export default Home;