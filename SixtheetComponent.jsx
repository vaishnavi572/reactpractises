import React from 'react'
import "./styling.css"; //usind css stylesheets
// 1.in react css styling can be done in  3 Ways.
// inline styling using style attribute and enclose withe 2 curly bracets because we use object to style it
// or storing the object in a varible
// 2.css stylesheets styling-it can be done by creating a sepearete file with .css extentiom and importing it
// 3.creating css modules which is most prefered way of styling
// The CSS inside a module is available only for the component that imported it,
//  and you do not have to worry about name conflicts.
const SixtheetComponent = () => {
    const styles={
    color:"red",
    backgroundColor:"black",
}
  return (
    <>
    <div style={{color:"red",backgroundColor:"yellow"}}>hello</div> 
    <h1 style={styles}>hello everyone</h1>
    <h2>hii</h2>
    </>
    
    
  )
}

export default SixtheetComponent