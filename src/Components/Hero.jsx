import React from 'react'
import "./CSS/Hero.css"
import Button from './Button'

const Hero = () => {
  return (
    <main className="mainHero">
        <div className="menuHero">
            <h2>Supercharge your teams <br /> with AI that gets work done</h2>
            <p>Give your teams AI that understands their work, keeps projects
                 moving, and gets <br /> better the more your teams use it.</p>
            <div className="wrap">
                <Button className="btn" name="Get Started" />
                <Button className="btn1" name="Contact sales" />
            </div>
        </div>
        <div className="imgCont">
            <img className="imgVid" src="/src/assets/video.jpeg" alt="" />
        </div>
    </main>
  )
}

export default Hero
