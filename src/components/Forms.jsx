import React, { useState } from 'react'

export default function Form() {
    let [no1, setNo1] = useState()
    let [no2, setNo2] = useState()
    let [result, setResult] = useState()

    let handleAdd = () => {
        setResult(Number(no1) + Number(no2))
    }
    let handleSub = () => {
        setResult(Number(no1) - Number(no2))
    }
    let handleMul = () => {
        setResult(Number(no1) * Number(no2))
    }
    
    return (
        <div style={{ padding: '20px' }}>
            <form onSubmit={(e) => e.preventDefault()}>
                <div>
                    No1:<input type="number" value={no1} onChange={(e) => setNo1(e.target.value)}/>

                    No2:<input type="number" value={no2} onChange={(e) => setNo2(e.target.value)} />
                </div>

                <div style={{ marginTop: '15px' }}>
                    <button type="button" onClick={handleAdd}>Addition</button><br></br>
                    <button type="button" onClick={handleSub}>Sub</button>
                    <button type="button" onClick={handleMul}>Mul</button>
                </div>

                <div style={{ marginTop: '15px' }}>
                    Result:<input type="text" value={result}/>
                </div>
            </form>
        </div>
    )
}