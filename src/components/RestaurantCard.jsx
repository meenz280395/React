
const RestaurantCard = (props) => {
  const { restaurantData } = props;

  const { restaurantName, cuisines, rating, deliveryTime, costForTwo, image } = restaurantData;
  return (
    <div className="restaurant-card">
      <img
        className="restaurant-logo"
        alt="restaurant-logo"
        src={image}
      />
      <h3>{restaurantName}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{rating} Stars</h4>
      <h4>{deliveryTime}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

export default RestaurantCard;