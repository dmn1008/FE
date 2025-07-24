import React from 'react';
import Slider from 'react-slick';
import { Image } from 'antd';

const SliderComponent = ({ arrImages }) => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1800,
    };

    return (
        <Slider {...settings}>
            {arrImages.map((image, index) => (
                <div key={index}>
                    <Image src={image} alt="slider" preview={false} width="100%" height="274px" />
                </div>
            ))}
        </Slider>
    );
};

export default SliderComponent;
