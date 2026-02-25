import styles from "./Authentication.module.css"
import { Outlet } from "react-router-dom";

function Authentication(){
    return(
        <div className={styles.appAuthentication}>
            <main className={styles.container}>
                <div className={styles.generalContainer}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
export default Authentication;