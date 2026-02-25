import styles from "./Buttons.module.css"
import { Link } from "react-router-dom"

function Buttons(){
    return(
        <div className={styles.buttons}>
            <Link to="/login" className={`${styles.register} ${styles.log}`}>
                <span className={styles.text}>Log-In</span>
            </Link>
           <Link to="/sign-up" className={`${styles.register} ${styles.up}`}>
                <span className={styles.text}>Sign-Up</span>
            </Link>
        </div>
    );
}
export default Buttons;