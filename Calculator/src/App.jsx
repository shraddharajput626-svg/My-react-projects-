import { useState } from 'react'
import Header from './components/Header.jsx'
import UserInput from './components/UserInput.jsx'
import Results from './components/Results.jsx'


function App() {

   const [userInput, setUserInput] = useState({
        initialInvestment: 15000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    });

    const isInputValid = userInput.duration >= 1;
       
    function handleChange(newValue, inputIdentifier) {
        setUserInput(preUserInput =>{
            return {...preUserInput, [inputIdentifier]: +newValue}
        });

    }
  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {/* {!isInputValid && <p className="center">Please enter a valid duration (1 year or more)</p>}
      {isInputValid && <Results userInput={userInput} />} */}
       <Results userInput={userInput} />
    
    </>
  )
  
}

export default App
