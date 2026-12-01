import React, { useEffect, useMemo, useState } from 'react'
import ChildComponent from './ChildComponent.jsx'

function ParentComponent() {
  const [number, setNumber] = useState('0')
  const [message, setMessage] = useState('Adjust the input to start counting.')
  const [theme, setTheme] = useState('light')

  const currentNumber =
    number === '' || !Number.isFinite(Number(number)) ? 0 : Number(number)

  useEffect(() => {
    setMessage(`Number changed to ${currentNumber}`)
  }, [currentNumber])

  const doubleNumber = useMemo(() => currentNumber * 2, [currentNumber])

  function handleNumberChange(event) {
    setNumber(event.target.value)
  }

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <main className="app-shell" data-theme={theme}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <div className="dashboard">
        <header className="topbar">
          <a className="brand" href="#" aria-label="Counter Studio home">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>counter<span className="brand-light">studio</span></span>
          </a>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <span className="theme-icon" aria-hidden="true">
              {theme === 'light' ? '☾' : '☀'}
            </span>
            <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>
        </header>

        <section className="intro" aria-labelledby="page-title">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR DAILY DOSE OF CLARITY</p>
            <h1 id="page-title">Counter <span>Studio</span></h1>
            <p className="intro-description">
              A little space to explore numbers, one thoughtful step at a time.
            </p>
          </div>
          <div className="intro-note">
            <span className="note-sparkle" aria-hidden="true">✳</span>
            <span>Simple things, beautifully counted.</span>
          </div>
        </section>

        <section className="counter-card" aria-labelledby="counter-heading">
          <div className="counter-main">
            <div className="counter-label">
              <span className="counter-label-icon" aria-hidden="true">#</span>
              <h2 id="counter-heading">Your number</h2>
            </div>
            <output className="hero-number" aria-live="polite">{currentNumber}</output>
            <p className="counter-caption">Every number has a story. What’s yours?</p>
          </div>

          <div className="counter-divider" aria-hidden="true" />

          <div className="counter-control">
            <label htmlFor="number-input">Enter a number</label>
            <div className="input-wrap">
              <span className="input-prefix" aria-hidden="true">#</span>
              <input
                id="number-input"
                name="number"
                type="number"
                value={number}
                onChange={handleNumberChange}
                placeholder="Type a number"
                step="any"
              />
            </div>
            <p className="input-hint">Try any whole number or decimal.</p>
            <div className="live-message" aria-live="polite">
              <span className="live-dot" aria-hidden="true" />
              {message}
            </div>
          </div>
        </section>

        <section className="outputs-section" aria-labelledby="outputs-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">UNDER THE HOOD</p>
              <h2 id="outputs-heading">Component outputs</h2>
            </div>
            <span className="section-caption">Live, in sync with your input</span>
          </div>

          <div className="output-grid">
            <article className="output-card parent-card">
              <div className="card-heading">
                <span className="card-icon parent-icon" aria-hidden="true">P</span>
                <div>
                  <p className="card-overline">STATE &amp; LOGIC</p>
                  <h3>Parent Component</h3>
                </div>
                <span className="component-badge">PARENT</span>
              </div>
              <div className="metrics">
                <div className="metric">
                  <span className="metric-label">Number</span>
                  <strong>{currentNumber}</strong>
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

            <ChildComponent
              number={currentNumber}
              doubleNumber={doubleNumber}
              message={message}
            />
          </div>
        </section>

        <footer className="footer">
          <span>Made for curious minds.</span>
          <span className="footer-separator" aria-hidden="true">·</span>
          <span>Powered by React</span>
        </footer>
      </div>
    </main>
  )
}

export default ParentComponent
