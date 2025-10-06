import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Receta(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [receta, setReceta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    async function load(){
      setLoading(true);
      setError(null);
      try{
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        if(!res.ok) throw new Error("Error en la petición");
        const data = await res.json();
        setReceta(data.meals ? data.meals[0] : null);
      }catch(e){
        setError(e.message);
      }finally{
        setLoading(false);
      }
    }
    load();
  },[id]);

  if(loading) return <div className="container"><p>Cargando...</p></div>;
  if(error) return <div className="container"><p style={{color:"crimson"}}>Error: {error}</p></div>;
  if(!receta) return <div className="container"><p>No se encontró la receta.</p></div>;

  // construir lista de ingredientes simples
  const ingredientes = [];
  for(let i=1;i<=20;i++){
    const ingr = receta[`strIngredient${i}`];
    const med = receta[`strMeasure${i}`];
    if(ingr && ingr.trim()) ingredientes.push(`${ingr} ${med || ""}`.trim());
  }

  return (
    <div className="container">
      <button className="btn" onClick={()=> navigate(-1)}>Volver</button>
      <h2 style={{marginTop:"1rem"}}>{receta.strMeal}</h2>
      <img src={receta.strMealThumb} alt={receta.strMeal} style={{width:"100%",maxWidth:500,borderRadius:8}} />
      <h3>Ingredientes</h3>
      <ul>
        {ingredientes.map((it,idx)=> <li key={idx}>{it}</li>)}
      </ul>
      <h3>Instrucciones</h3>
      <p style={{whiteSpace:"pre-wrap"}}>{receta.strInstructions}</p>
    </div>
  );
}

export default Receta;
