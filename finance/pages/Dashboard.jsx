import { useState, useEffect } from "react"
import Sidebar from "../components/Sidebar"
import SummaryCards from "../components/SummaryCards"
import BalanceChart from "../components/BalanceChart"
import CategoryChart from "../components/CategoryChart"
import TransactionTable from "../components/TransactionTable"
import RoleSwitcher from "../components/RoleSwitcher"
import Insights from "../components/Insights"
import mockData from "../data/mockData"
import DarkModeToggle from "../components/DarkModeToggle"

function Dashboard(){

 const [transactions,setTransactions] = useState(mockData)
 const [role,setRole] = useState("viewer")
 const [activePage,setActivePage] = useState("dashboard")

 useEffect(() => {

  const saved = localStorage.getItem("transactions")

  if (saved && JSON.parse(saved).length > 0) {
    setTransactions(JSON.parse(saved))
  } else {
    setTransactions(mockData)
  }

 }, [])

 useEffect(()=>{
  localStorage.setItem("transactions",JSON.stringify(transactions))
 },[transactions])

 return(

  <div className="layout">

   <Sidebar setActivePage={setActivePage}/>

   <div className="content">

    <DarkModeToggle/>

    {activePage === "dashboard" && (
      <>
        <h1>Finance Dashboard</h1>

        <RoleSwitcher role={role} setRole={setRole}/>

        <SummaryCards transactions={transactions}/>

        <div className="charts">
          <BalanceChart transactions={transactions}/>
          <CategoryChart transactions={transactions}/>
        </div>
      </>
    )}

    {activePage === "transactions" && (
      <TransactionTable
        transactions={transactions}
        role={role}
        setTransactions={setTransactions}
      />
    )}

    {activePage === "insights" && (
      <Insights transactions={transactions}/>
    )}

   </div>

  </div>

 )

}

export default Dashboard