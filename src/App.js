import './App.css';
//import Load from './pages/Load';

import Login from './pages/Login'
import Load from './pages/Load';
import Cadastro from './pages/Cadastro';

import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'

function App() {
  return (
    <div className="App">
      {/*<header className="App-header">
        <h1>Tela principal, App</h1>
        <Load/>
      </header>*/}

    <Router>
        <Link to='/'>Load</Link>
        <Link to='/login'>Login</Link>
        <Link to='/Cadastro'>Cadastro</Link>
        {/*<Link to='/Home'>Home</Link>
        <Link to='/Perfil'>Perfil</Link>*/}
            
        <Routes>
          <Route path='/' element={<Load/>}></Route>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/Cadastro' element={<Cadastro/>}/>
          {/*<Route path='/' element={<Home />} />
          <Route path='/Perfil' element={<Perfil />} />*/}
        </Routes>
    </Router>

  </div>
  );
}

export default App;
