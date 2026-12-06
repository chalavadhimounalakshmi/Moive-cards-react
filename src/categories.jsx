
import React from "react";
import "./Categories.css";

function Categories() {

    const categories = [
        {
            id: 1,
            name: "Pizza",
            icon: "🍕"
        },
        {
            id: 2,
            name: "Burgers",
            icon: "🍔"
        },
        {
            id: 3,
            name: "Biryani",
            icon: "🍛"
        },
        {
            id: 4,
            name: "Desserts",
            icon: "🍰"
        }
    ];

    return (
        <section className="categories">

            <h2>Explore Categories</h2>
            <p>Choose your favourite food</p>

            <div className="category-container">

                {categories.map((category) => (
                    <div className="category-card" key={category.id}>

                        <div className="category-icon">
                            {category.icon}
                        </div>

                        <h3>{category.name}</h3>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Categories;
