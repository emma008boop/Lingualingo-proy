import { useState } from "react";

export function useSignUp(){
    const [step, setStep] = useState(1);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");

    const prevStep = () => setStep(s => Math.max(1, s - 1));
    const nextStep = () => {
        if(step === 1 && (!name || !email)) return;
        if(step === 2 && repeatPasswordError) return;
        setStep(s => s + 1);
    };

    const repeatPasswordError = repeatPassword === "" ? "Is required to repeat your password" : password && repeatPassword !== password ? "Passwords don't match" : "";
        
    
    return{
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
    };
}