const Gameboard = {
  gameboard: [],
};
console.log("TicTacToe");

// for (let i = 0; i < 3; i++) {
//   for (let j = 0; j < i; j++) {
//     console.log(i, j);
//   }
// }

let arrayofObjects = [
  [1, 1, 1],
  [4, 4, 4],
  [5, 5, 5],
];

let index = Math.ceil(Math.random() * arrayofObjects.length - 1);
let indexTwo = Math.ceil(Math.random() * arrayofObjects.length - 1);
console.log(arrayofObjects[index][indexTwo]);

for (let i = 0; i < arrayofObjects.length; i++) {
  let innerArray = arrayofObjects[i];
  console.log(checkInnerArray(innerArray));
  console.log(innerArray);

  for (let j = 0; j < arrayofObjects[i].length; j++) {
    console.log(`${arrayofObjects[i][j]}`);
  }
}

function checkInnerArray(innerArray) {
  let booleanCheck = innerArray.every((elem) => elem == elem);
  return booleanCheck;
}

/*[0,1,2], [3,4,5], [6,7,8], // rows
[0,3,6], [1,4,7], [2,5,8], // columns
[0,4,8], [2,4,6]           // diagonals */

/* pseudo-code START
Initialize board as ["", "", "", "", "", "", "", "", ""]
Set currentPlayer = "X"
Set gameActive = true

FUNCTION handleCellClick(cellIndex):
    IF board[cellIndex] is not empty OR gameActive is false:
        RETURN
    ENDIF

    board[cellIndex] = currentPlayer
    Update UI cell with currentPlayer

    IF checkWinner():
        Display "Player currentPlayer wins!"
        gameActive = false
        RETURN
    ENDIF

    IF board has no empty cells:
        Display "It's a draw!"
        gameActive = false
        RETURN
    ENDIF

    SWITCH currentPlayer:
        IF currentPlayer == "X" THEN currentPlayer = "O"
        ELSE currentPlayer = "X"
    END SWITCH
END FUNCTION

FUNCTION checkWinner():
    winningCombos = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ]
    FOR each combo in winningCombos:
        IF board[combo[0]] == currentPlayer AND
           board[combo[1]] == currentPlayer AND
           board[combo[2]] == currentPlayer:
            RETURN true
        ENDIF
    ENDFOR
    RETURN false
END FUNCTION

FUNCTION restartGame():
    Reset board to empty
    Set currentPlayer = "X"
    Set gameActive = true
    Clear UI cells
END FUNCTION

WAIT for user clicks on cells → call handleCellClick(index)
WAIT for restart button click → call restartGame()
END */

// const container = document.querySelector(".container");
// container.classList.add("containerClass");
// for (let i = 0; i < 9; i++) {
//   const div = document.createElement("div");
//   div.classList.add("divClass");
//   container.append(div);
// }
