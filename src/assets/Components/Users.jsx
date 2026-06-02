import React from 'react'

const Users = ({DummyUsers}) => {
  return (
    <div>
      <h1>Users</h1>
      <p>
        {
            DummyUsers.map((value)=>{
                return(
                    <div>
                        {value.name}
                        {value.age}
                    </div>
                )
            })
        }
      </p>

    </div>
  )
}

export default Users
