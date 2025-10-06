// Servicio opcional para organizar llamadas a TheMealDB
export async function listarPorCategoria(cat = "Seafood"){
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(cat)}`);
  if(!res.ok) throw new Error("Error en API");
  const data = await res.json();
  return data.meals || [];
}

// Obtener detalles de una receta por su ID
export async function obtenerPorId(id){
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  if(!res.ok) throw new Error("Error en API");
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}
