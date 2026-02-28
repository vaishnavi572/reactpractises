function FifthComponent(props){
    //we can pas the objects as props and we can also pass the arrays as props
    //
    return(
        <>
        <h1>this is my fifth component</h1>
        <h2>my name is{props.obj.name}and my age is{props.obj.age}i am {props.obj.height}tall</h2>
        </>
    )
}
export default FifthComponent;
// The component treats objects like objects, and you can use the dot notation to access the properties.