import book from '../imagens/book-90.gif';
import loading from "../imagens/21-18-05-265_512.webp";
//import Timer from '../componentes/Timer';
import  './Load.css';



function Load() {
  return(
    <div className = "LoadDiv">
        <img src={book} className="AppLogo" alt="logo" />
        <img src={loading} className="AppLoad" alt='carregando'/>
        {/*<Timer/>*/}
    </div>
    )
}

export default Load
