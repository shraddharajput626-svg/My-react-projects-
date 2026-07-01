



export default function GameBoard({ onSelectSquare , board: gameBoard}) {


    // const[gameBoard , setGameBoard] = useState(intialGameBoard);

    // function handleSelectsquaere(rowIndex, colIndex) {
    //     setGameBoard((preGameBoard) => { 
    //         const updatedGameBoard = [...preGameBoard.map(innerArray => [...innerArray])];
    //         updatedGameBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updatedGameBoard;
    //     });

    //     onSelectSquare();

    // }



  return (
    <ol id="game-board">
        {gameBoard.map((row, rowIndex) => (
            <li key={rowIndex} className="board-row">
                <ol>
                    {row.map((playerName, colIndex) => (<li key={colIndex}>
                        <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerName !== null}>{playerName}</button>
                    </li>
                    // <button key={cellIndex} className="board-cell">{cell}</button>
                ))}

                </ol>
         
            </li>
        ))}
    </ol>
  );
}
     

