import { useEffect } from 'react'
import markup from './newhome.html?raw'
import init from './newhome-init.js'
import '../styles/newhome.css'

export default function NewHome() {
    useEffect(() => {
        init()
    }, [])
    return <div className="aog-new" dangerouslySetInnerHTML={{ __html: markup }} />
}
