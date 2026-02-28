
function sample(a){
    return "sample function"+a;
}
function FirstComponent(){//react uses independent and reusable bits of code know as components to build larger applications.
//  A component is a JavaScript function that returns a React element (which is a description of what you want to see on the screen). 
// The component name should start with a capital letter.
//there are 2 types of components in react
//1.Functional components
//2.Class components -traditional way of writing components but now we use functional components more often because of hooks
// class Car extends React.Component {
//   render() {
//     return <h2>Hi, I am a Car!</h2>;
//   }
// }
// Comments in JSX
// Comments in JSX are written with {/* */}
let obj={name:"golla",age:22};

const a=10;
    return(
        <>
        <h1>First Component {a}</h1> 
        {/* js variables */}
        <h2>{sample("hello")}</h2>
        {/* //the js fumction calls are declared inside the curly braces */}
        <h3>hello {obj.name} age {obj.age}</h3>
        {/* the js objects are declared in this way */}
        </>
    )
}


export default  FirstComponent