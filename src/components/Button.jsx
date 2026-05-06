import React from "react";
import { useState } from "react";

function Button(){
    const [bal,setBal]=useState(100);
    const [result,setResult]=useState("");

    const startGame=(e)=>{
        e.preventDefault();

        const diceInput=document.getElementById("diceinput");
        const input=Number(diceInput.value);
        
        const inputAmount=document.getElementById("inputAmount");
        const amount=Number(inputAmount.value);
        
        if(diceInput===""){
            alert("Enter a valid input");
            return;
        }
        if(input<1 || input>6){
            alert("Input should be between 1-6");
            return;
        }
        if(amount<=0){
            alert("Enter a valid amount");
            return;
        }
        if(amount>bal){

            alert("Insufficient Balance");
            return;
        }
        setResult("");
        let max=6;
        let min=1;
        const rolled=Math.floor(Math.random() * (max - min + 1)) + min;
        
        if(rolled===input){
            const win=amount*2; // will double the amount //
            setBal(prev=> prev+win);  // add on in the existing one //
            setResult("You won!");
        }else{
            setBal(prev =>prev-amount); // will deduct the entered amount //
            setResult("You Lost");
        }
         const historyDiv = document.getElementById("history");
        const p = document.createElement("p");
        p.textContent = `Guess: ${input}, Rolled: ${rolled}`;
        historyDiv.appendChild(p);
        
    }

    const resetGame=(e)=>{
        window.location.reload();
    }
    
    
    return (
        <div id="main">
        <p>Balance: {bal}</p>

        <form >
            Enter Dice Input:<input type="number" min="1" max="6" id="diceinput"></input><br></br><br></br>
            Enter Amount:<input type="number" id="inputAmount"></input><br></br><br></br>
            <button onClick={startGame}>Start Game</button>
            <button type="reset" onClick={resetGame}>Reset Game</button>
            <h1>Result: {result}</h1>
        </form>

        <div id="history">
                
            </div>

        
        </div>
    )
}
export default Button;