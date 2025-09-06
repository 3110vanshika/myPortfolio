import React from 'react'
// import { TextRevealEffect } from './TextRevealEffect'
import TimelineEffect  from './TimelineEffect'

const About = () => {
    return (
        <div className="px-10 my-5 mt-10 lg:px-20" id='about'>
            <span className='text-neutral-400'>About Me</span>
            <h1 className="text-3xl lg:text-7xl text-neutral-300 mt-5 text-justify">I build <span className='text-neutral-400'>scalable, high-performance</span> web applications with a focus on usability, efficiency, and seamless <span className='text-neutral-400'> user experiences.</span></h1>
            <TimelineEffect />
        </div>
    )
}

export default About