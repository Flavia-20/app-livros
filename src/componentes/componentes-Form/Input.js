import './Input.css'


function Input(props) {
    return(
        <input 
        className='InputForm'
        placeholder={props.placeholder} 
        type={props.type}></input>
    )
}

export default Input;

