import React, { useEffect, useState } from "react";


const MealExplorer = () => {
  const [meals, setMeals] = useState([]);
  const [category, setCategory] = useState("Chicken");
  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    const getMeals = async () => {
      const res = await fetch(
       ` https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      const data = await res.json();
      setMeals(data.meals || []);
    };
    getMeals();
  }, [category]);

  return (
    <section>
      {/* Header */}
      <header>
        <h2>
          <span role="img" aria-label="Fried egg">🍳</span> Meal Explorer
        </h2>
        <p>Discover delicious recipes from around the world</p>

        <select
          id="menu"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Chicken">Chicken</option>
          <option value="Beef">Beef</option>
          <option value="Dessert">Dessert</option>
          <option value="Lamb">Lamb</option>
          <option value="Pasta">Pasta</option>
          <option value="Pork">Pork</option>
          <option value="Miscellaneous">Miscellaneous</option>
          <option value="Side">Side</option>
          <option value="Starter">Starter</option>
          <option value="Vegan">Vegan</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Goat">Goat</option>
        </select>
      </header>

      {/* Cards */}
      <div className="cards">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className={`card ${selectedMeal?.idMeal === meal.idMeal ? "clicked" : "cardhover"}`}
            onClick={() =>
              selectedMeal?.idMeal === meal.idMeal
                ? setSelectedMeal(null)
                : setSelectedMeal(meal)
            }
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </div>
        ))}
      </div>

      {/* Overlay */}
      {selectedMeal && (
        <div
          id="over-layout"
          style={{ display: "block" }}
          onClick={() => setSelectedMeal(null)}
        ></div>
      )}
    </section>
  );
};

export default MealExplorer;