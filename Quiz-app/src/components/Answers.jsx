import { useRef } from "react";

export default function Answers({ answers, onSelect, selectedAnswer, answerState }) {
    const ShuffledAnswers = useRef();
      if(!ShuffledAnswers.current){
        ShuffledAnswers.current = answers.sort(() => Math.random() - 0.5);
    }

    return (
          <ul id="answers">
      {ShuffledAnswers.current.map((answer, index) => {

        const isSelected = selectedAnswer === answer;
        let cssClass = '';

        if (answerState === 'answered' && isSelected) {
          cssClass = 'selected';
        } 

        if(answerState === 'correct' || (answerState === 'wrong' && isSelected)) {
            cssClass = answerState;
        }

        return (
          <li key={answer} className="answer">
            <button onClick={() => onSelect(answer)} className={cssClass} disabled={answerState !== ''}>{answer}</button>
          </li>
        );
      })}
    </ul>
    )
}