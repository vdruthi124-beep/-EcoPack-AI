
import React from "react";

function Materials({ onBack }) {
  const materials = [
    {
      name: "Chitosan",
      description: "Biodegradable material with antimicrobial properties.",
      use: "Suitable for certain fresh food packaging."
    },
    {
      name: "Alginate",
      description: "Biodegradable material that can form protective films.",
      use: "Used in food coatings and packaging."
    },
    {
      name: "Bagasse",
      description: "Plant-based material made from sugarcane waste.",
      use: "Used to make food containers."
    },
    {
      name: "Nanocellulose",
      description: "Renewable material that can improve packaging strength.",
      use: "Used in bio-based packaging films."
    }
  ];

  return (
    <div className="dashboard">
      <h1>Bio-Composite Materials</h1>
      <p>Explore sustainable food packaging materials</p>

      <div className="dashboard-grid">
        {materials.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p><strong>Uses:</strong> {item.use}</p>
          </div>
        ))}
      </div>

      <button onClick={onBack}>Back to Home</button>
    </div>
  );
}

export default Materials;
