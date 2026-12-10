import {useState} from 'react';


function Color(){
    const [color,setColor] = useState(false);
    return (
        <div>
            <h1 style={{color : color? "green" : "red"}}>
                Color Change
            </h1>
            <button onClick={()=> setColor(!color)}>
                Change Color
            </button>
        </div>
    );
}
export default Color;