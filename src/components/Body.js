import { useState } from "react";
import listData from "../utils/listData";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
  const [resListState, setResListState] = useState(listData);

  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = resListState.filter(
              (res) => res.info.avgRating >= 4.5,
            );
            setResListState(filteredList);
          }}
        >
          Filter
        </button>
      </div>
      <div className="res-container">
        {resListState.map((restaurant) => {
          return (
            <RestaurantCard
              key={restaurant.info.id}
              resData={restaurant.info}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Body;
