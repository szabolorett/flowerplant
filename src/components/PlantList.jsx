import PlantCard from "./PlantCard";
import "./PlantList.css";

export default function PlantList({ plants, onDelete, onEdit }) {
  return (
    <div className="plant-list">
      {plants.map(plant => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}