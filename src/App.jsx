import React from 'react';
import './App.css';
import Header from './components/header/Header';
import Home from './components/home/Home';
import About from './components/about/About';
import Skills from './components/skills/Skills';
import Services from './components/services/Services';
import Projects from './components/projects/Projects';
import Qualification from './components/qualification/Qualification';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Scrollup from './components/scrollup/Scrollup';




const App = () => {
    return (
        <>
            <Header />

            <main className='main'>
                <Home />
                <About />
                <Services />
                <Skills />
                <Projects />
                <Qualification />
                <Contact />
            </main>
            <Footer />
            <Scrollup />
        </>
    )
}


export default App;
