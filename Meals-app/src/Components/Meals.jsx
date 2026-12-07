import { useState, useEffect } from 'react';

function Meals() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood')
      .then((res) => res.json())
      .then((data) => {
        setItems(data.meals || []);
      })
      .catch((err) => {
        console.error('Failed to fetch meals:', err);
      });
  }, []);

  return (
    <div className="items-container">
      {items.map(({ strMeal, strMealThumb, idMeal }) => (
        <section className="card" key={idMeal}>
          <img src={strMealThumb} alt={strMeal} />
          <div className="content">
            <p>{strMeal}</p>
            <span>#{idMeal}</span>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Meals;