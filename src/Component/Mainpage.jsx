import { useState } from "react";
import Mealcard from "./Mealcard";

function Mainpage() {
  const [data, setData] = useState();
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const handleInput = (e) => {
    setSearch(e.target.value);
  };
  const myfun = async () => {
    if (search == "") {
      setMsg("Please Enter Somthing !");
    } else {
      const get = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`,
      );
      const jsonData = await get.json();

      //   console.log(jsonData.meals);
      setData(jsonData.meals);
      setMsg("");
    }

    console.log(data);
  };

  return (
    <>
      <h1 style={{ textAlign: "center", color: "red" }}>Food Recipe App</h1>
      <div>
        <div className="container">
          <div className="searchBar">
            <input
              type="text"
              onChange={handleInput}
              name=""
              id=""
              placeholder="Search Dishe"
            />
            <button onClick={myfun}>Search</button>
          </div>
          <h4 style={{ textAlign: "center", color: "orange" }}>{msg}</h4>
          <div>
            <Mealcard details={data} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Mainpage;
