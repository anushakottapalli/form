import React from 'react'
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useNavigate} from 'react-router-dom';
function Login() {
    const[email,setemail] = useState("");
    const[password,setpassword] = useState("");

    let navigate=useNavigate();

    function handleSubmit(event){
        event.preventDefault();
        //valadations
        if(email==="" || password===""){
            alert("please fill all the details");
            return;
        }
        let obj={
            email,
            password
        }
        console.log(obj);
        alert("login successfull!!!!!");
        // redirect Home
        navigate("/")
        setemail("");
        setpassword("");
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter email" value={email} onChange={(event)=>setemail(event.target.value)} value={email}/>
        <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setpassword(event.target.value)} value={password}/>
        <button className='btn'>Login</button>
      </form>
    </div>
  )
}

export default Login
