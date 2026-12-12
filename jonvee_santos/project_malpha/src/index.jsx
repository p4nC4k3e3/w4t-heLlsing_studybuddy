/* @refresh reload */
import { render } from '@solidjs/web'
import './index.css'
import Dashboard from './Dashboard/Components/Dash.jsx'

const root = document.getElementById('root')

render(() => <Dashboard />, root)

