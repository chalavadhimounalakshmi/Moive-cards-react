//moive cards

import React from 'react';
import "./PropsEX.css";

export default function PropsEx(props) {

  return (
    <div className="movie-card">

      <img
        src={props.url}
        alt={props.name}
      />

      <h1 className="movie-number">
        {props.number}
      </h1>

    </div>
  );
}





