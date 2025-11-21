let boxes = document.querySelectorAll(".box");
let resetgame = document.querySelector("#reset");
let newGamebtn = document.querySelector("#newbtn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
//playerx, palyer y


const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],

];

const reset = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");


};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if (turnO) {
            box.innerText = "O";
            turnO = false;


        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

const disableBoxes = () => {

    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {

    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `congratulation, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();

};
const checkWinner = () => {
    for (let pattern of winPattern) {


        let posit1Val = boxes[pattern[0]].innerText;
        let posit2Val = boxes[pattern[1]].innerText;
        let posit3Val = boxes[pattern[2]].innerText;
        if (posit1Val != "" && posit2Val != "" && posit3Val != "") {
            if (posit1Val === posit2Val && posit2Val === posit3Val) {
                console.log("Winner", posit1Val);
                showWinner(posit1Val);

            }
        }
    }
};


resetgame.addEventListener("click", reset);

newGamebtn.addEventListener("click", newbtn);

