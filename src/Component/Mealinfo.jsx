import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Mealinfo = () => {
  const { mealid } = useParams();
  const [info, setInfo] = useState(null);

  const getInfo = async () => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`,
    );
    const data = await res.json();
    setInfo(data.meals[0]);
  };

  useEffect(() => {
    getInfo();
  }, [mealid]);

  if (!info) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="mealInfo">
      <img src={info.strMealThumb} alt={info.strMeal} />
      <div className="info">
        <h1>Recipe Details</h1>
        <button>{info.strMeal}</button>
        <h3>Instructions</h3>
        <p>{info.strInstructions}</p>
      </div>
    </div>
  );
};

export default Mealinfo;
