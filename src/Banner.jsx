
import React from "react";
import "./Banner.css";

function Banner() {
    return (
        <section className="banner">

            <div className="banner-content">
                <h1>
                    Delicious Food,
                    <span> Delivered Fresh!</span>
                </h1>

                <p>
                    Discover the best food from your
                    favourite restaurants and enjoy
                    delicious meals at your doorstep.
                </p>

                <button className="order-btn">
                    Explore Menu
                </button>
            </div>

            <div className="banner-image">
                <img
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700"
                    alt="Delicious pizza"
                />
            </div>

        </section>
    );
}

export default Banner;
