import React from 'react'

const Fal = ({Fruits}) => {
  return (
    <div>
      <h1>Fruits</h1>
      <p>
        {
            Fruits.map((value)=>{
                return(
                    <div>
                        {value.name}
                        {value.quantity}
                    </div>
                )
            })
        }
    
      </p>
    </div>
  )
}

export default Fal
