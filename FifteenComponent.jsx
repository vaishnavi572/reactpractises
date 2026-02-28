import { useState } from "react";
function FourteenComponent() {
    //checkboxes in react are controlled using checked attribute intead of value attribute
    //if checked become true then we can add the name of the checkbox in the array and if it become false then we can remove the name of the checkbox from the array
    const [form,setForm]=useState([])//we can use array to store the name of the checkbox which are checked the current state of the form is
    //  empty array because no checkbox is checked when we first render the component
    const[gender,SetGender]=useState()
    const handlechange=(e)=>{
        const name=e.target.name;
        const isChecked=e.target.checked;
        if(isChecked){
            setForm([...form,name])
        }
        else{
            setForm(form.filter((item)=>item!==name))//we uncheck the checkbox if user doesnot choose that checkbox
        }
    }
    const handleGenderChange=(e)=>{
        SetGender(e.target.value)
    }
    return(
        <>
         <form>
            <label>Eligible</label>
            <label>Yes:</label>
            <input type="checkbox"
            name="yes"
            onChange={handlechange}
    ></input>
    <label>No</label>
            <input type="checkbox"
            name="no"
            onChange={handlechange}
    ></input>
{/* //     radio buttons are typically used in groups where only one option can be selected.
// All radio buttons in a group should share the same name attribute.
// You control radio buttons based on whether the radio button's value matches the selected value in your state. */}
    <label>gender</label>
     <label>yes</label>
    <input type="radio" name="female"  value="female"checked={gender==="female"} onChange={handleGenderChange}></input>
    <label>no</label>
    <input type="radio" name="male" value="male" checked={gender==="male"} onChange={handleGenderChange}></input>
         </form>
        </>
    )
}
export default FourteenComponent;