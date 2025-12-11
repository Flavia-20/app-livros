import '../../pages/Login.css';
import Button from "../componentes/componentes-Form/Button";
import SecForm from "../componentes-Form/Input"

function SecForm(props) {
    return(
        <section className="secFormulario">
                
            <form className="formLogin">
                <h1>{props.texto}</h1>
                <SecForm/>
            </form>
            <Button/>
         
        </section>
    )
}

export default SecForm;
