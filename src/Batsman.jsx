import { useState } from "react"

export default function Batsman () {
    const [runs,setRuns]  = useState(0)
    const [sixes,setSixes] = useState(0)
    const handleSingle =()=>{
        const updateRuns = runs + 1 ;
        setRuns(updateRuns)
    }
    const handleFour = ()=>{
        const updateRun = runs + 4 ;
        setRuns(updateRun)
    }
    const handleSix = () => {
        const updateRun = runs + 6 ;
        const updateSixe = sixes+ 1 ;
        setSixes(updateSixe)
        setRuns(updateRun)
    }
    return (
        <div>
            <h3>Player : Bangla BatsMan</h3>
            <p><strong>Six : {sixes}</strong></p>
            {
                runs  > 50 && <p>Your score iss 50 ++</p>
            }
            <h3>Score : {runs}</h3>
            <button onClick={handleSingle}>single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}