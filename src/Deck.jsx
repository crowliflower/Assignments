
import React, { useState, useEffect } from "react";
import Card from "./Card";
import axios from "axios";

const BASE_URL = "https://deckofcardsapi.com/api/deck";

function Deck() {
const [deck, setdeck] = useState(null);
const [drawn, setDrawn] = useState([]);
const [isShuffling, setIsShuffling] = useState(false);



useEffect(function loadDeck() {
    async function fetchData() {
        const data = await axios.get(`${BASE_URL}/new/shuffle/`)
        setdeck(data.data);
    }
    fetchData();
}, []);

async function draw() {
    try {
        const drawRes = await axios.get(`${BASE_URL}/${deck.deck_id}/draw/`);

        if (drawRes.data.remaining === 0) throw new Error("Current deck is empty.");

        const card = drawRes.data.cards[0];

        setDrawn(data => [
            ...data, 
            {
                id: card.code,
                name: card.suit + '' + card.value,
                image: card.image
            }
        ]);
    }catch (e) {
        alert(e);
    }
}

// I just love this function. This is so fun and nice looking and readable
async function shuffleDeck() {
    setIsShuffling(true);
    try {
        await axios.get(`${BASE_URL}/${deck.deck_id}/shuffle`);
        setDrawn([])
    } catch(e) {
        alert(e);
    } finally {
        setIsShuffling(false);
    }
}

    return (
        <div className="Deck">
            <button onClick={draw}>Draw</button>
            <button onClick={shuffleDeck}>Shuffle and Restart</button>
            <div className="CardPile">
                {drawn.map(card => (
                    <Card key={card.id} name = {card.name} image={card.image} />
                ))}
            </div>
        </div>
    );
}

export default Deck;