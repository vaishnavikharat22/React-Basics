import React, { useState } from 'react'

const Lottery = () => {
  const [ticket, setTicket] = useState('');

  const sum = (ticket) => {
    let total = 0;
    let num = parseInt(ticket);
    while(num > 0)
        {
        total += num % 10;
        num = Math.floor(num / 10);
    }
    return total;
  }

  const isWinning = sum(ticket) === 15;

  const generateTicket = () => {
    const t = Math.floor(Math.random() * 1000); // 0-999
    console.log(t);
    setTicket(String(t));
  }

  return (

    <div>
      <h2>Lottery Ticket = {ticket}</h2>
      <button onClick={generateTicket}>Get New Ticket</button>
      <h3>{isWinning && "congratulation you won"}</h3>
    </div>
    
  );
}

export default Lottery