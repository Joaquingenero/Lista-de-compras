import Item from './item';

function Lista({ 
  items, 
  eliminarItem, 
  aumentarCantidad, 
  disminuirCantidad, 
  alternarComprado, 
  editarNombre 
}) {
  return (
    <div className="lista-container">
      {/* Mensaje si no hay productos */}
      {items.length === 0 ? (
        <p>Tu carrito está vacío 🛒</p>
      ) : (
        <ul>
          {items.map((item) => (
            <Item 
              key={item.id} 
              item={item} 
              eliminarItem={eliminarItem}
              aumentarCantidad={aumentarCantidad}
              disminuirCantidad={disminuirCantidad}
              alternarComprado={alternarComprado}
              editarNombre={editarNombre}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Lista;