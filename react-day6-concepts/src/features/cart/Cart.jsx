import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, decreaseQuantity, clearCart } from './cartSlice';

export default function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Phone', price: 15000 },
    { id: 3, name: 'Headphones', price: 2000 }
  ];

  const totalPrice = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <div>
      <h2>Cart System</h2>
      <h3>Products:</h3>
      {products.map(p => <div key={p.id}>{p.name} - ₹{p.price} <button onClick={() => dispatch(addToCart(p))}>Add</button></div>)}
      <h3>Cart:</h3>
      {items.length === 0 ? <p>Empty</p> : items.map(i => (
        <div key={i.id}>{i.name} x {i.quantity} - ₹{i.price * i.quantity}
          <button onClick={() => dispatch(addToCart(i))}>+</button>
          <button onClick={() => dispatch(decreaseQuantity(i.id))}>-</button>
          <button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button>
        </div>
      ))}
      {items.length > 0 && <h4>Total: ₹{totalPrice} <button onClick={() => dispatch(clearCart())}>Clear Cart</button></h4>}
    </div>
  );
}
