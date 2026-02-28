import { useState } from "react";
function TwethComponent() {
    //usestate -updating the objects and arrays
    const[car,SetCar]=useState({
        color:"red",
        brand:"hundai",
        wheels:4
    })
    const updatecar=()=>{//updating the entire object
        SetCar({
            color:"blue",
            brand:"hundai",
            wheels:4
        }
        )
    }
    const updatecarcolor=()=>{//keeping the other properties of the object same and updating only the color property by using the spread operator
        SetCar((prevcar)=>{
             return {...prevcar,color:"blue"}
     } )
    return (
        <div>
            <h1>Tweth Component</h1>
            <h2>car details color of the car is {car.color} brand of the car is{car.brand} wheels of the car is {car.wheels}</h2>
            <button onClick={updatecar}>update car</button>
            <button onClick={updatecarcolor}>update car color</button>

        </div>
    )
}
}
export default TwethComponent;