function FourthComponent(props) {
//  Props are arguments passed into React components.
// Props are passed to components via HTML attributes.
// props stands for properties.
//can call multile times with different values of props
//the variables and objects are sent but they are enclosed with curly brackets
    return(
   <h1>my car is {props.name} and its color is{props.color} having {props.wheels} wheels</h1>
   
    )
}
export default FourthComponent;