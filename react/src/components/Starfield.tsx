import React from 'react'

const Starfield: React.FC = () => {
  return (
    <div className="starfield" aria-hidden="true">
      <div className="stars stars-tiny" />
      <div className="stars stars-small" />
      <div className="stars stars-medium" />
      <div className="stars stars-large" />
      <div className="stars stars-bright" />
    </div>
  )
}

export default Starfield
