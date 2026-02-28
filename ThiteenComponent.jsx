import { useState } from "react";
function ThirteenComponent() {
    //generally in html forms elements control their own values and keep track of them
//     n React, the value of the form element is kept in the component's state property and 
//in react forms are handled in 2 ways one is contrlled componens and another is uncontrolled
//in controlled components we control the sate of input it user types everything will be tracked using usestate function
// updated only with the setState() function.
// In other words; React provides a way to manage form data through component state, leading to what are known as "controlled components."
const [name,SetName]=useState();
    const handler=(e)=>{//e means event object which is passed to event handlers in react
        SetName(e.target.value)//e.target will give us the element that triggered the event and value will give us the current value of that element which is input in this case
    }
  return (
    <div>
      <h1>This is the Thirteen Component</h1>
      <form>
        <label>name</label>
        <input type="text" value={name} name="name" onChange={handler} placeholder="eneter your name"/>
        <p>my name is {name}</p>
      </form>
    </div>
  );
}
// useState("") → stores input value
// value={name} → input value comes from state
// onChange → updates state when user types
// e.preventDefault() → stops page reload
// 👉 This is how React forms are usually written.
export default ThirteenComponent;