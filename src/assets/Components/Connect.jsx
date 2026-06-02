import React from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap';


const Connect = () => {
  return (
    <div>
       <div class="flex justify-center items-center">
<div class="relative">
<input type="text" class="border-2 border-gray-300 bg-white h-10 px-5 pr-16 rounded-lg text-sm focus:outline-none"
placeholder="Search...."/>
<button type="submit" class="absolute right-4  mt-3">
<svg class="h-4 w-4 fill-current text-gray-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 35">
<path d="M10 2a8 8 0 106.32 3.16l5.38 5.38a1 1 0 01-1.42 1.42l-5.38-5.38A8 8 0 0010 2zm0 2a6 6 0 110 12A6 6 0 0110 4z" />
</svg>
</button>
</div>
</div>
    </div>
  )
}

export default Connect
