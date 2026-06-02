import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Kids = ({Kidfirst, Kidsecond, Kidthird, Kidfourth}) => {
  return (
    <div>
       <div className="mt-1 p-4 flex gap-10">
      <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="babywear.jpg" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Kidfirst.name}</Card.Title>
        <p>{Kidfirst.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="babywear2.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Kidsecond.name}</Card.Title>
        <p>{Kidsecond.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="babywear3.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Kidthird.name}</Card.Title>
        <p>{Kidthird.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="babywear4.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Kidfourth.name}</Card.Title>
         <p>{Kidfourth.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    </div>
    </div>
  )
}

export default Kids