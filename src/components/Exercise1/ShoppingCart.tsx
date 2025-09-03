import React, { useMemo } from "react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const ShoppingCart: React.FC = () => {
  const cartItems: CartItem[] = [
    { id: 1, name: "Laptop", price: 15000000, quantity: 1 },
    { id: 2, name: "Headphone", price: 200000, quantity: 2 },
    { id: 3, name: "Mouse", price: 100000, quantity: 3 },
  ];

  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price.toLocaleString()} × {item.quantity}
          </li>
        ))}
      </ul>
      <h3>Total: {totalPrice.toLocaleString()}VND</h3>
    </div>
  );
};

export default ShoppingCart;
