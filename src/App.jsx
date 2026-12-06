//moive cards
//Moive cards
// import React, { Component } from 'react';
// import PropsEx from "./MyComponent/PropsEX";
// import './App.css';

// export default class App extends Component {

//   constructor(props) {
//     super(props);
//     this.movieRef = React.createRef();
//   }

//   scrollRight = () => {
//     this.movieRef.current.scrollBy({
//       left: 450,
//       behavior: "smooth"
//     });
//   };

//   render() {
//     return (
//       <div className="trending-section">

//         <h2>Trending Now</h2>

//         <div className="movie-wrapper">

//           <div className="movie-container" ref={this.movieRef}>

//             <PropsEx
//               url="assets/ala.jpg"
//               name=""
//               rating={4.5}
//               number={1}
//             />

//             <PropsEx
//               url="assets/krack.jpg"
//               name=""
//               rating={4.7}
//               number={2}
//             />

//             <PropsEx
//               url="assets\shankar.jpg"
//               name=""
//               rating={4.8}
//               number={3}
//             />

//             <PropsEx
//               url="assets\pushpa.jpg"
//               name=""
//               rating={4.9}
//               number={4}
//             />

//             <PropsEx
//               url="assets\organge.webp"
//               name="sambala"
//               rating={4.6}
//               number={5}
//             />

//             <PropsEx
//               url="assets/irumudi.jpg"
//               name=""
//               rating={4.4}
//               number={6}
//             />

//             <PropsEx
//                url="assets\geetha.jpg"
//                name=""
//                rating={4.5}
//                number={7}
//                />
            
//              <PropsEx
//                url="assets\rrr.jpg"
//                name="Hii Nanna"
//                rating={4.6}
//                number={8}
//                />

//           </div>

//           <button
//             className="next-button"
//             onClick={this.scrollRight}
//           >
//             ❯
//           </button>

//         </div>

//       </div>
//     );
//   }
// }

















///foodie hub

import React from "react";

import Navbar from "./Navbar";
import Banner from "./Banner";
import Categories from "./categories";
import Foodcard from "./Foodcard";
import Offers from "./Offers";
import Footer from "./Footer";

import "./App.css";

function App() {

    const foods = [
        {
            id: 1,
            name: "Cheese Pizza",
            price: "₹249",
            rating: "4.8 ⭐",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
        },
        {
            id: 2,
            name: "Chicken Burger",
            price: "₹149",
            rating: "4.7 ⭐",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
        },
        {
            id: 3,
            name: "Chicken Biryani",
            price: "₹199",
            rating: "4.9 ⭐",
            image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600"
        },
        {
            id: 4,
            name: "Chocolate Dessert",
            price: "₹129",
            rating: "4.6 ⭐",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
        }
    ];

    return (
        <div className="app">

            <Navbar />

            <Banner />

            <Categories />

            <section className="popular-food">

                <h2>Popular Dishes</h2>
                <p>Explore our most loved dishes</p>

                <div className="food-container">

                    {foods.map((food) => (
                        <Foodcard
                            key={food.id}
                            image={food.image}
                            name={food.name}
                            price={food.price}
                            rating={food.rating}
                        />
                    ))}

                </div>

            </section>

            <Offers />

            <Footer />

        </div>
    );
}

export default App;
