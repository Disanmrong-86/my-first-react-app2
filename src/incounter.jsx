import { useState } from "react";

export default function Incounter  () {
    const[inCount,setinCount] = useState(0)
    const handleAdd = ()=> {
        const newNum = inCount + 1 ;
        setinCount(newNum)
    }
    return (
        <div style= {{
            border: '1px solid red',
            padding: '10px',
            margin: '10px',
            textAlign: 'center'

        }}>
            <h3>Count : {inCount}</h3>
            <button onClick={handleAdd}>Add Number</button>
        </div>
    )
}