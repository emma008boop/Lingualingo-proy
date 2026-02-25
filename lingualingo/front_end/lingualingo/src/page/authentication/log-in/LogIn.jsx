import styles from "./LogIn.module.css"
import  { Link } from "react-router-dom"
import LoginButton from "../../../components/authentication-button/AuthenticationButton"
import generalContainer from "../../../layout/public/Authentication.module.css"
import Input from "../../../components/inputs/authentication/InputsAuth"
import { useState } from "react"

function LogIn(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return(
        <div className={generalContainer.generalContainer}>
            <div className={styles.titleContainer}>
                    <h1 className={styles.title}>Welcome Back</h1>
                    <p className={styles.titleText}>Please log in to continue</p>
            </div>
            <div className={styles.formContainer}>
                <div className={styles.container}>
                    {/* <label className={styles.labels} htmlFor="email">Email Address</label>
                    <input className={styles.inputs} type="text" id="email" name="email" placeholder="Email@gmail.com" required/> */}
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="Example@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={email === "" ? "Email is required" : ""}
                    />
                    {/* <label className={styles.labels} htmlFor="password">Password</label>
                    <input className={styles.inputs} id="password" name="password" placeholder="Password123"  type="text" required/> */}
                    <Input 
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Password123"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={password === "" ? "Password is required" : ""}
                    />
                </div>
                <div className={styles.checkList}>
                    <div className={styles.rememberContainer}>
                        <label className={`${styles.labels} ${styles.rememberLabel}`} htmlFor="remember">Remember me?</label>
                        <input type="checkbox" className={styles.checkBox} name="remember" id="remember" />
                    </div>
                    <Link className={`${styles.passwordForgot}`}>
                        <span className={styles.text}>Forgot password?</span>
                    </Link>
                </div>
                <LoginButton text="Log In"/>
                <Link to="/sign-up" className={`${styles.text} ${styles.textPosition}`}>No account yet? Sign Up</Link>   
            </div>
        </div>
    );
}
export default LogIn;