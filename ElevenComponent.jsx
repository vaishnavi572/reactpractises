import { use } from "react";
import { useState } from "react";
function ElevenComponent() {
    //react hooks-“Hooks are special types of functions that allow
    //  functional components to access React features such as useState and useEffect
    //in traditional way using class componenets its is very difficult to manage state and lifecycle
    //  methods but with the help of hooks we can easily manage state and lifecycle methods in functional components
    // Hooks allow functions to have access to state and other React features without using classes.
    //usesate ia hook that allows us to manage the state in functional components.
    //  It returns an array with two elements: the current state value and a function to update that state.
    const[color,setColor]=useState("red");//intialize the state with "red"
    const handlecolor=()=>{//we are destructuring the array returned by useState to get 
    // the current state value and the function to update it
        setColor("blue");//update the state to "blue"
    }

    return (
        <div>
            <h1>Eleven Component</h1>
            <h2 style={{color:color}}>This text will change {color}</h2>
            {/* here color is the state variable that holds the current color value */}
            <button onDoubleClick={handlecolor}>change color</button>
        </div>
    )
}
export default ElevenComponent;
// Here we are using the useState Hook to keep track of the application state.
// State generally refers to application data or properties that need to be tracked.
//rules of hooks
//1. Hooks can only be called inside functional components or custom hooks, not in regular  class fcomponents.
//2. Hooks must be called at the top level of a component, not inside loops, conditions, or nested functions.
//3. Hooks must be called in the same order in every render, which is why they should not be called conditionally.