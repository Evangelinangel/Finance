import { useState } from "react"

function TransactionTable({ transactions, role, setTransactions }) {

 const [search,setSearch] = useState("")
 const [filter,setFilter] = useState("all")
 const [sort,setSort] = useState("date")

 const filteredTransactions = transactions
  .filter((t)=>{
   const searchMatch = t.category
    .toLowerCase()
    .includes(search.toLowerCase())

   const filterMatch =
    filter === "all" || t.type === filter

   return searchMatch && filterMatch
  })
  .sort((a,b)=>{
   if(sort === "amount"){
    return b.amount - a.amount
   }
   return new Date(b.date) - new Date(a.date)
  })

const addTransaction = () => {

 const newTransaction = {
  date: "2026-04-06",
  category: "Freelance",
  type: "income",
  amount: 3000
 }

 setTransactions([...transactions,newTransaction])

}

 const deleteTransaction = (index) => {

  const updated = transactions.filter((_,i)=> i !== index)

  setTransactions(updated)
 }

 const editTransaction = (index) => {

  const updated = [...transactions]

  updated[index].amount = prompt(
   "Enter new amount",
   updated[index].amount
  )

  setTransactions(updated)
 }

 return(

  <div className="transactions">

   <h2>Transactions</h2>

   {}

   {role === "admin" && (
    <button onClick={addTransaction}>
     + Add Transaction
    </button>
   )}

   <div className="transaction-controls">

    <input
     type="text"
     placeholder="Search category..."
     value={search}
     onChange={(e)=>setSearch(e.target.value)}
    />

    <select onChange={(e)=>setFilter(e.target.value)}>
     <option value="all">All</option>
     <option value="income">Income</option>
     <option value="expense">Expense</option>
    </select>

    <select onChange={(e)=>setSort(e.target.value)}>
     <option value="date">Sort by Date</option>
     <option value="amount">Sort by Amount</option>
    </select>

   </div>

   <table>

    <thead>
     <tr>
      <th>Date</th>
      <th>Category</th>
      <th>Type</th>
      <th>Amount</th>

      {}
      {role === "admin" && <th>Actions</th>}

     </tr>
    </thead>

    <tbody>

     {filteredTransactions.map((t,index)=>(
      <tr key={index}>

       <td>{t.date}</td>
       <td>{t.category}</td>
       <td>{t.type}</td>
       <td>₹{t.amount}</td>

      {}

       {role === "admin" && (

        <td>

         <button onClick={()=>editTransaction(index)}>
          Edit
         </button>

         <button
          onClick={()=>deleteTransaction(index)}
         >
          Delete
         </button>

        </td>

       )}

      </tr>
     ))}

    </tbody>

   </table>

  </div>

 )

}

export default TransactionTable