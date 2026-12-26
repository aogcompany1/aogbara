import { Routes, Route, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

import NewHome from './pages/NewHome'

export default function App() {
    return (
        <>
            <Helmet>
                <title>A.O.G COMPANY | 경호 · 경비 · 수행 · 발렛 · 드라이버 · 의전 · 행사</title>
                <meta
                    name="description"
                    content="A.O.G COMPANY는 서울경찰청 허가(제4915호) 경비업 법인입니다. 경호, 경비, 의전·수행, 행사, 발렛, 드라이버. 문의 02-6951-3636"
                />
            </Helmet>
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
