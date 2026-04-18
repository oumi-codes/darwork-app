import React from "react";
import "./Espace.css";

const espaces = [
  {
    id: 1,
    title: "Espace Bureau Moderne",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    desc: "Bureau moderne avec éclairage doux et ambiance calme.",
    price: "150 DH"
  },
  {
    id: 2,
    title: "Open Space",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    desc: "Espace partagé avec design élégant et moderne.",
    price: "100 DH"
  },
  {
    id: 3,
    title: "Salle Réunion",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    desc: "Salle de réunion professionnelle avec écran.",
    price: "250 DH"
  },
  {
    id: 4,
    title: "Bureau Privé",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
    desc: "Espace privé avec ambiance premium.",
    price: "300 DH"

  },
  {
    id: 5,
    title: "Zone Étude",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    desc: "Zone calme pour concentration maximale.",
    price: "80 DH"
  },
  {
    id: 6,
    title: "Coworking Premium",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    desc: "Espace luxe avec design navy moderne." ,
    price: "200 DH"
  }
];

const Espace = () => {
  return (
    <div className="espace-page">
      <h1>Nos Espaces</h1>

      <div className="espace-container">
        {espaces.map((item) => (
          <div className="espace-card" key={item.id}>
            <img src={item.img} alt={item.title} />

            <div className="card-content">
              <h3>{item.title}</h3>
              
              <p>{item.desc}</p>

<span className="price">{item.price}</span>


              <button onClick={() => window.location.href = "/reserve"}>Réserver</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Espace;