import { useEffect, useState } from "react";
import PlantList from "../components/PlantList";
import Searchfield from "../components/Searchfield";
import "./Home.css";

const plants = [
  { id: 1, common: "Snake Plant", scientific: "Sansevieria trifasciata", light: "Low to bright indirect light", watering: "Every 2-3 weeks", soil: "Well-draining cactus mix", level: "Beginner", image: "src/images/snakeplant.jpg" },
  { id: 2, common: "Spider Plant", scientific: "Chlorophytum comosum", light: "Bright indirect light", watering: "Every 1-2 weeks", soil: "Well-draining potting mix", level: "Intermediate", image: "src/images/spiderplant.jpg" },
  { id: 3, common: "Fiddle-Leaf Fig", scientific: "Ficus lyrata", light: "Bright indirect light (6+ hrs)", watering: "When soil is dry", soil: "Peat-based mix with perlite", level: "Expert", image: "src/images/fiddleleaf.jpg" }
];

function Home() {
  const [filterText, setFilterText] = useState(() => {
    return localStorage.getItem("filterTextinStorage") || "";
  });

  useEffect(() => {
    localStorage.setItem("filterTextinStorage", filterText);
  }, [filterText]);

  const sortedPlants = [...plants].sort((a, b) => a.common.localeCompare(b.common));

  const filteredPlants = sortedPlants.filter(plant =>
    plant.common.toLowerCase().includes(filterText.toLowerCase()) ||
    plant.scientific.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleInputChange = (event) => setFilterText(event.target.value);

  return (
    <div>
      <Searchfield handleinput={handleInputChange} filter={filterText} />
      <PlantList plants={filteredPlants} />
    </div>
  );
}

export default Home;