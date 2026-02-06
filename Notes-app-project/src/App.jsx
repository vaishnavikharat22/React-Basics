import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState('')

  const [details, setdetails] = useState('')

  const [task, setTask] = useState('')

  const submitHandler = (e) =>{
    e.preventDefault()
    
    setTitle('')
    setdetails('')
  }
  return (
    <div className="bg-black h-screen lg:flex text-white">
      <form onSubmit={(e) => {
        submitHandler(e)
      }}
        
        className="flex items-start flex-col gap-4 p-10 lg:w-1/2">

          <h1 className="text-4xl mb-2 font-bold"> Add Notes </h1>
        
          <input value={title} onChange={(e) => {
            setTitle(e.target.value)
          }}
            className="px-5 py-2 border-2 rounded m-1 h-20 w-full outline-none"
            type="text"
            placeholder="enter task"
          ></input>
          <textarea value={details} onChange={(e) =>{
            setdetails(e.target.value)
          }} 
            className="px-5 py-2 border-2 rounded m-1 h-40 w-full outline-none"
            type="text"
            placeholder="enter details"
          />
          <button className="px-5 py-2 border-2 rounded bg-white text-black w-full outline-none">
            Add notes
          </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
         <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto"></div>
      </div>
    </div>
  );
};

export default App;
