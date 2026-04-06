import {PieChart,Pie,Cell,Tooltip} from "recharts"

function CategoryChart({transactions}){

 const expenses = transactions.filter(t=>t.type==="expense")

 const categories={}

 expenses.forEach(t=>{
  categories[t.category]=(categories[t.category]||0)+t.amount
 })

 const data = Object.keys(categories).map(key=>({
  name:key,
  value:categories[key]
 }))

 const colors=["#4f46e5","#06b6d4","#f97316","#10b981"]

 return(

  <div className="chart">

   <h3>Spending Breakdown</h3>

   <PieChart width={300} height={250}>

    <Pie
     data={data}
     dataKey="value"
     nameKey="name"
     outerRadius={80}
    >

     {data.map((entry,index)=>(
      <Cell key={index} fill={colors[index % colors.length]}/>
     ))}

    </Pie>

    <Tooltip/>

   </PieChart>

  </div>

 )

}

export default CategoryChart