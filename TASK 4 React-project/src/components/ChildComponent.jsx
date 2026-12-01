import React from 'react'

function ChildComponent({ number, doubleNumber, message }) {
  return (
    <article className="output-card child-card">
      <div className="card-heading">
        <span className="card-icon child-icon" aria-hidden="true">C</span>
        <div>
          <p className="card-overline">RECEIVED VIA PROPS</p>
          <h3>Child Component</h3>
        </div>
        <span className="component-badge">CHILD</span>
      </div>
      <div className="metrics">
        <div className="metric">
          <span className="metric-label">Number from parent</span>
          <strong>{number}</strong>
        </div>
        <div className="metric">
          <span className="metric-label">Double number</span>
          <strong>{doubleNumber}</strong>
        </div>
      </div>
      <div className="message-row">
        <span className="message-icon" aria-hidden="true">↳</span>
        <span>{message}</span>
      </div>
    </article>
  )
}

export default ChildComponent
