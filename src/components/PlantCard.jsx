import { Link } from "react-router-dom";
import "./PlantCard.css";
import snakeplant from "../images/snakeplant.jpg";
import fiddleleaf from "../images/fiddleleaf.jpg";
import spiderplant from "../images/spiderplant.jpg";

const IMAGES = {
  snakeplant,
  fiddleleaf,
  spiderplant,
};

export default function PlantCard({ plant, onDelete, onEdit }) {
  // plant.image can be a full URL or a key that maps to a bundled image
  const myimage = IMAGES[plant.image] || plant.image || snakeplant;

  return (
    <div className="plant-card">
      <img src={myimage} alt={plant.common} />
      <h2>{plant.common}</h2>
      <h4>{plant.scientific}</h4>
      <p>Watering: {plant.watering}</p>
      <p>Light: {plant.light}</p>
        <p>Soil: {plant.soil}</p>
        <p>Level: {plant.level}</p>
        

      <div className="card-actions">
        {typeof onEdit === "function" && <button onClick={() => onEdit(plant)}>Edit</button>}
        {typeof onDelete === "function" && <button onClick={() => onDelete(plant.id)}>Delete</button>}
      </div>
    </div>
  );
}