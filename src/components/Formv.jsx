import {useState} from 'react';

function Form(){
    const [name,setName] = useState("");
    const [error,setError] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    function handleSubmit(event){
        event.preventDefault();
        setError("");

        if(name === ""){
    
            setError("Name is Required...");
        }
        else if(email === ""){
            setError("Email is Required...");
        }
        else if(password === "" || password.length < 8){
            setError("Password is Required/Must be 8 characters");
        }
        else{
            alert("Form Submitted");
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
            onChange = {(event) => setName(event.target.value)} />

            <input type = "email"
            placeholder = "Enter Your Email..."
            value = {email}
            onChange = {(event) => setEmail(event.target.value)} />

            <input type = "password"
            placeholder = "Enter Your Password..."
            value = {password}
            onChange = {(event) => setPassword(event.target.value)} />

            <button type = "submit">Submit</button>
            <p>{error}</p>
            <h1 style={{color : "red"}}>{name}</h1>
        </form>
    );
}
export default Form;