function EiarthComponent() {
    //events are same like dom events but only difference is the events are in camelcase and
    //  we have to pass the function as a reference not as a function call
    //in dom we write onclick but in react we have to write onClick and in dom we write onclick="shoot()"
    //  but in react we have to write onClick={shoot}
    //events objects are passed as a parameter to the event handler function and we can access
    //  the properties of the event object to get more information about the event
    function shoot(){
        alert("this is shoot function")
    }
    function event(a){
        alert(a)
    }
    function eventhandler(a,b){
        alert(b.type);
    }
    return (        
        <div>
            <h1>This is Eiarth Component</h1>
            <button onClick={shoot}>shootme</button>
            <button onMouseOver={()=>event("this is mouseover event")}>mouseover</button>
            <button onClick={(eve)=>eventhandler("hello",eve)}>clickme</button>

        </div>
    )
}
export default EiarthComponent