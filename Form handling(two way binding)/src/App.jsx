import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const formHandler = (e) =>{
    e.preventDefault();
    console.log("form submitted by", title)
    setTitle('')
  }
  return (

    <div>
      <form onSubmit={(e)=>{
        formHandler(e);  
      }}>
        <input type='text' 
        placeholder='enter your name'
        value={title}
        onChange={(e)=> {
          setTitle(e.target.value);
        }}
        ></input>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App