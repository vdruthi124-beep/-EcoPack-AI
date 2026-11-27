import { useEffect, useState } from "react";
const API_URL = "http://127.0.0.1:5000";

function Recommendation({ onBack}) {
  const [formData, setFormData] = useState({
    foodType: "",
    customFood:"",
    moisture: "",
    ph: "",
    temperature: "",
    duration: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [history, setHistory] = useState([]);
  useEffect(() => {
  fetch(`${API_URL}/material-info`)
    .then(response => response.json())
    .then(data => setMaterials(data.materials))
    .catch(error => console.error("Error loading materials:", error));
}, []);
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
  setSubmitted(false);
};
  
const handleSubmit = async (e) => {
  const selectedFood =
  formData.foodType === "Other"
    ? formData.customFood.trim()
    : formData.foodType;

if (!selectedFood) {
  alert("Please enter a food name.");
  return;
}
    if (
  !formData.foodType ||
  !formData.moisture ||
  formData.ph === "" ||
  formData.temperature === "" ||
  formData.duration === ""
) {
  alert("Please fill in all food details.");
  return;
}

if (
  Number(formData.ph) < 0 ||
  Number(formData.ph) > 14 ||
  Number(formData.temperature) < 0 ||
  Number(formData.duration) <= 0
) {
  alert("Please enter valid pH, temperature and duration values.");
  return;
}
  e.preventDefault();

  try {
    const response = await fetch(`${API_URL}/recommend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
  ...formData,
  foodType: selectedFood
})
    });

    const result = await response.json();
    setResult(result);
    setHistory((previous) => [
  ...previous,
  {
    food: result.food,
    material: result.recommended_material
  }
]);

    if (!response.ok) {
      throw new Error(result.message || "Request failed");
    }

    alert(result.message);
    setSubmitted(true);

  } catch (error) {
    console.error(error);
    alert("Cannot connect to Python backend. Check Flask server.");
  }
};


  return (
    <div className="recommendation-page">
      <h1>Smart Packaging Recommendation</h1>
      <button type="button" onClick={onBack}>
  Back to Home
</button>
      <p>Enter your food details to find suitable packaging.</p>

      <form onSubmit={handleSubmit}>
        <label>Food Type</label>
        <select
  name="foodType"
  value={formData.foodType}
  onChange={handleChange}
  required
>
  <option value="">Select food</option>
  <option value="Tomato">Tomato</option>
  <option value="Apple">Apple</option>
  <option value="Banana">Banana</option>
  <option value="Strawberry">Strawberry</option>
  <option value="Mango">Mango</option>
  <option value="Orange">Orange</option>
  <option value="Grapes">Grapes</option>
  <option value="Watermelon">Watermelon</option>
  <option value="Pineapple">Pineapple</option>
  <option value="Potato">Potato</option>
  <option value="Onion">Onion</option>
  <option value="Carrot">Carrot</option>
  <option value="Cucumber">Cucumber</option>
  <option value="Leafy Vegetables">Leafy Vegetables</option>
  <option value="Other">Other - Add your own</option>
</select>

{formData.foodType === "Other" && (
  <input
    type="text"
    name="customFood"
    value={formData.customFood || ""}
    onChange={handleChange}
    placeholder="Enter your food name"
    required
  />
)}
        <br /><br />

        <label>Moisture Level</label>
        <select name="moisture" value={formData.moisture} onChange={handleChange} required>
          <option value="">Select moisture level</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <br /><br />

        <label>pH Value</label>
        <input type="number" step="0.1" name="ph" value={formData.ph} onChange={handleChange} required />

        <br /><br />

        <label>Storage Temperature (°C)</label>
        <input type="number" name="temperature" value={formData.temperature} onChange={handleChange} required />

        <br /><br />

        <label>Transport Duration (Days)</label>
        <input type="number" min="1" name="duration" value={formData.duration} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Get Recommendation</button>
      </form>
      
      <h2>Available Bio-Composite Materials</h2>
      <div className="success-message">
  <h2>Material Comparison</h2>

  <p><strong>Chitosan:</strong> Biodegradable and antimicrobial properties.</p>

  <p><strong>Alginate:</strong> Biodegradable and forms protective films.</p>

  <p><strong>Bagasse:</strong> Made from sugarcane waste.</p>

  <p><strong>Nanocellulose:</strong> Renewable material that can improve packaging strength.</p>
</div>

{materials.map((material, index) => (
  <div key={index} className="success-message">
    <h3>{material.name}</h3>
    <p>Benefits: {material.benefits}</p>
    <p>Uses: {material.uses}</p>
  </div>
))}

      {submitted && (
        <div className="success-message">
          <h3>Details Submitted Successfully!</h3>
          {result && (
  <div className="success-message">
    <h2>AI Recommendation Result</h2>
    <h3>Recommended Material: {result.recommended_material}</h3>
    <div className="sustainability-score">
  <h3>Sustainability Score</h3>
  <h2>{result.sustainability_score}/100</h2>
  <p>Prototype score generated by the recommendation system</p>
</div>

    <p>Food Type: {result.food}</p>
    <p>Moisture: {result.moisture}</p>
    <p>pH Level: {result.ph}</p>
    <p>Temperature: {result.temperature} °C</p>
    <p>Storage Duration: {result.duration} days</p>
    <p>Reason: {result.reason}</p>
    <div className="material-benefits">
  <h3>Material Benefits</h3>

  {result.recommended_material === "Chitosan" && (
    <p>Biodegradable material with antimicrobial properties.</p>
  )}

  {result.recommended_material === "Alginate" && (
    <p>Biodegradable material that can form protective films.</p>
  )}

  {result.recommended_material === "Bagasse" && (
    <p>Plant-based material made from sugarcane waste.</p>
  )}

  {result.recommended_material === "Nanocellulose" && (
    <p>Renewable material that can improve packaging strength.</p>
  )}
</div>
  </div>
)}
          
        </div>
      )}
      <div className="success-message">
  <h2>Recommendation History</h2>

  {history.length === 0 ? (
    <p>No recommendations yet.</p>
  ) : (
    history.map((item, index) => (
      <p key={index}>
        {index + 1}. {item.food} – {item.material}
      </p>
    ))
  )}
</div>
    </div>
  );
}

export default Recommendation;
