import React, { useState } from 'react'

const ControlledComp = () => {

    const [stat,setStat]=useState('')
    console.log(stat)

  return (
    <>
       
       <form action="">
        <input type="text" value={stat} placeholder='Enter The Name' onChange={(e)=>{setStat(e.target.value)}}/>
        <br />
        <br />
        <button onClick={()=>setStat('')}>Delete</button>
       </form>
       <h1>{stat}</h1>

    </>
  )
}

export default ControlledComp
