import React, { useState } from 'react'

const Class = () => {
  
   const[isChecked,setIsChecked]=useState(true)

      const onChange=(e)=>{

      }
      
      const handelClick=(e)=>{
         
            console.log(e.target.value)
      }
  return (
    <>
    
      <label htmlFor="cb">
      <input type="checkbox" id='cb' checked={isChecked} onChange={handelClick} />
       Terms & Conditions
      </label>

    </>
  )
}

export default Class
