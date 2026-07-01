import { useState } from 'react'

export default function UserInput({ userInput, onChange }) {

    return <section id="user-input">
        <div className="input-group">
            <p>
                <label>Initial Investment</label>
                   <input type="number" value={userInput.initialInvestment} onChange ={(event) => onChange(event.target.value, 'initialInvestment')} required />
            </p>
            <p>
                <label>Annual Interest Rate</label>
                   <input type="number" value={userInput.annualInvestment} onChange ={(event) => onChange(event.target.value, 'annualInvestment')} required />
            </p>
        </div>
         <div className="input-group">
            <p>
                <label>Expected Return</label>
                   <input type="number" value={userInput.expectedReturn} onChange ={(event) => onChange(event.target.value, 'expectedReturn')} required />
            </p>
            <p>
                <label>Investment Duration</label>
                   <input type="number" value={userInput.duration} onChange ={(event) => onChange(event.target.value, 'duration')} required />
            </p>
        </div>
    </section>

}