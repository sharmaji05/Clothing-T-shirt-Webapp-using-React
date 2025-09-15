// // import React, { useContext } from 'react'
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
// import { items } from '../context/Data';

// const TrendingSlider = () => {


//   // const data = useContext(items)
//   const settings = {
//     dots: true,
//     infinite: true,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed:4000,
//     autoplaySpeed: 1500,
//     cssEase: "linear",
//     arrows: false
//   };
//   return (
//     <>
//       <div className="slider-container my-5">
//         <Slider {...settings}>
//         {items.map((product)=><div className='slide' key={product.id}>
//           <img src={product.imgSrc} alt=""
//           className="slide-image"
//           style={{width:'180px',height:'180px',border:'1px solid blue'}} />
//         </div>)}
//         </Slider>
//       </div>
//     </>
//   )
// }

// export default TrendingSlider

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { items } from '../context/Data';

const TrendingSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 100,
    cssEase: "linear",
    arrows: false
  };

  return (
    <div className="slider-container my-5">
      <Slider {...settings}>
        {items.map((product) => (
          <div className="slide" key={product.id}>
            <img
              src={product.imgSrc}
              alt=""
              className="slide-image"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TrendingSlider;