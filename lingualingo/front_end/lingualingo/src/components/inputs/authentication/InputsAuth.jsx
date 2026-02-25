import stylesInput from "./Inputs.module.css"
import { useState } from "react";

function Inputs({ label, type, name, value, onChange, error, placeholder}){

        const [
            touched, setTouched
        ] = useState(false);

    return(
        <>
            <label className={stylesInput.labels} htmlFor={name}>{label}</label>
            <input className={stylesInput.inputs} type={type} name={name} id={name} placeholder={placeholder} value={value} onChange={onChange}
            onBlur={() => setTouched(true)}
            />
            {error &&  touched && <span className={stylesInput.errorMessage}>
                {error}
            </span>}
        </>
    );
}
export default Inputs;
