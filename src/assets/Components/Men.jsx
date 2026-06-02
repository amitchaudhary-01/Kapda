import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Men = ({Menfirst, Mensecond, Menthird, Menfourth}) => {
  return (
    <div>
       <div className="mt-1 p-4 flex gap-10">
      <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="hoddie.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Menfirst.name}</Card.Title>
        <p>{Menfirst.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="workout.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Mensecond.name}</Card.Title>
        <p>{Mensecond.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="converse.png" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Menthird.name}</Card.Title>
        <p>{Menthird.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src="watch.webp" style={{height:'400px' , objectFit:'cover'}} />
      <Card.Body>
        <Card.Title>{Menfourth.name}</Card.Title>
       <p>{Menfourth.price}</p>
        <Button variant="primary">Check</Button>
      </Card.Body>
    </Card>



    </div>
    </div>
  )
}

export default Men