const choices = document.querySelectorAll(".image div")
const wonspan = document.querySelector(".won span")
const lostspan = document.querySelector(".lost span")
const drawspan = document.querySelector(".draw span")
const box = document.querySelector(".box")
const players = document.querySelector(".players")
const player = document.querySelector(".player img")
const computer = document.querySelector(".computer img")
const msg = document.querySelector(".msg")
const popup = document.querySelector(".popup")
const popupMsg = document.querySelector(".popup-msg")
const closeBtn = document.querySelector(".close-btn")

let wonCount = 0
let lostCount = 0
let drawCount = 0

choices.forEach(function (choice) {

    choice.addEventListener("click", function () {
        const playerChoice = choice.className

        box.style.display = "none";
        players.style.display = "block";

        const options = ["rock", "paper", "scissor"]
        const random = Math.floor(Math.random() * 3)
        const computerChoice = options[random]

        player.src = "./images/" + playerChoice + ".png";
        computer.src = "./images/" + computerChoice + ".png";

        console.log("Player Selected", playerChoice);
        console.log("Computer Selected", computerChoice)

        // players.style.display = "block"

        if (playerChoice === computerChoice) {
            drawCount++
            drawspan.textContent = drawCount
            msg.textContent = "It's Draw 🤝"
            console.log("Result: Draw");
        }
        else if (
            (playerChoice === "rock" && computerChoice === "scissor") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissor" && computerChoice === "paper")
        ) {
            wonCount++
            wonspan.textContent = wonCount
            msg.textContent = "Congrates You Won! 🏆"
            console.log("Result: You Win");
        }
        else {
            lostCount++
            lostspan.textContent = lostCount
            msg.textContent = "Oops! You Lose 😞"
            console.log("Result: You Lose");
        }

        if (wonCount === 5) {
            popup.style.display = "flex"
            popupMsg.textContent = "🏆 Game Over! You Won the Match"
            confetti({
            particleCount: 300,
            spread: 200,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
        });
        }
        else if (lostCount === 5) {
            popup.style.display = "flex"
            popupMsg.textContent = "😞 Game Over! You Lost the Match"
            confetti({
            particleCount: 300,
            spread: 200,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
        });
        }
        else if (drawCount === 5) {
            popup.style.display = "flex"
            popupMsg.textContent = "🤝 Game Over! Match Draw"
            confetti({
            particleCount: 300,
            spread: 200,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
        });
        }

        setTimeout(() => {
            box.style.display = "block"
            players.style.display = "none"
        }, 2000)

    })
});
closeBtn.addEventListener("click", function () {
    popup.style.display = "none"
})