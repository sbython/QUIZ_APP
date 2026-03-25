import { ScriptTarget } from "typescript";
import "./style.css";

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextDiv = document.getElementById("next")


const getData = async () => {
    let url = "./src/questions.json"
    try
    {
        let response = await fetch(url);
        if (!response.ok)
        {
            throw new Error("can not read file!!")
        }
        const  data = await response.json();
        return data;
    }
    catch (err)
    {
        console.error(`some thing bad happed: ${err}`)
    }
}

const data =  await  getData();
let indexQ = 0;
let score = 0;

const display_score = () => {
    question.textContent = "Congratulations, you have finished the Quiz."
    answers.textContent = `score is ${score} from ${indexQ+1} question`
}
const next = () =>
{
    const button = document.createElement("button");
    button.className = "btn bg-blue-500"
    button.textContent = "next ->"
    button.addEventListener("click", ()=>{
        answers.innerHTML = ""
        if (score < 10)
            start();
        else
        {
            display_score(); 
        }
    })
    answers.appendChild(button)
}

const createButton =(answer , correct_answer) =>
{
    const button = document.createElement("button")
    button.textContent = answer;
    button.className = "btn"
    button.id = "answer"
    button.dataset.data =  answer;
    button.dataset.an =correct_answer;
    button.addEventListener("click" , ()=>{
        console.log(this)
        if (button.dataset.data === correct_answer)
        {
            button.className += " bg-green-300"
            score++;
        }
        else
            button.classList += " bg-red-400";
        const btn = document.querySelectorAll("#answer")
        btn.forEach(b =>{
            b.disabled = true
            b.style.pointerEvents = "none";
            if (b.dataset.data === correct_answer)
                b.className += " bg-green-300" 
        })
        next();

    })
    answers.appendChild(button);
}

const start = () =>{
    const dataQ = data[indexQ++]
    console.log(dataQ.question)
    question.innerHTML =  dataQ.question;
    createButton(dataQ.A,dataQ[dataQ.answer])
    createButton(dataQ.B,dataQ[dataQ.answer])
    createButton(dataQ.C,dataQ[dataQ.answer])
    createButton(dataQ.D,dataQ[dataQ.answer])
}

start()