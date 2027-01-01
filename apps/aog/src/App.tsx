import { Routes, Route, Navigate } from 'react-router-dom'

import NewHome from './pages/NewHome'

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<NewHome />} />
                <Route path="/about" element={<Navigate to="/#svc" replace />} />
                <Route path="/portfolio" element={<Navigate to="/#works" replace />} />
                <Route path="/contact" element={<Navigate to="/#contact" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    )
}
