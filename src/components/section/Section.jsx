import React, { useEffect, useState } from "react";
import "./Section.css";

function Card({ image, title, price, items }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card__img" />

      <h3 className="card__title">{title}</h3>

      <div className="card__bottom">
        <p>${price}</p>
        <span>{items} items</span>
      </div>
    </div>
  );
}

function Section() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

useEffect(() => {
  fetch("https://dummyjson.com/recipes")
    .then((res) => res.json())
    .then((data) => {
      const foods = data.recipes.map((item) => {
        return {
          id: item.id,
          title: item.name,
          image: item.image,
          price: Math.floor(Math.random() * 20),
          items: Math.floor(Math.random() * 40),
        };
      });

      setFoods(foods);
    });
}, []);

  const filteredFoods = foods.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section">
      <div className="section__top">
        <input type="text" placeholder="Search burger..." value={search} onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="section__wrapper">
        {filteredFoods.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            items={item.items}
          />
        ))}
      </div>
    </section>
  );
}

export default Section;