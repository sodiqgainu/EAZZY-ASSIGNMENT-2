import React from 'react'

const Button = ({children, className}) => {
  return (
    <div className={`bg-black  text-white inline-block p-2 ${className}`}>
         <h2>{children}</h2>
    </div>
  )
}

export default Button