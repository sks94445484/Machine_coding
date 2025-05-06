import React from 'react'
import "./Button.css"

const Button = ({ onChange, children}) => {
  return (
    <div
        onChange={onChange}
        className={`button`}
    >{children}</div>
  )
}

export default Button