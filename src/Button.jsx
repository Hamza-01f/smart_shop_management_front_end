import { useState } from "react";

function Button(){

    let [name , setName] = useState("hamza");
    let [age , setAge] = useState(0);

    const updateName = () => {
        setName("Ahmed")
    }

    const updateAge = () => {
        setAge(age++)
    }

    const resetAge = () => {
        setAge(0)
    }
    return(
        <div>
          <button onClick={updateName}>update name</button>
          <p>{name}</p>
          <button onClick={updateAge}>increment the number</button>
          <p>{age}</p>
          <button onClick={resetAge}>reset the number</button>
        </div>
    )
}

export default Button;