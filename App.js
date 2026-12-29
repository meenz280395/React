import React from "react";
import ReactDOM from "react-dom/client";

/**
 * Header
 * - Logo
 * - Nav Items
 * - Cart
 *
 * Body
 * - Search bar
 * - Restaurant Container
 *   - Restaurant Card
 *    - Image
 *    - Name
 *    - Cusines
 *    - Rating
 *    - Delivery Time
 *
 * Footer
 * - Copyright
 * - Links
 * - Address
 * - Contact
 */

const styleCard = {
  backgroundColor: "#f0f0f0",
};

const restaurantList = [
  {
    restaurantName: "Udupi Kitchen",
    cuisines: "South Indian, North Indian",
    rating: "4.2",
    deliveryTime: "30 mins",
    costForTwo: "₹400 for two",
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/937321279e9eb879b304ffe1ec3f60b1"
  },
  {
    restaurantName: "Biryani Blues",
    cuisines: "Biryani, Tandoor",
    rating: "4.0",
    deliveryTime: "40 mins",
    costForTwo: "₹500 for two",
    image: "https://static.vecteezy.com/system/resources/previews/066/821/320/non_2x/indian-style-chicken-biryani-served-on-a-restaurant-plate-free-photo.jpg"
  },
  {
    restaurantName: "Pizza Hut",
    cuisines: "Italian, Fast Food",
    rating: "4.5",
    deliveryTime: "25 mins",
    costForTwo: "₹600 for two",
    image: "https://api.pizzahut.io/v1/content/en-in/in-1/images/pizza/veggie-supreme.4bbddf98eccea9929192db1494ba3678.1.jpg"
  }
]


const RestaurantCard = (props) => {
  const { restaurantData } = props;
  return (
    <div className="restaurant-card" style={styleCard}>
      <img
        className="restaurant-logo"
        alt="restaurant-logo"
        src={restaurantData.image}
      />
      <h3>{restaurantData.restaurantName}</h3>
      <h4>{restaurantData.cuisines}</h4>
      <h4>{restaurantData.rating} Stars</h4>
      <h4>{restaurantData.deliveryTime}</h4>
      <h4>{restaurantData.costForTwo}</h4>
    </div>
  );
};

const Header = () => {
  return (
    <div className="header">
      {/* Logo */}
      <div className="logo-container">
        <img
          className="logo"
          src="https://t3.ftcdn.net/jpg/08/29/90/88/360_F_829908823_kYsRKdQcIaYEAhHRAZTIXuSKvuVPif8w.jpg"
          alt="logo"
        />
      </div>
      {/* Nav Items */}
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body">
      {/* Search bar */}
      <div className="search">Search...</div>
      {/* Restaurant Container */}
      <div className="restaurant-container">
        {/* Restaurant Card  */}
        <RestaurantCard
          restaurantData = {restaurantList[0]}
        />
        <RestaurantCard
          restaurantData = {restaurantList[1]}
        />
        <RestaurantCard
          restaurantData = {restaurantList[2]}
        />
      </div>
    </div>
  );
};


const AppLayout = () => {
  return (
    <div className="app">
      {/* Header */}
      <Header />
      {/* Body */}
      <Body />
    </div>
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
