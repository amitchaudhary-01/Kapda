import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Choose = (props) => {
  return (
    <div>
        <div className="mt-1 p-4 flex gap-15">
      <Card style={{ width: '25rem' }}>
      <Card.Img variant="top" src="12.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>Womens wear</Card.Title>
        <p>{props.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '25rem' }}>
      <Card.Img  variant="top" src="cardmen.jfif" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>Mens wear</Card.Title>
        <p>{props.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '25rem' }}>
      <Card.Img variant="top" src="cardkid.jpg" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>Kids wear</Card.Title>
      
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    </div>


    </div>
  )
}

export default Choose
