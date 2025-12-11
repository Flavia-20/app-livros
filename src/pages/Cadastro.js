import imgLogoCadastro from '../imagens/Reading glasses-bro.png';
import './Login.css';
import Button from "../componentes/componentes-Form/Button";

function Cadastro() {
    return(
        <section className="secFormulario">
                
            <form className="formLogin">
                <h1>Então vamos criar sua conta :) </h1>
                <Button nomeBtn = 'Cadastro'/>
            </form>
            <img src={imgLogoCadastro} alt="imagem" className="imgLogin"/>
        </section>
      

    )
}

export default Cadastro;
