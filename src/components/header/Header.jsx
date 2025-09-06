import React from 'react'
import Hero from './Hero'
import Navigation from './Navigation'
import About from '../about/About'
import Contact from '../contact/Contact'
import Project from '../project/Project'

const Header = () => {
    return (
        <>
            <Navigation />
            <Hero />
            <About />
            <Project />
            <Contact />
        </>
    )
}

export default Header