import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './style.css'

const rootElement = document.querySelector<HTMLDivElement>('#app')

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(App),
    ),
  )
}

