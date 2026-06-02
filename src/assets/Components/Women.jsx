import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Women = ({first,Data,Third,fourth}) => {
  return (
    <div>
       <div className="mt-1 p-4 flex gap-10">
      <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="Attire.webp"  style={{height:'400px' , objectFit:'cover'}}  />
      <Card.Body>
        <Card.Title>{first.name}</Card.Title>
        <p>{first.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="sari.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Data.name} </Card.Title>
        <p>
{Data.price}
        </p>
        
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="Sandals.jpg" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Third.name}</Card.Title>
        <p>{Third.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="Bag.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{fourth.name}</Card.Title>
        <p>{fourth.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    </div>
    </div>
  )
}

export default Women
