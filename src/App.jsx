import React, { useState } from 'react';
import { NavBar } from './components/NavBar';
import { ItemListContainer } from './components/ItemListContainer';

function App() {
  const [carrito, setCarrito] = useState(0); // cantidad de items en el carrito

  return (
    <>
      <NavBar carritoCantidad={carrito} />
      <ItemListContainer mensaje="¡Bienvenido a nuestra tienda!" />
    </>
  );
}

export default App;
