import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts"

function BalanceChart({transactions}){

 const data = transactions.map(t=>({
  date:t.date,
  amount:t.amount
 }))

 return(

  <div className="chart">

   <h3>Balance Trend</h3>

   <ResponsiveContainer width="100%" height={250}>

    <LineChart data={data}>

     <XAxis dataKey="date"/>
     <YAxis/>
     <Tooltip/>

     <Line
      type="monotone"
      dataKey="amount"
      stroke="#4f46e5"
     />

    </LineChart>

   </ResponsiveContainer>

  </div>

 )

}

export default BalanceChart