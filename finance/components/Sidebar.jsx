function Sidebar({ setActivePage }) {

  return (

    <div className="sidebar">

      <h2>Finance</h2>

      <ul>
        <li onClick={() => setActivePage("dashboard")}>Dashboard</li>
        <li onClick={() => setActivePage("transactions")}>Transactions</li>
        <li onClick={() => setActivePage("insights")}>Insights</li>
      </ul>

    </div>

  )

}

export default Sidebar