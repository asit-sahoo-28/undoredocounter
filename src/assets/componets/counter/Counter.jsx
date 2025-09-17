import React, { useState } from 'react'
import "./Counter.css"
const Counter = () => {
    const [count,setCount]=useState(0);
    const [history,setHistory]=useState([]);
    const [redoStack,setRedoStack]=useState([]);

  const handleaction=(value)=>{
    const before=count;
    const after=count + value;
    setCount(after);


    const newEntry={
        action:value>0 ? `+${value}`:`${value}`,
        before,
        after,
    };

    setHistory((prev)=>[newEntry,...prev]);
    setRedoStack([]);
     
  }

  const handleundo = () => {
  if (history.length === 0) return;
     
  const [last, ...rest] = history;
  setCount(last.before);

  setHistory(rest);
  setRedoStack([last, ...redoStack]);
};

  const handleredo = () => {
    if (redoStack.length === 0) return;

    const [last, ...rest] = redoStack;
    setCount(last.after);

    setHistory([last, ...history]);
    setRedoStack(rest);
  };

  const handlerest=()=>{
    setCount(0);
    setHistory([]);
    setRedoStack([]);
  }

  return (
    <div className='constiner'>
        <h1>Counter With Undo And Redo Functionality</h1>
        <div className='controls'>
            <button onClick={handleundo} disabled={history.length===0}>Undo</button>
            <button onClick={handlerest} disabled={history.length===0 && redoStack.length===0 && count===0}>Reset</button>
            <button onClick={handleredo} disabled={redoStack.length===0}>Redo</button>

        </div>
        <div className="buttons">
            <button onClick={()=>handleaction(+1)}>Increment</button>
        </div>
        <div className="count">{count}</div>
        <div className='buttons'>    
            <button onClick={()=>handleaction(-1)}>Decrement</button>
        </div>
<div className='his'>
    <h2>History</h2>
    <ul className='history'>
        {history.map((entry,index)=>(
            <li key={index}>
                {entry.action} (before:{entry.before},after:{entry.after})
            </li>
        ))}
    </ul>
    </div>

    </div>
  )
}

export default Counter