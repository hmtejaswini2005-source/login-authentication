import {useState} from "react";
import "./style.css";


function App(){

const [isLogin,setIsLogin]=useState(true);

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const [logged,setLogged]=useState(false);


function submit(){

if(isLogin){

let savedUser=JSON.parse(localStorage.getItem("user"));

if(savedUser && 
savedUser.email===email &&
savedUser.password===password){

setLogged(true);

}
else{

alert("Invalid email or password");

}

}

else{


localStorage.setItem(
"user",
JSON.stringify({
name,
email,
password
})
);


alert("Registration Successful");

setIsLogin(true);

}


}



if(logged){

return(

<div className="dashboard">

<h1>Welcome 🎉</h1>

<h2>{email}</h2>

<p>You are successfully authenticated.</p>


<button onClick={()=>setLogged(false)}>
Logout
</button>


</div>

)

}



return(

<div className="page">


<div className="auth-box">


<h1>
{isLogin?"Login":"Create Account"}
</h1>


<p className="subtitle">
Secure Authentication System
</p>



{

!isLogin &&

<input
type="text"
placeholder="Full Name"
onChange={(e)=>setName(e.target.value)}
/>

}



<input

type="email"

placeholder="Email Address"

onChange={(e)=>setEmail(e.target.value)}

/>



<input

type="password"

placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>



<button onClick={submit}>

{isLogin?"Login":"Register"}

</button>



<p>

{isLogin?
"Don't have an account?":
"Already have an account?"}


<span onClick={()=>setIsLogin(!isLogin)}>

{isLogin?" Register":" Login"}

</span>


</p>



</div>


</div>


)

}


export default App;