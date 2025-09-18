import React from 'react';
import './NavBar.css'; 

export const CartWidget = ({ cantidad }) => {
  return (
    <div className="carrito-widget">
      🛒 {cantidad}
    </div>
  );
};