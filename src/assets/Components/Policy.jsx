import React from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap';


const Policy = () => {
  return (
    <div>
      <footer className="bg-dark text-white text-center text-lg-start">
<Container className="mt-2 p-4">
<Row>
<Col lg="3" md="6" className="mb-4 mb-md-0">
<h5 className="text-uppercase">Connect with Us</h5>

<ul className="list-unstyled mb-0">
  
<li><img src="facebook.webp" className="Facebook" height="19px"></img><a href="#Facebook" className="text-dark" >https://www.facebook.com/chaudhary.Avi.77377</a></li>
<li><img src="gmail.webp" className="Gmail" height="19px"></img><a href="#Gmail" className="text-dark">https://mail.google.com/mail/u/0/#inbox</a></li>

</ul>
</Col>
</Row>
</Container>
<div className="text-center p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
© 2026 Copyright: <a className="text-white" href="https://mdbootstrap.com/">AmitChaudhary.com</a>
</div>
</footer>
    </div>
  )
}

export default Policy
