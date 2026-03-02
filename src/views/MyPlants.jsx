import { useState, useEffect } from "react"
import PlantCard from "../components/PlantCard"
import PlantList from "../components/PlantList"
import Create from "./Create"
import "./MyPlants.css"

const MyPlants = () => {
  const [plants, setPlants] = useState([
    { id: 1, common: "Snake Plant", scientific: "Sansevieria", watering: "2 weeks", light: "Low", soil: "Well-draining", level: "Easy", image: "snakeplant" },
    { id: 2, common: "Fiddle Leaf", scientific: "Ficus lyrata", watering: "Weekly", light: "Bright indirect", soil: "Loamy", level: "Medium", image: "fiddleleaf" },
  ])
  const [editingPlant, setEditingPlant] = useState(null)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myPlants")) || []
    setPlants(stored)
  }, [])

  useEffect(() => {
    localStorage.setItem("myPlants", JSON.stringify(plants))
  }, [plants])

  const addPlant = (plant) => {
    if (editingPlant) {
      setPlants(plants.map(p => p.id === plant.id ? plant : p))
      setEditingPlant(null)
    } else {
      setPlants([...plants, { ...plant, id: Date.now() }])
    }
  }

  const deletePlant = (id) => {
    setPlants(plants.filter(p => p.id !== id))
  }

  const handleEdit = (plant) => {
    setEditingPlant(plant)
    setShowCreate(true)
  }

  const handleAddOrUpdate = (newPlant) => {
    if (newPlant.id) {
      // update existing
      setPlants(prev => prev.map(p => (p.id === newPlant.id ? { ...p, ...newPlant } : p)))
    } else {
      // add new
      const id = Date.now()
      setPlants(prev => [...prev, { ...newPlant, id }])
    }
    setEditingPlant(null)
    setShowCreate(false)
  }

  return (
    <div>
      <header style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <h1>My Plants</h1>
        {!showCreate ? (
          <button onClick={() => { setEditingPlant(null); setShowCreate(true); }}>
            Add New Plant
          </button>
        ) : (
          <button onClick={() => { setEditingPlant(null); setShowCreate(false); }}>
            Cancel
          </button>
        )}
      </header>

      {showCreate && (
        <section className="create-section">
          <Create onSubmit={handleAddOrUpdate} editingPlant={editingPlant} />
        </section>
      )}

      <section className="plant-list-section">
        <div className="grid">
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onDelete={deletePlant}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default MyPlants