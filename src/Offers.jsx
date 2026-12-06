
import React from "react";
import "./Offers.css";

function Offers() {
    return (
        <section className="offers">

            <div className="offer-content">

                <h2>Special Offer!</h2>

                <h1>
                    Get 20% OFF
                </h1>

                <p>
                    Enjoy delicious food with amazing discounts.
                    Order your favourite meals today!
                </p>

                <div className="offer-code">
                    Use Code: <span>FOODIE20</span>
                </div>

                <button className="offer-btn">
                    Explore Now
                </button>

            </div>

            <div className="offer-image">
                <img
                    src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
                    alt="Delicious burger offer"
                />
            </div>

        </section>
    );
}

export default Offers;
