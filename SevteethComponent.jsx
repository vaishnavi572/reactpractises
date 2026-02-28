import React from 'react'
import styles from './style.module.css'
//css modules CSS Modules let you write CSS that is scoped locally to a specific component.
// This prevents CSS class name conflicts and makes your styles more maintainable.


const SevteethComponent = () => {
  return (
    <div>
      <button className= {styles.button}>hello</button>
    </div>
  )
}

export default SevteethComponent