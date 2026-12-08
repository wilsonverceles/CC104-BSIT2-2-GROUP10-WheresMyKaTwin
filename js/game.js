
const cardValues = [
    "★", "★",
    "♥", "♥",
    "♦", "♦",
    "♣", "♣",
    "●", "●",
    "▲", "▲"
];

let cards = [];
let selectedCards = [];
let matchedPairs = 0;
let attempts = 0;
let lockBoard = false;

const gameBoard = document.getElementById("game-board");
const attemptsDisplay = document.getElementById("attempts");
const matchedDisplay = document.getElementById("matched");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

function shuffleCards(array) {

    for (let i = array.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

    return array;
}

function createCards() {

    gameBoard.innerHTML = "";

    cards = shuffleCards([...cardValues]);

    cards.forEach((value, index) => {

        const card = document.createElement("button");

        card.classList.add("card");

        card.textContent = "?";

        card.dataset.value = value;
        card.dataset.index = index;

        card.setAttribute("aria-label", "Hidden card");

        card.addEventListener("click", function() {

            flipCard(card);

        });

        gameBoard.appendChild(card);

    });

}

function flipCard(card) {

    
    if (lockBoard) return;

    if (card.classList.contains("flipped")) return;

    if (card.classList.contains("matched")) return;

    if (selectedCards.length >= 2) return;

    card.textContent = card.dataset.value;

    card.classList.add("flipped");

    card.setAttribute("aria-label", "Revealed card");

    selectedCards.push(card);

    
    if (selectedCards.length === 2) {

        attempts++;

        attemptsDisplay.textContent = attempts;

        checkMatch();

    }

}

function checkMatch() {

    const firstCard = selectedCards[0];

    const secondCard = selectedCards[1];

    
    if (firstCard.dataset.value === secondCard.dataset.value) {

    
        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        matchedPairs++;

        matchedDisplay.textContent = matchedPairs + " / 6";

        message.textContent = "Great! You found a match!";

        selectedCards = [];

    
        if (matchedPairs === 6) {

            message.textContent =
                "🎉 Congratulations! You won the game!";

        }

    } else {

    
        lockBoard = true;

        message.textContent = "Not a match! Try again.";

        setTimeout(function() {

            firstCard.textContent = "?";

            secondCard.textContent = "?";

            firstCard.classList.remove("flipped");

            secondCard.classList.remove("flipped");

            firstCard.setAttribute("aria-label", "Hidden card");

            secondCard.setAttribute("aria-label", "Hidden card");

            selectedCards = [];

            lockBoard = false;

        }, 1000);

    }

}


function restartGame() {

    matchedPairs = 0;

    attempts = 0;

    selectedCards = [];

    lockBoard = false;

    attemptsDisplay.textContent = "0";

    matchedDisplay.textContent = "0 / 6";

    message.textContent = "Choose two cards to start!";

    createCards();

}


restartButton.addEventListener("click", restartGame);

createCards();