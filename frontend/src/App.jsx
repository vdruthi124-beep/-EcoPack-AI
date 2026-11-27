
import { useState } from "react";
import Recommendation from "./Recommendation";
import Materials from "./Materials";

import React from "react";
import {
  Leaf,
  BrainCircuit,
  Recycle,
  ShieldCheck,
  ArrowRight,
  Sprout,
  Package,
  Activity
} from "lucide-react";

import "./App.css";
import Dashboard from "./Dashboard";

function App() {
  const [showMaterials, setShowMaterials] = useState(false);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  if (showRecommendation) {
  return (
  <Recommendation
    onBack={() => setShowRecommendation(false)}
  />
);
}
if (showDashboard) {
  return (
    <Dashboard
      onBack={() => setShowDashboard(false)}
    />
  );
}
if (showMaterials) {
  return (
    <Materials onBack={() => setShowMaterials(false)} />
  );
}
  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <Leaf size={30} />
          <span>EcoPack AI</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    setShowMaterials(true);
  }}
>
  Materials
</a>
        </div>

        <button className="nav-button" onClick={() => setShowDashboard(true)}>
  Dashboard
</button>
        <button className="primary-button" onClick={() => setShowRecommendation(true)}>
  Get Started
</button>

      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="tag">
            <Leaf size={16} />
            Sustainable Technology
          </span>

          <h1>
            Smarter Packaging.
            <br />
            <span>Greener Future.</span>
          </h1>

          <p>
            Discover intelligent and eco-friendly food
            packaging solutions using Artificial Intelligence.
            Reduce plastic waste and make better packaging
            decisions for a sustainable future.
          </p>

          <div className="hero-buttons">
            <a href="#recommendation" className="primary-btn">
              Explore Recommendations
              <ArrowRight size={18} />
            </a>

            <a href="#about" className="secondary-btn">
              Learn More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>AI</h3>
              <p>Smart Matching</p>
            </div>

            <div>
              <h3>Bio</h3>
              <p>Eco Materials</p>
            </div>

            <div>
              <h3>Green</h3>
              <p>Sustainable Future</p>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh fruits and vegetables"
          />

          <div className="image-card">
            <Leaf size={22} />
            <div>
              <strong>Eco Friendly</strong>
              <p>Packaging Solutions</p>
            </div>
          </div>
        </div>

      </section>

      {/* About Section */}
      <section className="about section" id="about">

        <div className="section-heading">
          <span>ABOUT OUR PROJECT</span>
          <h2>What is EcoPack AI?</h2>
          <p>
            An intelligent material recommendation system
            that connects Artificial Intelligence with
            sustainable food packaging.
          </p>
        </div>

        <div className="about-content">

          <div className="about-card">
            <BrainCircuit size={35} />
            <h3>Artificial Intelligence</h3>
            <p>
              Analyses food and transportation details to
              recommend suitable packaging materials.
            </p>
          </div>

          <div className="about-card">
            <Recycle size={35} />
            <h3>Eco-Friendly Materials</h3>
            <p>
              Encourages alternatives to conventional plastic
              using biodegradable and bio-composite materials.
            </p>
          </div>

          <div className="about-card">
            <ShieldCheck size={35} />
            <h3>Food Protection</h3>
            <p>
              Considers material properties that help protect
              food and support freshness.
            </p>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features section" id="features">

        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Intelligent Packaging Solutions</h2>
          <p>
            Explore the important features of our proposed system.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <BrainCircuit size={32} />
            <h3>AI Material Matching</h3>
            <p>
              Recommends suitable packaging materials based
              on food characteristics.
            </p>
          </div>

          <div className="feature-card">
            <Activity size={32} />
            <h3>Freshness Monitoring</h3>
            <p>
              Provides information about intelligent packaging
              and freshness indicators.
            </p>
          </div>

          <div className="feature-card">
            <Package size={32} />
            <h3>Material Database</h3>
            <p>
              Stores information about different bio-composite
              and biodegradable materials.
            </p>
          </div>

          <div className="feature-card">
            <Sprout size={32} />
            <h3>Sustainability Analysis</h3>
            <p>
              Compares packaging options based on their
              environmental properties.
            </p>
          </div>

        </div>
      </section>

      {/* Materials Section */}
      <section className="materials section" id="materials">

        <div className="section-heading">
          <span>OUR MATERIALS</span>
          <h2>Explore Sustainable Materials</h2>
          <p>
            Examples of materials included in our
            packaging database.
          </p>
        </div>

        <div className="material-grid">

          <div className="material-card">
            <img
              src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=500"
              alt="Sugarcane"
            />
            <h3>Bagasse</h3>
            <p>Packaging made from sugarcane waste fibres.</p>
          </div>

          <div className="material-card">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
              alt="Plant materials"
            />
            <h3>Chitosan</h3>
            <p>A natural material used in protective packaging films.</p>
          </div>

          <div className="material-card">
            <img
              src="https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
              alt="Natural food ingredients"
            />
            <h3>Alginate</h3>
            <p>A seaweed-derived material used for packaging films.</p>
          </div>

        </div>
      </section>

      {/* Recommendation Section */}
      <section className="recommendation" id="recommendation">
        <h2>Ready to Find Smarter Packaging?</h2>
        <p>
          Our AI recommendation system will help identify
          suitable eco-friendly packaging materials for food.
        </p>

        <button onClick={() => setShowRecommendation(true)}>
  Start Recommendation
  <ArrowRight size={18} />
</button>
      </section>

      {/* Footer */}
      
<footer className="footer">
  <h2>EcoPack AI</h2>
  <p>Smart Technology for Sustainable Food Packaging</p>
  <p>AI-Based Next-Gen Smart & Bio-Composite Food Packaging</p>
  <p>© 2026 EcoPack AI. All Rights Reserved.</p>
</footer>
    </div>
  );
}

export default App;
