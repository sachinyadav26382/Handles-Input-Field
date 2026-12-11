import React, { useState } from 'react'

const MultiplerComp = () => {

    const [forminp , setForminp]=useState({
        name:'',
        email:'',
    })

    // const [name,setName]=useState('');
    // const [email,setEmail]=useState('');

    // const handlname=(e)=>{
    //     setName(e.target.value)
    // }

    // const handlemail=(e)=>{
    //     setEmail(e.target.value)
    // }

    // const buttonclic=()=>{
    //     setEmail('')
    //     setName('')
    // }

    // console.log(name,email)

  return (
    <>
       <input
        type="text"
        value={name}
        placeholder='Enter Name' 
    
         />

       <br /><br />
       <input 
       type="text" 
       value={email}
       placeholder='Enter Email'
       onChange={handlemail} />
        <br /><br />
       <button onClick={buttonclic}>Submit</button>

       <h1>{name}</h1>
       <h1>{email}</h1>

    </>
  )
}

export default MultiplerComp
