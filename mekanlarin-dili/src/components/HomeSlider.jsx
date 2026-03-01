import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';

const HomeSlider = () => {
    const imgStyle = {
        height: '600px', 
        objectFit: 'cover',
        width: '100%',
        borderRadius: '4px'
    };

    return (
        <Carousel 
            showThumbs={false} 
            autoPlay 
            infiniteLoop 
            showStatus={false}
            showIndicators={true}
            interval={3500}
            stopOnHover={true}
        >
            <div>
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200" style={imgStyle} alt="Modern" />
            </div>
         
            <div>
                <img src="https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=1200" style={imgStyle} alt="Endüstriyel" />
            </div>
          
            <div>
                <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=1200" style={imgStyle} alt="İskandinav" />
            </div>
        </Carousel>
    );
};

export default HomeSlider;