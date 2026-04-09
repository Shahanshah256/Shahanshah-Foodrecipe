import React from "react";
import { Link, NavLink } from "react-router-dom";
function Mealcard({ details }) {
  console.log(details);
  return (
    <div className="meals">
      {!details
        ? ""
        : details.map((curItem) => {
            return (
              <div className="mealImg" lass>
                <img src={curItem.strMealThumb} alt="" />
                <p>{curItem.strMeal}</p>
                <NavLink to={`/${curItem.idMeal}`}>
                  <button>Show</button>
                </NavLink>
              </div>
            );
          })}
    </div>
  );
}

export default Mealcard;
