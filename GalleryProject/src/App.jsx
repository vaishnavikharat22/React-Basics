import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState()
  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=100') 
    setUserData(response.data)

    console.log(userData, response.data[0]?.download_url);
  }
  return (
    <div className='h-full bg-black text-white'>
      <button onClick={getData}>Get Data</button>
    </div>
  )
}

export default App