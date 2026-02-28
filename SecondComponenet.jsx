let demo=()=>{
    return alert("demo function");
}
function SecondComponent() {
//     The class attribute is a much used attribute in HTML, 
// but since JSX is rendered as JavaScript, and the class keyword is a reserved word in JavaScript,
//  you are not allowed to use it in JSX.
// JSX solved this by using className instead. 
// When JSX is rendered, it translates className attributes into class attributes.
// camelCase Event Attributes
// Event attributes in JSX are written in camelCase.
// The styles are stored in an object.
// Style properties are written in camelCase, e.g. fontSize, instead of font-size.
// This is an important difference between HTML and JSX.
let obj={color:"red",backgroundColor:"yellow",fontSize:"20px"};
    return (    
        <>
      <h1 className="hii" style={obj}>secondComponenet</h1>
      <button onClick={demo}>click me</button>
        </>
    )
}
    export default SecondComponent