import Button from "../componentes/componentes-Form/Button";
import './Login.css';
import imgLogin from '../imagens/Reading book-amico.png'
import Input from "../componentes/componentes-Form/Input";


function Login() {
    return(
        <section className="secFormulario">
            
            <form className="formLogin">
                <h1>Bem vindo de volta! Faça login e acesse sua conta</h1>
                <div className="inputForm">
                    <Input placeholder = "Seu email" type = "email"/>
                    <Input placeholder="Sua senha" type="password"/>
                </div>
                
                <Button nomeBtn = 'Login'/>
            </form>
            <img src={imgLogin} alt="imagem" className="imgLogin"/>
        </section>
    );
}

export default Login