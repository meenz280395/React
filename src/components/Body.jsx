import RestaurantCard from "./RestaurantCard";
import {useState} from "react";
import { RESTAURANT_LIST } from "../utils/mockData";

const Body = () => {

    //Local State Variable - Super powerful variables 
    const [listOfRestaurants, setListOfRestaurants] = useState(RESTAURANT_LIST);



  return (
    <div className="body">
      {/* Filter Button */}
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            // filter logic to show top rated restaurants
            const filteredListOfRestaurants = listOfRestaurants.filter(
              (restaurant) => restaurant.rating > 4,
            );
            setListOfRestaurants(filteredListOfRestaurants);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      {/* Restaurant Container */}
      <div className="restaurant-container">
        {/* Restaurant Card  */}
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.restaurantName}
            restaurantData={restaurant}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
