import React, { useState } from 'react'

const App = () => {
  const [num, setnum] = useState(0);
  function increase () {
  setnum(num+1);
}

function decrease () {
  setnum(num-1);
}
  return (
    <div className="App">
      <h1 className="h1">{num}</h1>
      <button className="btn-1" onClick={increase}>Increase</button>
      <button className="btn-2" onClick={decrease}>Decrease</button>
    </div>
  )
}

export default App