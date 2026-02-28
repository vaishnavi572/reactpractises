function SixthComponent(props){
    //arrays are passed as argumends in this way
    return(
        <div>
            <h1>This is Sixth Component</h1>
            <h1>{props.arr[0]}this is my favorte subject then this{props.arr[1]}</h1>
        </div>
    )
}
export default SixthComponent;