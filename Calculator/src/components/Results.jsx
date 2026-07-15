import { calculateInvestmentResults, formatter } from '../util/investment.jsx'



export default function Results({ userInput }) {
    const results = calculateInvestmentResults(userInput);
        if(results.length === 0) {
        return <p className="center">No results to display</p>
    }
    const initialInvestment = results[0].valueEndOfYear - results[0].interest - results[0].annualInvestment;

    console.log(results);
   
    return <table id="result">
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment value</th>
                <th>Interest (Year)</th>
                <th> Total interest</th>
                <th>Invested Capital</th>
            </tr>
            </thead>
            <tbody>
                {results.map((yearData) => {
                 const   totalInterest = yearData.valueEndOfYear - yearData.annualInvestment * yearData.year -initialInvestment;
                 const TotalAmountInvested = yearData.valueEndOfYear - totalInterest;
                    return <tr key={yearData.year}>
                        <td>{yearData.year}</td>
                        <td>{formatter.format(yearData.valueEndOfYear)}</td>
                        <td>{formatter.format(yearData.interest)}</td>
                        <td>{formatter.format(totalInterest)}</td>
                        <td>{formatter.format(TotalAmountInvested)}</td>
                    </tr>
                })}
            </tbody>
            </table>

}