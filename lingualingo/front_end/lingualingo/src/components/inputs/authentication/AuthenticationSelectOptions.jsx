import { useState } from "react";
import styles from "./SelectOptions.module.css"


function AuthenticationSelectOptions({ label, name, options, value, onChange, error }){
    const [touched, setTouched] = useState(false)

    return(
        <>  
            <label className={styles.labels} htmlFor={name}>{label}</label>
            <select className={styles.selects} name={name} id={name} value={value} onChange={onChange} 
            onBlur={() => setTouched(true)} >
                <option value="">Select an option</option>

                {options.map((op) => (
                    <option key={op.value} value={op.value}>
                        {op.text}
                    </option>
                ))}
            </select>
                {error &&  touched && <span className={styles.errorMessage}>
                    {error}
                </span>}
        </>
    );
};
export default AuthenticationSelectOptions;