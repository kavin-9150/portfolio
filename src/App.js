import './App.css';
import Navbar from './Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import About from './About';
import Projects from './Projects';
import Certification from './Certification.js';
import Contact from './Contact';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar>
        <Routes>
          <Route path='/' Component={About}></Route>
          <Route path='/Projects' Component={Projects}></Route>
          <Route path='/certification' Component={Certification}></Route>
          <Route path='/Contact' Component={Contact}></Route>
            
         
        </Routes>

      </Navbar>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
