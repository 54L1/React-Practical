import {useState} from 'react';
function Form (){
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState("");
    
    function handleSubmit(event){
        event.preventDefault();
        setError("")

        if(name.trim() === ""){
            setError("Name Required...");
        }
        else if(email.trim() === ""){
            setError("Email Required...");
        }
        else if(password.trim() === "" || password.length < 8){
            setError("Password Required/ Password Must Be Above 8 Characters");
        }
        else{
            alert("Form Submitted...");
            setName("");
            setEmail("");
            setPassword("");
        }
    }
    return (
        <form onSubmit = {handleSubmit}>
            <input type = "text"
            placeholder = "Enter Your Name..."
            value = {name}
            onChange={(event) => setName(event.target.value)} />

            <input type = "email"
            placeholder = "Enter Your Email..."
            value = {email}
            onChange = {(event) => setEmail(event.target.value)}  />

            <input type = "password"
            placeholder = "Enter Your Password"
            value = {password}
            onChange = {(event) => setPassword(event.target.value)} />

            <button type = "submit" >Submit</button>

            <p>{name}</p>
            <p> {error} </p>
            
        </form>
    );
}
export default Form;