import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RedisPlay } from './redisplay/RedisPlay'
import './styles.css'

createRoot(document.getElementById('root')!).render(<StrictMode><RedisPlay /></StrictMode>)
