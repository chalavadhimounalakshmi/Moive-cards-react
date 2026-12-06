
import React from "react";
import "./Foodcard.css";

function FoodCard(props) {
    return (
        <div className="food-card">

            <img
                src={props.image}
                alt={props.name}
                className="food-image"
            />

            <div className="food-details">

                <h3>{props.name}</h3>

                <div className="food-info">
                    <span>{props.price}</span>
                    <span>{props.rating}</span>
                </div>

                <button className="order-button">
                    Order Now
                </button>

            </div>

        </div>
    );
}

export default FoodCard;

