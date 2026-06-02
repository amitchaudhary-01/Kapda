import React, { useEffect, useState } from 'react'
import axios from 'react'

const Products = () => {
    const [user,setUser]=useState([])

    const fetchUser = async()=>{
        const amit =  await axios.get("https://dummyjson.com/products")
        setUser(amit.data.users)
    }

    useEffect(()=>{
        fetchUser()
    },[fetch])
  return (
    <div>



      
    </div>
  )
}

export default Products
