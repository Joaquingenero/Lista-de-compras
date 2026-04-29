import { useState } from 'react'
import Formulario from './componentes/formulario'
import Lista from './componentes/lista'
import carritoImg from './assets/carrito.avif' 
import './App.css'

function App() {
  const [items, setItems] = useState([]);

  const agregarItem = (nuevoItem) => {
    // Agregamos la propiedad 'comprado: false' por defecto
    setItems([...items, { ...nuevoItem, id: Date.now(), cantidad: parseInt(nuevoItem.cantidad), comprado: false }]);
  };

  const eliminarItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const aumentarCantidad = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item));
  };

  const disminuirCantidad = (id) => {
    setItems(items.map(item => item.id === id && item.cantidad > 1 ? { ...item, cantidad: item.cantidad - 1 } : item));
  };

  // NUEVO: Alternar estado comprado/pendiente
  const alternarComprado = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, comprado: !item.comprado } : item
    ));
  };

  // NUEVO: Editar el nombre del producto
  const editarNombre = (id, nuevoNombre) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, nombre: nuevoNombre } : item
    ));
  };

  return (
    <div className="container">
      <h1>Mi Lista de Compras</h1>
      <p className="contador">Tienes <strong>{items.length}</strong> productos</p>

      <Formulario agregarItem={agregarItem} />
      
      <Lista 
        items={items} 
        eliminarItem={eliminarItem} 
        aumentarCantidad={aumentarCantidad}
        disminuirCantidad={disminuirCantidad}
        alternarComprado={alternarComprado}
        editarNombre={editarNombre}
      />

      <img src={carritoImg} alt="Carrito" className="img-carrito-mini" />
    </div>
  )
}

export default App