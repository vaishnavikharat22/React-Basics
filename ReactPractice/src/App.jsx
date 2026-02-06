import React from 'react'
import { useState } from 'react'
const App = () => {
  return (
    <div>
      <Toggle/>
    </div>
  )
}

const Toggle = () => {
  const [isVisible, setisVisible] = useState(false)
   
  const tog = () =>{
    setisVisible(!isVisible);
  }

  return (
    <>
    <button onClick={tog}>Toggle me</button>
    <h1>{isVisible ? "Long Overdue" : null}</h1>
    </>
  )
}
export default App