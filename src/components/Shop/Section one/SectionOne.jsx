import React from "react";
import './sectionone.css'
import img from '../../../assets/image 73.png'

const SectionOne = () => {
  return (
    <div className="section-one">
     <div className="star" style={{ top: '20px', left: '30px' }}></div>
    <div className="star" style={{ bottom: '150px', right: '240px' }}></div> {/* ذهبية */}
    <div className="star gold-star" style={{ bottom: '20px', right: '30px' }}></div> 
     <div className="star  gold-star" style={{ top: '18%', left: '20%' }}></div>
    <div className="info">
<h3>New Season, New Style</h3>
<p>Discover the latest arrivals in women’s fashion</p>
<div className="line"></div>
<h1>UP TO 40% OFF SUMMER  COLLECTION</h1>
<div className="line"></div>
<button className="sale-button">
      Shop The Sale
    </button>    </div>
    <div className="image">
        <img src={img} alt="" />
    </div>
    </div>
  )
};

export default SectionOne;
