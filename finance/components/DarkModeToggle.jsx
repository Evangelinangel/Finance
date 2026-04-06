import { useEffect, useState } from "react"

function DarkModeToggle() {

  const [dark,setDark] = useState(false)

  useEffect(()=>{

    const saved = localStorage.getItem("darkMode")

    if(saved === "true"){
      setDark(true)
      document.body.classList.add("dark")
    }

  },[])

  const toggleDark = () => {

    const newMode = !dark
    setDark(newMode)

    localStorage.setItem("darkMode", newMode)

    if(newMode){
      document.body.classList.add("dark")
    }else{
      document.body.classList.remove("dark")
    }

  }

  return(

    <button className="dark-toggle" onClick={toggleDark}>
      {dark ? "☀" : "🌙"}
    </button>

  )

}

export default DarkModeToggle