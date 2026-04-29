function Item({ item, eliminarItem, aumentarCantidad, disminuirCantidad, alternarComprado, editarNombre }) {
  return (
    <li className={`item ${item.comprado ? 'comprado' : ''}`}>
      <div className="item-info">
        {/* Input para editar el nombre en tiempo real */}
        <input 
          type="text" 
          className="item-input-edit"
          value={item.nombre} 
          onChange={(e) => editarNombre(item.id, e.target.value)}
        />
        
        <div className="controles-cantidad">
          <button className="btn-qty" onClick={() => disminuirCantidad(item.id)}>−</button>
          <span className="item-cantidad">{item.cantidad}</span>
          <button className="btn-qty" onClick={() => aumentarCantidad(item.id)}>+</button>
        </div>
      </div>

      <div className="item-acciones">
        {/* Checkbox o botón para marcar como comprado */}
        <button className="btn-check" onClick={() => alternarComprado(item.id)}>
          {item.comprado ? '✅' : '✔️'}
        </button>
        <button onClick={() => eliminarItem(item.id)} className="btn-eliminar">
          🗑️
        </button>
      </div>
    </li>
  );
}

export default Item;