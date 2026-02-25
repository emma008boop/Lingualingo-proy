import { useState } from "react";

export function useWizard(){
    
    const [nativeLenguaje, setNativeLenguaje] = useState("");
    const [goals, setGoals] = useState("");
    const [levelByUser, setLevelByUser] = useState("");
    const [availableTime, setAvailableTime] = useState("");
    const [specialSkill, setSpecialSkill] = useState("");

    return{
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
    };
};