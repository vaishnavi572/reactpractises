function SeventhComponent(props){
    let {color,brand,quality=5}=props;
    //we can also use props instead of destructuring
    //we can limit the number of props by using destructuring
    //the property we want to use we can directly use it by destructuring by enclosing it in curly braces
//     Default Values
// With Destructuring, you can set default values for props.
// If a property has no value, the default value will be used.
    return(
        <div>
            <h1>This is Seventh Component</h1>
            <h1>i wore{color}dress withe {brand}brand with quality {quality}</h1>
        </div>
    )
}
export default SeventhComponent;
//we can also use rest operator to get the remaining props in an object
// function Car({color, brand, ...rest}) {
//   return (
//     <h2>My {brand} {rest.model} is {color}!</h2>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Car brand="Ford" model="Mustang" color="red" year={1969} />
// );