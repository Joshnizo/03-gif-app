import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'

import './index.css'
import { GifApp } from './GifApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GifApp />
  </StrictMode>,
)
