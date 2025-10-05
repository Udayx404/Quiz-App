import React, {useState, useEffect, useRef} from "react"
import "./quiz.css"
import {data} from "../../assets/data.js"

function Quiz(){
    let [index, setIndex] = useState(0)
    let [question, setQuestion] = useState(data[index])
    let [lock, setLock] = useState(false)
    let [score, setScore] = useState(0)
    let [result, setResult] = useState(false)

    let Option1 = useRef(null)
    let Option2 = useRef(null)
    let Option3 = useRef(null)
    let Option4 = useRef(null)

    let optionArray = [Option1, Option2, Option3, Option4]

    const checkAns = (e, ans) => {
        if (lock===false){
            if (question.ans == ans){
                e.target.classList.add("correct")
                setScore(s => (s+1))
                setLock(true)
            }
            else{
                e.target.classList.add("wrong")
                setLock(true)
                optionArray[question.ans - 1].current.classList.add("correct")
            }
        }
    }

    const nextBtn = () => {
        if (lock === true){
            if (index === data.length - 1){
                setResult(true)
                return 0
            }
            setIndex(++index)
            setQuestion(data[index])
            setLock(false)
            optionArray.map((option)=>{
                option.current.classList.remove("wrong")
                option.current.classList.remove("correct")
                return null
            })
        }
        
    }

    const replayBtn = () => {
        setIndex(0)
        setQuestion(data[0])
        setLock(false)
        setScore(0)
        setResult(false)
    }

    return(
    <div className="container">
        <h1>Quiz App</h1>
        <hr />
        {result ?
        <>
            <h2 className="fade-in" id="score-msg">You scored {score} out of {data.length}.</h2>
            <button onClick={replayBtn}>Replay</button>
        </> :
        <>
        <h2 key={index} className="fade-in">{index+1}. {question.question}</h2>
        <ol className="fade-in">
            <li ref={Option1} onClick={(e)=>{checkAns(e,1)}}>{question.option1}</li>
            <li ref={Option2} onClick={(e)=>{checkAns(e,2)}}>{question.option2}</li>
            <li ref={Option3} onClick={(e)=>{checkAns(e,3)}}>{question.option3}</li>
            <li ref={Option4} onClick={(e)=>{checkAns(e,4)}}>{question.option4}</li>
        </ol>
        <button onClick={nextBtn}>Next</button>
        <div className="index">{index+1} of {data.length} questions</div>
        </>}
        
    </div>
    )
}

export default Quiz