import QuizCompleteImg from "../assets/quiz-complete.png";
import Question from "../questions.js";

export default function Summary({ userAnswers }) {
const skippedAnswers = userAnswers.filter(answer => answer === null); // Count the number of skipped answers
const correctAnswers = userAnswers.filter((answer, index) => answer !== null && answer === Question[index].answers[0]);

const skippedAnswerShare = Math.round((skippedAnswers.length / userAnswers.length) * 100);
const correctAnswerShare = Math.round((correctAnswers.length / userAnswers.length) * 100);
const wrongAnswerShare = 100 - skippedAnswerShare - correctAnswerShare;




     return (
            <div id="summary">
                <h2>Quiz Complete!</h2>
                <img src={QuizCompleteImg} alt="Quiz Complete" />
                <div id="summary-stats">
                    <p>
                        <span className="number">{skippedAnswerShare}%</span>
                        <span className="text">skipped</span>
                    </p>
                     <p>
                        <span className="number">{correctAnswerShare}%</span>
                        <span className="text">answered correctly</span>
                    </p>
                     <p>
                        <span className="number">{wrongAnswerShare}%</span>
                        <span className="text">answered incorrectly</span>
                    </p>
                </div>
                <ol>
                    {userAnswers.map((answer,index) => {
                        let cssClass = 'user-answer';
                        if(answer === null) {
                            cssClass += ' skipped';
                        } else if(answer === Question[index].answers[0]) {
                            cssClass += ' correct';
                        }else{
                            cssClass += ' wrong';
                        }


                        return (
                        <li key={index} className={cssClass}>
                            <h3>{index + 1}</h3>
                            <p className="question">{Question[index].text}</p>
                            <p className={cssClass}>{answer ?? 'Skipped'}</p>
                        </li>
                        );
                    })}
                </ol>
            </div>
        )
}