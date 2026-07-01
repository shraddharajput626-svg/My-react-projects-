// import React from 'react'
import {useState} from 'react';
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx';
import GameOver from './components/GameOver.jsx';
import {WINNING_COMBINATION} from './components/winning-combination.jsx';



const PLAYER= {
  X: 'Player 1',
  O: 'Player 2'
}


const INITIAL_GAME_BOARD = [
    [null,null,null],
    [null,null,null],
    [null,null,null]
] 

function derivedBorad(gamesTurn) {

        let gameBoard = [...INITIAL_GAME_BOARD.map(innerArray => [...innerArray]) ]; // Create a deep copy of the initial game board

      

    for(const turnItem of gamesTurn){
        const {squar, player} = turnItem;
        const {row, col} = squar;
        gameBoard[row][col] = player;

    }
    return gameBoard;

}

function derivedWinner(gameBoard,players) {

  let winner;


  for(const winningCombination of WINNING_COMBINATION){
    const firstSquareSymbol = gameBoard[winningCombination[0].row][winningCombination[0].column];
    const secondSquareSymbol = gameBoard[winningCombination[1].row][winningCombination[1].column];
    const thirdSquareSymbol = gameBoard[winningCombination[2].row][winningCombination[2].column];

    if(firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol){ 

      winner = players[firstSquareSymbol]; // Get the name of the winning player based on the symbol
        // setWinningPlayer(firstSquareSymbol);
    
      }
  }
  return winner;

}




function derivedActivePlayer(gamesTurn) {

  let currentPlayer = 'X';
      if(gamesTurn.length > 0 && gamesTurn[0].player === 'X'){
        currentPlayer = 'O';
      }
      return currentPlayer;
  
  }

function App() {

  const [players, setPlayers] = useState(PLAYER);
  const [gamesTurn, setGamesTurn] = useState([]);


  const activePlayer = derivedActivePlayer(gamesTurn);
  const gameBoard = derivedBorad(gamesTurn);
  const winner = derivedWinner(gameBoard, players);
  const hasDraw = gamesTurn.length === 9 && !winner;
 

  function handleSelectSquare(rowIndex, colIndex) { 

    setGamesTurn(preTurn =>{

      const currentPlayer = derivedActivePlayer(preTurn);

      const updatedTurn = [{squar: {row: rowIndex, col: colIndex},player: currentPlayer}, ...preTurn];
      return updatedTurn;
    });

  }

  function handleRestart() {
    setGamesTurn([]);
  }

  function handlePlayerNameChange(playerSymbol, newName) {
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,[playerSymbol]: newName
      }

    })
  }
  

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={players.X} symbol="X" isActive={activePlayer === 'X'} onchangeName={handlePlayerNameChange}/>
          <Player initialName={players.O} symbol="O" isActive={activePlayer === 'O'} onchangeName={handlePlayerNameChange}/>
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart} />}
         <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
      </div>
      <Log turns={gamesTurn}/>
     
    </main>
 
  )
}

export default App
