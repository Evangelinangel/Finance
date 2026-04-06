function SummaryCards({transactions}){

 const income = transactions
  .filter(t=>t.type==="income")
  .reduce((a,b)=>a+Number(b.amount),0)

 const expenses = transactions
  .filter(t=>t.type==="expense")
  .reduce((a,b)=>a+Number(b.amount),0)

 const balance = income-expenses

 return(

  <div className="cards">

   <div className="card">
    <h3>Balance</h3>
    <p>₹{balance}</p>
   </div>

   <div className="card">
    <h3>Income</h3>
    <p>₹{income}</p>
   </div>

   <div className="card">
    <h3>Expenses</h3>
    <p>₹{expenses}</p>
   </div>

  </div>

 )

}

export default SummaryCards