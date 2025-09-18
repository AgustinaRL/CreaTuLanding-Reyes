import React from 'react';
import { CartWidget } from './CartWidget';
import "./NavBar.css";
import logo from "../assets/logotipo.jpg"

export const NavBar = ({ carritoCantidad }) => {
  return (
   
     <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="navbar-logo" />
        <h1>Lecturas Mágicas</h1>
      </div>

      <div className="navbar-center">
        <ul>
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Productos</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </div>

      <div className="navbar-right">
        <div className="carrito-widget">🛒 0</div>
      </div>
    </nav>
  );
};

  
