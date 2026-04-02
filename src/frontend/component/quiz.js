import React, { useState } from 'react';
import { Questions } from './question';

function Quiz() {
    const [question] = useState(Questions);
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);

    const checkanswer = (event) => {
        let val = event.target.value;
        if (val === question[index].ans) {
            setScore(score + 1);
        }
    };

    const next = () => {
        if (index < question.length - 1) {
            setIndex(index + 1);
        } else {
            document.querySelector(".result").innerHTML =
                "Quiz is over! Your score is " + score + "/" + question.length;

            document.querySelector(".que_ans").innerHTML = "";

            let nextbtn = document.querySelector("#next");
            nextbtn.innerHTML = "restart quiz";
            nextbtn.classList.add("reset");

            const reset = document.querySelector(".reset");
            reset.addEventListener("click", () => {
                window.location.reload();
            });
        }
    };

    return (
        <div className="container">
            <div className="que_ans">

                <div>
                    <h2>Question {index + 1} : {question[index].que}</h2>
                </div>

                <div className="options">
                    <input type="radio" name="option" value={question[index].a} onChange={checkanswer} />
                    <p>A : {question[index].a}</p>
                </div>

                <div className="options">
                    <input type="radio" name="option"value={question[index].b} onChange={checkanswer}    />
                    <p>B : {question[index].b}</p>
                </div>

                <div className="options">
                    <input type="radio" name="option"value={question[index].c} onChange={checkanswer} />
                    <p>C : {question[index].c}</p>
                </div>

                <div className="options">
                    <input type="radio" name="option"value={question[index].d} onChange={checkanswer} />
                    <p>D : {question[index].d}</p>
                </div>

            </div>

            <div>
                <div className='result'></div>
                <br />

                <button
                    className='btn-primary'
                    id='next'
                    onClick={next}
                >
                    Next
                </button>

            </div>
        </div>
    );
}

export default Quiz;