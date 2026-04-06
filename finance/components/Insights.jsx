function Insights({transactions}){

 const expenses=transactions.filter(t=>t.type==="expense")

 const categories={}

 expenses.forEach(t=>{
  categories[t.category]=(categories[t.category]||0)+t.amount
 })

 let max=0
 let highest=""

 for(let cat in categories){

  if(categories[cat]>max){
   max=categories[cat]
   highest=cat
  }

 }

 return(

  <div className="insights">

   <h2>Insights</h2>

   <p>Highest spending category: {highest}</p>

   <p>Total expense transactions: {expenses.length}</p>

   <p>Track spending regularly to maintain balance.</p>

  </div>

 )

}

export default Insights