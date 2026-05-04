import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    // Agar hame s1 ko kisi dusre folder ke andar ke ander bhejna ho to bar bar props ka istemaal karna padega jaise s1
    // Lekin agar context api ka istemaal kare toh bas import karna hai jaha pe jaroorat hai
    const s1 = {
        "name": "Parth",
        "class": "5b"
    }
    const [state, setstate] = useState(s1)//usestate change karne ke liye
    // Update function update karne ke liye
    const update = () => {
        setTimeout(() => {
            setstate({
                "name": "Ujjwal",
                "class": "10a"
            })
        }, 1000);
    }
    return (
        // ye notecontext provider state or update ki value ko import ki help se about me pahuchayega
        // sare children iske ander aayenage
        <NoteContext.Provider value={{ state:state, update:update }}>
            {props.children} 
        </NoteContext.Provider>
    )
}
export default NoteState;