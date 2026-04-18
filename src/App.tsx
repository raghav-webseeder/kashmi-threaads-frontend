import { Hero } from './components/kashmi/Hero'
import { Navbar } from './components/kashmi/Navbar'
import { Collections } from './components/kashmi/Collections'
import { Lookbook } from './components/kashmi/Lookbook'
import { Story } from './components/kashmi/Story'
import { Marquee } from './components/kashmi/Marquee'
import { Footer } from './components/kashmi/Footer'

export default function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <Marquee />
            <Collections />
            <Lookbook />
            <Story />
            <Footer />
        </>
    )
}