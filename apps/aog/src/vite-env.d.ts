/// <reference types="vite/client" />

declare module '*.css' {
    const content: string
    export default content
}

declare module '*.png' {
    const src: string
    export default src
}

declare module '*.jpg' {
    const src: string
    export default src
}

declare module '*.jpeg' {
    const src: string
    export default src
}

declare module '*.svg' {
    const src: string
    export default src
}

declare module '*.html?raw' {
    const content: string
    export default content
}

declare module './newhome-init.js' {
    const init: () => void
    export default init
}
