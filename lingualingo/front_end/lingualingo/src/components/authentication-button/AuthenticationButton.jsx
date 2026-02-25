import styles from "./AuthenticationButton.module.css"
import selectStyles from "./SelectButton.module.css"

function AuthenticationButton({ text, onClick, type = "button" }){
    return(
        <button  type={type} onClick={onClick} className={styles.authButton}>
            <span>{text}</span>
        </button>
    );
};
export function SelectButtonsNext({ text, type = "button", onClick, className }){
    return(
        <>
            <button type={type} onClick={onClick} className={selectStyles[className]}>
                {text}
            </button>
        </>
    );
}

export default AuthenticationButton;