import React from 'react'
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import Landingpage from './components/Landingpage';
import Home from './components/Home';
import Login from './components/Login';
import Reg from './components/Reg';
import './App.css';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Landingpage/>}>
            <Route index element={<Home/>} />
            <Route path='/login' element={<Login/>}/>
            <Route path='/reg' element={<Reg/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
