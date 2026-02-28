import { useState } from "react";
function FourteenComponent() {
    const [formdata,setFormdata]=useState({
        name:"",
        email:"",
        text:"",
        reating:""
    })//handling multiple form elements using the usestate hook
    const handlechanger1=(e)=>{
        setFormdata((prevdata)=>({...prevdata,[e.target.name]:e.target.value
     }))
    }
    const handlesubmit=(e)=>{
        e.preventDefault()//preventing the default behavior of the form which is to refresh the page on submit
        alert(`hii ${formdata.name} your email is ${formdata.email} and your comments are ${formdata.text} and your rating is ${formdata.rating}`)//displaying the form data in an alert box on submit
    }//onSubmit event is used to handle the form submission and prevent
    //  the default behavior of the form which is to refresh the page on
    //  submit and we are displaying the form data in an alert box on submit and onChange event 
    // is used to handle the changes in the input fields and update the form data in the state and we are using the name attribute of the input fields to identify which input field is being changed and update the corresponding property in the form data object in the state and we are using the spread operator to keep the other properties of the object same and updating only the name or email property based on the input field that is being changed
   
//e.target.name is used to access the name attribute of the input field and e.target.value
//  is used to access the value of the input field and we are using the spread operator to keep the other properties of the object same and updating only the name or email property based on the input field that is being changed
    return(
        <>
        <form onSubmit={handlesubmit}>
            <label>name</label>
            <input type="text" name="name" value={formdata.name} placeholder="eneter the name" onChange={handlechanger1}></input>
            <label>email</label>
            <input type="text" name="email" value={formdata.email} placeholder="eneter the email"onChange={handlechanger1}></input>
             <label>comments</label>
            <textarea name="text" value={formdata.text} placeholder="enter your comments" onChange={handlechanger1}></textarea>
             <label>rating</label>
            <select value={formdata.reating} name="rating" onChange={handlechanger1}>
                <option value="good">good</option>
                <option value="better">better</option>
                <option value="excelent">excelent</option>
            </select>
            <button type="submit">submit</button>
        </form>
        </>
    )
}
export default FourteenComponent;