import { useEffect, useState } from "react";
import Card from "../components/Card";

function Home(){
  const [recetas, setRecetas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    async function load(){
      setLoading(true);
      setError(null);
      try{
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood");
        if(!res.ok) throw new Error("Error en la petición");
        const data = await res.json();
        setRecetas(data.meals || []);
      }catch(e){
        setError(e.message);
      }finally{
        setLoading(false);
      }
    }
    load();
  },[]);

  return (
    <div className="container">
      <h1>Recetas de Mariscos</h1>
      {loading && <p>Cargando recetas...</p>}
      {error && <p style={{color:"crimson"}}>Error: {error}</p>}
      {!loading && recetas && (
        <div className="recetas-grid">
          {recetas.map(r => <Card key={r.idMeal} receta={r} />)}
        </div>
      )}
      {!loading && recetas && recetas.length === 0 && <p>No se encontraron recetas.</p>}
    </div>
  );
}

export default Home;
