import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
// import About from './components/About';
import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";




function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null); 
  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
       type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1000);
    
  }

  const toggleMode = ()=>{
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = 'grey';
      showAlert("dark mode has been enabled","success");

    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
  }
}
    return (
      <>
      <Router>
        <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode} /> 
        <Alert alert={alert}/>
        <div className="container my-3">
          <Routes>
            <Route exact path="/about">
              {/* <About/> */}
            </Route>
            
            <Route exact path="/">
             <Route path="/" element={<TextForm />} />
            </Route>
          </Routes>
          </div>
        </Router>
        
      </>
    );

}
export default App;

