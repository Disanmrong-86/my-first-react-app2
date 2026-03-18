
import { useState } from "react"

export default function Bowler (){
    const [count ,setCount]  = useState(0)
    const [over,setOver] = useState(0)
    const handleBowl = () => {
        const updateCount = count + 1 ;
        if(updateCount % 6 == 0){
           const updateOver = over + 1 ;
           setOver(updateOver)
        }
        setCount(updateCount);
    }
        return (
            <div style={{
                border: '2px solid yellow',
                margin: '10px',
                padding: '10px',
                textAlign: "center",
                fontWeight:'800',
                backgroundColor: 'lightblue',
                color: 'gray'
            }}>
            {/* {
                count % 6 == 0 && <p>Over : {over}</p>
            } */}
            <h2 style={{
                color:'red'
            }}>Over : {over}</h2>
            <h2 style={{
                color:"yellow",
            }}>Ball : {count % 6}</h2>
           
            <h2>Total Ball:{count}</h2>
          
            <button style={{
                backgroundColor: 'green',
                fontWeight: '900',
                fontSize: '30px'
            }}  onClick={handleBowl}>Boll</button>
            
            
        </div>
    )
}