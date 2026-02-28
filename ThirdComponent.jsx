function ThirdComponent() {
    //destructuring in jsx
    //destructuring is a convenient way of extracting multiple values from data stored in objects and arrays.
    let array=[1,2,3];
    let[x,y,z]=array
    let obj={name:"vyshu",age:12};
    let{name,age}=obj;
    let a=9;
    let b=0;
    if(a>b){
        b="hello";
    }
    return(
         <>
         <h1>third component</h1>
         <h2>{b}</h2>
         {/* the if statements in jsx */}
         <h2>{10>5?"grater":"smaller"}</h2>
         {/* ternary operator */}
         <h2>{x}</h2>
            <h2>{y}</h2>
            <h2>{z}</h2>
         <h2>{name}</h2>
         <h2>{age}</h2>
         
         </>
    )
}
export default ThirdComponent