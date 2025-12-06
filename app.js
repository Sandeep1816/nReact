    import React from "react"
    import ReactDOM from 'react-dom/client'
    import Headder from "./src/components/Headder"
import ResCard from "./src/components/ResCard"
import Body from "./src/components/Body"
    
    const headding = React.createElement("h1", {id:"headding"}, "welcome to react ")






    const Footer = ()=>{
        return(
            <>
            </>
        )
    }

    const RootLayout = ()=>{
        return(
            <>
            <Headder />
            <Body />


            
            </>
    
        )
        
    }
    const root = ReactDOM.createRoot(document.getElementById("root"))
    root.render(<RootLayout />)