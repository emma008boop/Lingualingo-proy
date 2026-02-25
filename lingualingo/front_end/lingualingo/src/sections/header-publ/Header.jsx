import styles from "./Header.module.css"
import logo from "../../assets/images/Logo.png"
import Buttons from "../../components/home-buttons/Buttons.jsx"

function Header(){
    return(    
        <header className={styles.header}>
            <img className={styles.logo} src={logo} alt="logo" />
            <Buttons/>
        </header>
    );
}
export default Header;