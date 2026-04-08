import {  useState } from "react"

const App = () => {
  const [y,setY]=useState(0)
  const [c,setC]=useState(0)
  const [compChoice,setCompChoice]=useState("")
  const [user,setUser]=useState("")
  const[win,setWin]=useState("")
  const[ro,setRo]=useState(0)
  const[history,setHistory]=useState([])
  const[streak,setStreak]=useState(0)

  let l=["Scissor", "Rock", "Paper"]

  function round(userChoice) {
    const r= Math.floor(Math.random() * 3)
    const computer= l[r]
    setUser(userChoice)
    setCompChoice(computer)
    if (userChoice == computer){
      setRo(ro+1)
      setHistory([...history,`${userChoice} vs ${computer} (DRAW 🟰)`])
      return
    }
    if ((userChoice === "Rock" && computer === "Scissor") ||(userChoice === "Paper" && computer === "Rock") ||(userChoice === "Scissor" && computer === "Paper")
    ) {
      setRo(ro+1)
      setStreak(streak+1)
      setY(y+1)
      check()
      setHistory([...history,`${userChoice} vs ${computer} (WIN✅)`])
    } else {
      setRo(ro+1)
      setC(c+1)
      check()
      setStreak(0)
      setHistory([...history,`${userChoice} vs ${computer} (LOSS❌)`])
    }
  }


  function check(){
    if (y>c){
      setWin("user")
    }else{
      setWin("Computer")
    }
  }


  function reset(){
    setC(0)
    setY(0)
    setUser("")
    setCompChoice("")
    setRo(0)
  }



  return (
    <div>
      <h1>Your score: {y}</h1>
      <h1>Computer score: {c}</h1>

      <h2>Your choice: {user}</h2>
      <h2>Computer choice: {compChoice}</h2>
      <h3>winning:{win}</h3>
      <h4>Rounds :{ro}</h4>

      <button onClick={() => round("Rock")}>ROCK 🪨</button>
      <button onClick={() => round("Paper")}>PAPER 📄</button>
      <button onClick={() => round("Scissor")}>SCISSOR ✂️</button>
      <button onClick={reset}>reset</button>
      <h3>WIN Streak :{streak}</h3>
      <div>
      <h1>HISTORY:</h1>
      <h1>User VS Computer</h1>
      <ol>
      {history.filter(x=>x!="vs").map((x)=>{
        
        return(
          <li>{x}</li>
        )
      })}
      </ol>
      </div>
    </div>
  )
}

export default App
