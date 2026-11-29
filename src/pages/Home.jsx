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
        <div className="container mt-4">

            <h1 className="mb-4">
                Tienda React
            </h1>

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