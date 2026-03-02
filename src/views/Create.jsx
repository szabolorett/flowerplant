import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import "./Create.css";

export default function Create({ onSubmit, editingPlant }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [wateringFrequency, setWateringFrequency] = useState("");
  const [lightRequirements, setLightRequirements] = useState("");
  const [soilType, setSoilType] = useState("");
  const [difficultyLevel, setDifficultyLevel] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(""); // <-- new

  useEffect(() => {
    if (editingPlant) {
      setName(editingPlant.common || "");
      setScientificName(editingPlant.scientific || "");
      setWateringFrequency(editingPlant.watering || "");
      setLightRequirements(editingPlant.light || "");
      setSoilType(editingPlant.soil || "");
      setDifficultyLevel(editingPlant.level || "");
      setDescription(editingPlant.description || "");
      setImage(editingPlant.image || ""); // <-- prefill image when editing
    } else {
      setName("");
      setScientificName("");
      setWateringFrequency("");
      setLightRequirements("");
      setSoilType("");
      setDifficultyLevel("");
      setDescription("");
      setImage("");
    }
  }, [editingPlant]);

  const createHandler = (e) => {
    e.preventDefault();
    const newPlant = {
      id: editingPlant?.id, // keep id when editing
      common: name,
      scientific: scientificName,
      watering: wateringFrequency,
      light: lightRequirements,
      soil: soilType,
      level: difficultyLevel,
      description: description,
      image: image, // <-- include image
    };
    if (typeof onSubmit === "function") {
      onSubmit(newPlant);
    } else {
      console.warn("onSubmit handler not provided to Create component");
    }
    // if your Create is embedded on the MyPlants page you may not want to navigate away:
    navigate("/myplants");
  };

  return (
    <form onSubmit={createHandler}>
      <h2>{editingPlant ? "Edit Plantcard" : "Create New Plantcard"}</h2>
      <div>
        <label htmlFor='name'>Name:</label>
        <input type="text" id='name' name='name' value={name} required onChange={(e) => setName(e.target.value)} />
      </div>

      <div>
        <label htmlFor='image'>Image URL or key:</label>
        <input
          type="text"
          id="image"
          name="image"
          value={image}
          placeholder="https://...jpg or 'snakeplant'"
          onChange={(e) => setImage(e.target.value)}
        />
        <small>Enter an image URL or a key like "snakeplant" to use a bundled image.</small>
      </div>

      <div>
        <label htmlFor='scientific-name'>Scientific Name:</label>
        <input type="text" id='scientific-name' name='scientific-name' value={scientificName} required onChange={(e) => setScientificName(e.target.value)} />
      </div>
      <div>
        <label htmlFor='watering-frequency'>Watering Frequency:</label>
        <input type="text" id='watering-frequency' name='watering-frequency' value={wateringFrequency} required onChange={(e) => setWateringFrequency(e.target.value)} />
      </div>
      <div>
        <label htmlFor='light-requirements'>Light Requirements:</label>
        <input type="text" id='light-requirements' name='light-requirements' value={lightRequirements} required onChange={(e) => setLightRequirements(e.target.value)} />
      </div>
      <div>
        <label htmlFor='soil-type'>Soil Type:</label>
        <input type="text" id='soil-type' name='soil-type' value={soilType} required onChange={(e) => setSoilType(e.target.value)} />
      </div>
      <div>
        <label htmlFor='difficulty-level'>Difficulty Level:</label>
        <input type="text" id='difficulty-level' name='difficulty-level' value={difficultyLevel} required onChange={(e) => setDifficultyLevel(e.target.value)} />
      </div>
      <div>
        <label htmlFor='description'>Description:</label>
        <textarea id='description' name='description' value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      </div>
      <button type="submit">{editingPlant ? "Save Changes" : "Create Plantcard"}</button>
    </form>
  );
}