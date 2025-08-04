//mesle yek state ast (cardItems) ke dar local storage zakhire mishavad

import { useEffect, useState } from "react"

export function  useLocalStorage<T>(key : string , initialValue: T) {
    const [value, setvalue] = useState<T>(() => {
        
        let localCard = localStorage.getItem(key)

        if (localCard != null) //data dakhelesh bood 
            return JSON.parse(localCard)  //L S string zakhire mikone pars mikonim ta beshe object
        
        else {
            return initialValue;  //aghar chziz dar L S nabood [] return kon.
        }
    })

    //baraye set cardan data dakhelesh
    useEffect(() => {
      localStorage.setItem(key , JSON.stringify(value))  //string kon object ro baraye L S
    }, [key, value])
    
    return[value , setvalue] as [typeof value , typeof setvalue]
    
}