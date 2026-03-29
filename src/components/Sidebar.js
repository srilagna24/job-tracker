import { Link } from "react-router-dom";

function Sidebar(){

return(

<div style={{
width:"220px",
height:"100vh",
background:"#0F172A",
color:"white",
padding:"30px 20px",
position:"fixed",
left:"0",
top:"0"
}}>

<h2 style={{
marginBottom:"40px",
fontWeight:"700"
}}>
JobTracker
</h2>

<div style={{
display:"flex",
flexDirection:"column",
gap:"20px"
}}>

<Link
to="/dashboard"
style={{color:"white",textDecoration:"none"}}
>
Dashboard
</Link>

<Link
to="/add"
style={{color:"white",textDecoration:"none"}}
>
Add Application
</Link>

<button
style={{
marginTop:"20px",
background:"#3B82F6",
border:"none",
color:"white",
padding:"8px",
borderRadius:"6px",
cursor:"pointer"
}}
>
Logout
</button>

</div>

</div>

)

}

export default Sidebar
