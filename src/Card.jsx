import React, {useState} from 'react';

function Card({name, image}) {

    const [{ angle, xPos, yPos}] = useState({
        angel: Math.random() * 90 - 45,
        xPos: Math.random() * 30 - 15,
        yPos: Math.random() * 30 -15
    });
    const transform = `translate(${xPos}px, ${yPos}px) rotate(${angle}deg)`;

    return (
        <img 
            className='Card'
            alt={name}
            src={image}
            style={{ transform }}
        />
    );
}

export default Card;