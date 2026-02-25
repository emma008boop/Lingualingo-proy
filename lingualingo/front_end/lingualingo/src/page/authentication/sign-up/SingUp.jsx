import styles from "./Sign.module.css"
import generalContainer from "../../../layout/public/Authentication.module.css"
import LoginButton from "../../../components/authentication-button/AuthenticationButton"
import { Link } from "react-router-dom";
import Inputs from "../../../components/inputs/authentication/InputsAuth";
import { useSignUp } from "../../../hooks/auth/useSignUp";
import wizard from "./Wizard.module.css"
import { useWizard } from "../../../hooks/auth/useWizard";
import  AuthenticationSelectOptions from "../../../components/inputs/authentication/AuthenticationSelectOptions"
import { SelectButtonsNext } from "../../../components/authentication-button/AuthenticationButton"

function SignUp(){

    const {
        step, 
        nextStep, 
        prevStep,
        name,
        setName,
        email,
        setEmail,
        password,
        setPassword,
        repeatPassword,
        setRepeatPassword,
        repeatPasswordError
    } = useSignUp();
    const  {
        nativeLenguaje, 
        setNativeLenguaje,
        goals,
        setGoals,
        levelByUser,
        setLevelByUser,
        availableTime,
        setAvailableTime,
        specialSkill,
        setSpecialSkill
    } = useWizard();
    return(
        <div className={generalContainer.generalContainer}>
            {step === 1 && (
                <>
                    <div className={styles.titleContainer}>
                        <div className={styles.title}>Sign Up</div>
                    </div>
                    <div className={styles.formContainer}>
                        <form className={styles.container}>
                            <Inputs 
                                label="Name"
                                name="name"
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                error={name === "" ? "Name is required" : ""}
                            />
                            <Inputs
                                label="Email"
                                name="email"
                                type="email"
                                placeholder="Example@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                error={email === "" ? "Email is required" : ""}
                            />
                            <Inputs 
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="Password123"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                error={password === "" ? "Password is required" : ""}
                            />
                            <Inputs
                                label="Repeat password"
                                name="repeatPassword"
                                type="password"
                                placeholder="Repeat password"
                                value={repeatPassword}
                                onChange={(e) => setRepeatPassword(e.target.value)}
                                error={repeatPasswordError}
                            /> 
                        </form>
                        <LoginButton text="Sign Up" onClick={nextStep}/>
                        <Link to="/login" className={`${styles.text} ${styles.textPosition}`}>Already have an account?</Link>   
                    </div>
                </>
            )}
            {step === 2 && (
                <>
                    <form className={`${styles.container}`}>
                        <AuthenticationSelectOptions
                            label="Native lenguaje"
                            name="nativeLenguaje"
                            value={nativeLenguaje}
                            onChange= {(e) => setNativeLenguaje(e.target.value)}
                            error={nativeLenguaje === "" ? "This option is required" : ""}
                            options = {[
                                {value: "spanish", text: "Spanish"},
                                {value: "german", text: "German"},
                                {value: "english", text: "English"}
                            ]}
                        />
                        <SelectButtonsNext
                            text="Next"
                            onClick={nextStep}
                            className="wizardButtonNext"
                        />
                    </form>
                </>
            )}
            {step === 3 && (
                <>
                    <form className={styles.container}>
                       <AuthenticationSelectOptions
                            label="What's your goal?"
                            name="goals"
                            value={goals}
                            error={goals === "" ? "This option is required" : ""}
                            onChange={(e) => setGoals(e.target.value)}
                            options={[
                                {value: "professional", text: "Professional"},
                                {value: "personalChange", text: "Personal change"},
                                {value: "lenguajeTaste", text: "Lenguaje taste"},
                                {value: "journies", text: "Journies"}
                            ]}  
                        />
                        <SelectButtonsNext text="Next" onClick={nextStep} className="wizardButtonNext"/>     
                        <SelectButtonsNext text="Previus" onClick={prevStep} className="wizardButtonPrev"/>
                    </form>
                </>
            )}
            {step === 4 && (
                <>
                    <form className={styles.container}>
                       <AuthenticationSelectOptions
                            label="What’s your current lenguaje level?"
                            name="levelByUser"
                            value={levelByUser}
                            error={levelByUser === "" ? "This option is required" : ""}
                            onChange={(e) => setLevelByUser(e.target.value)}
                            options={[
                                {value: "a1", text: "A1"},
                                {value: "a2", text: "A2"},
                                {value: "b1", text: "B1"},
                                {value: "b2", text: "B2"},
                                {value: "c1", text: "C1"},
                                {value: "c2", text: "C2"}
                            ]}  
                        />
                        <SelectButtonsNext text="Next" onClick={nextStep} className="wizardButtonNext"/>     
                        <SelectButtonsNext text="Previus" onClick={prevStep} className="wizardButtonPrev"/>
                    </form>
                </>
            )}
            {step === 5 && (
                <>
                    <form className={styles.container}>
                       <AuthenticationSelectOptions
                            label="How much of your time can you invest daily to your lenguaje goal?"
                            name="availableTime"
                            value={availableTime}
                            error={availableTime === "" ? "This option is required" : ""}
                            onChange={(e) => setAvailableTime(e.target.value)}
                            options={[
                                {value: "fifteen", text: "15 Min"},
                                {value: "thirty", text: "30 Min"},
                                {value: "sixty", text: "60 Min"}
                            ]}  
                        />
                        <SelectButtonsNext text="Next" onClick={nextStep} className="wizardButtonNext"/>     
                        <SelectButtonsNext text="Previus" onClick={prevStep} className="wizardButtonPrev"/>
                    </form>
                </>
            )}
            {step === 6 && (
                <>
                    <form className={styles.container}>
                       <AuthenticationSelectOptions
                            label="Any special skill you want to improve?"
                            name="specialSkill"
                            value={specialSkill}
                            error={specialSkill === "" ? "This option is required" : ""}
                            onChange={(e) => setAvailableTime(e.target.value)}
                            options={[
                                {value: "listening", text: "Listening"},
                                {value: "speaking", text: "Speaking"},
                                {value: "writing", text: "Writing"},
                                {value: "none", text: "No preferences"}
                            ]}  
                        />
                        <SelectButtonsNext text="Next" type="submit" className="wizardButtonNext"/>     
                        <SelectButtonsNext text="Previus" onClick={prevStep} className="wizardButtonPrev"/>
                    </form>
                </>
            )}
        </div>
    );
}
export default SignUp;