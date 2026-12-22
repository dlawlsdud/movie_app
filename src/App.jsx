// import Home from './routes/Home'
import './App.css'
import { HashRouter, Routes, Route } from 'react-router'
import About from './routes/About'

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/about" element={<About />} />
            </Routes>
        </HashRouter>
    )
}

export default App