import { ALT_IMAGE_URL, CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  return (
    <div className="res-card">
      <img
        src={
          resData.cloudinaryImageId &&
          !resData.cloudinaryImageId.includes("carousel")
            ? `${CDN_URL}/${resData.cloudinaryImageId}`
            : ALT_IMAGE_URL
        }
        alt="res-logo"
        className="res-logo"
      />
      <h2>{resData.name}</h2>
      <h4>{resData.cuisines.join(", ")}</h4>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h5 style={{ margin: "0px" }}>Rating: {resData.avgRating} stars</h5>
        <h5 style={{ margin: "0px" }}>{resData.sla.deliveryTime} minutes</h5>
      </div>
    </div>
  );
};

export default RestaurantCard;
