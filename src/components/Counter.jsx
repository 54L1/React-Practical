import {useState} from 'react';
function Counter(){
    const [count,setCount] = useState(0);
    return(
        <>
        <h1>Count : {count}</h1>
        <button onClick={()=> {
            if(count < 20){
                setCount(prev => prev + 1);
            }
        }}>Increase</button>
        <button onClick={() => {
            if(count + 5 <=  20){
                setCount(prev => prev + 5)
            }
        }}>Increase By 5</button>
        <button onClick={()=> setCount(0)}>Reset</button>
        </>
        );
}
export default Counter;