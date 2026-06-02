import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';



const Header = ({WomenSection, MenData, KidData, userData}) => {
  return (
    <div>
      



<Navbar expand="lg" className="bg-yellow-400 ">
  <img src="logo.png" className="logo" height="40px" width="65" ></img>
      <Container fluid>
        
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#Home">Home</Nav.Link>
            
            <NavDropdown title="Womenwear"id="nav-dropdown">
                
            <NavDropdown.Item eventKey="4.1">{WomenSection.womendress1}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.2">{WomenSection.womendress2}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.3">{WomenSection.womendress3}</NavDropdown.Item>
            
            <NavDropdown.Item eventKey="4.4">{WomenSection.womendress4}</NavDropdown.Item>
            </NavDropdown>



            <NavDropdown title="Menwear" id="nav-dropdown">
                
            <NavDropdown.Item eventKey="4.1">{MenData.mendress1}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.2">{MenData.mendress2}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.3">{MenData.mendress3}</NavDropdown.Item>
            
            <NavDropdown.Item eventKey="4.4">{MenData.mendress4}</NavDropdown.Item>
            </NavDropdown>



            <NavDropdown title= "Kidwear" id="nav-dropdown">
                
            <NavDropdown.Item eventKey="4.1">{KidData.kiddress1}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.2">{KidData.kiddress2}</NavDropdown.Item>
            <NavDropdown.Item eventKey="4.3">{KidData.kiddress3}</NavDropdown.Item>
            
            <NavDropdown.Item eventKey="4.4">{KidData.kiddress4}</NavDropdown.Item>
            </NavDropdown>


            
            
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">{userData.name}</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
