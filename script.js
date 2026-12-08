// display human and computer choice
let human = document.querySelector(".human");
let computer = document.querySelector(".computer");
let DRAW = document.querySelector(".DRAW");
let WIN = document.querySelector(".WIN");
let LOSE = document.querySelector(".LOSE");
let result;
// play function for rock paper and scissors
function play(x){
    // humanChoice
    let humanChoice = x; 
    // computerChoice
    let gameItems = ["ROCK","PAPER",'SCISSORS'];
    let computerRandom = Math.floor(Math.random()*3);
    let computerChoice = gameItems[computerRandom];
    // condition for human and computer for display
    human.innerHTML ="Human Choice is "+humanChoice;
    computer.innerHTML ="Computer Choice is "+ computerChoice;
    //conditon for result display
    if(humanChoice == computerChoice){
        result = "DRAW";
    }else if((humanChoice=="ROCK" && computerChoice=="SCISSORS")||
            (humanChoice=="PAPER" && computerChoice=="ROCK")||
            (humanChoice=="SCISSORS" && computerChoice=="PAPER"))
        {
              result = "WIN" 
        }else{
                result = "LOSE"
     }
    //  display result
    // for draw
    if(result=="DRAW"){
        DRAW.classList.remove("hidden");
        WIN.classList.add("hidden");
        LOSE.classList.add("hidden");
    }
    // for win
    if(result=="WIN"){
        DRAW.classList.add("hidden");
        WIN.classList.remove("hidden");
        LOSE.classList.add("hidden");
    }
    // for lose
    if(result=="LOSE"){
        DRAW.classList.add("hidden");
        WIN.classList.add("hidden");
        LOSE.classList.remove("hidden");
    }


}
