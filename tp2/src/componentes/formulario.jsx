import { useState } from 'react';

function Formulario({ agregarItem }) {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación de datos coherentes (Requisito: Validaciones)
    if (nombre.trim() === '' || cantidad <= 0) {
      alert("Por favor, ingresá un nombre y una cantidad mayor a 0.");
      return;
    }

    agregarItem({ nombre, cantidad });
    
    // Requisito: Limpiar campos tras agregar
    setNombre('');
    setCantidad('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Producto..." 
        value={nombre} 
        onChange={(e) => setNombre(e.target.value)} //Esto garantiza que React tenga el control total de lo que se escribe
      />
      <input 
        type="number" 
        placeholder="Cantidad..." 
        value={cantidad} 
        onChange={(e) => setCantidad(e.target.value)} 
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default Formulario;