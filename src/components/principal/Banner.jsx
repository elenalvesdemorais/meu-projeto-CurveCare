import React from 'react';
import'./Banner.css'
import imgBanner from '../../assets/imgBanner.jpg'

function Banner () {
    return (
        <div
        className="logo-banner">
                <img src= {imgBanner}
                alt="Logo CurveCare"
                style={{width:'100%', maxWidth: '550px', heigth:'auto', display:'block', margin: '0 auto'}}
                />
        </div>
    );
}

export default Banner;