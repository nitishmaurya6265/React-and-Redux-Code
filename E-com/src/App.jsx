import React from 'react';
import Itemlist from './Components/Itemlist';
import Navigationbar from './Components/Navigationbar';
import Container from './store/Items-logic-store';
export default function App() {
  return (
    <Container>
    <center>
      <h1>Hi we are here!</h1>
      <Navigationbar></Navigationbar>
      <Itemlist></Itemlist>
      
    </center>
    </Container>
  );
}
