import { Link } from "react-router-dom";

const Card = ({ receta }) => {
  return (
    <div className="card">
      <img src={receta.strMealThumb} alt={receta.strMeal} />
      <h3>{receta.strMeal}</h3>
      <div style={{marginTop:"auto"}}>
        <Link className="btn" to={`/receta/${receta.idMeal}`}>Ver detalle</Link>
      </div>
    </div>
  );
};

export default Card;
