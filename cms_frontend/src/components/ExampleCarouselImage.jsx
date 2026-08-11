import React from "react";

const ExampleCarouselImage = (props) => {
  return (
    <div className="carousel-img-wrapper">
      <img src={props.text} alt="slide" className="carousel-full-img" />
    </div>
  );
};

export default ExampleCarouselImage;