let playerName ="";
let gameStarted = false;
let gameNumber = 0;

let getPlayerName = () =>{
    let name = prompt("What is your name?");
    if (name) {
        playerName =
            name.trim().charAt(0).toUpperCase() +
            name.trim().slice(1).toLowerCase();

        alert(`Nice to meet you, ${playerName}!`);

        // disable name button
        document.getElementById("buttPlayerName").disabled = true;

        // show play button
        document.getElementById("buttPlayGame").style.display = "flex";
    } else {
        alert("You didn't enter a name.");
    }
};

function playerChoice(playerOne) {
        document.getElementById("choices").style.display = "none";

        gameNumber++;

        let computerChoice = Math.floor(Math.random() * 3 + 1);
        //let computer = ["rock", "paper", "scissors"][computerChoice]
        let computer = 
            computerChoice === 1 
            ? "rock"
            : computerChoice === 2 
            ? "paper"
            : "scissors";
            
        let winner =
            playerOne === computer
                ? "Tie"
                : (playerOne === "rock" && computer === "scissors") ||
                  (playerOne === "paper" && computer === "rock") ||
                  (playerOne === "scissors" && computer === "paper")
                ? playerName
                : "Computer";



    let result = 
        playerOne === computer
            ? "Tie game!"
            : playerOne === "rock" && computer === "paper"
            ? `${playerName}: ${playerOne}\ncomputer: ${computer}\nComputer wins!`
            : playerOne === "scissors" && computer === "rock"
            ? `${playerName}: ${playerOne}\ncomputer: ${computer}\nComputer wins!`
            : playerOne === "paper" && computer === "scissors"
            ? `${playerName}: ${playerOne}\ncomputer: ${computer}\nComputer wins!`
            : `${playerName}: ${playerOne}\ncomputer: ${computer}\n${playerName} wins!`
        alert(result);

        // add row to history table
        addHistoryRow(gameNumber, playerName, playerOne, computer, winner);

        let playAgain = confirm("Play again?");
        playAgain ? playGame() :alert("OK, thanks for playing see you again soon.");
        };

let playGame = () => {

    if (playerName === "") {
        alert("Please enter your name first.");
        return;
    }
    // disable Play Game button after first click
    document.getElementById("buttPlayGame").disabled = true;

    // ask only the first game
    if(!gameStarted){
        let play = confirm("Shall we play rock, paper, scissors?");
        if(!play){
            alert("OK, maybe next time");
            return;
        }
        gameStarted = true;
    }
    // Show choices
    document.getElementById("choices").style.display = "flex";

    // play
    //let playerChoice = prompt("Please enter, rock, paper or scissors.");
   
    };

    function addHistoryRow(gameNumber, player, playerChoice, computerChoice, winner){
        const tbody = document.getElementById("historyBody");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${gameNumber}</td>
            <td>${player}</td>
            <td>${playerChoice}</td>
            <td>${computerChoice}</td>
            <td>${winner}</td>
            `;

            tbody.appendChild(row);
    };