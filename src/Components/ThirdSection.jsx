import React from 'react'
import Button from './Button'
import "./CSS/ThirdSection.css"

const ThirdSection = () => {
  return (
    <div>
      <main className="topSection">
        <section className="wrapper">
            <img className="side" src="/src/assets/AsanaImg.jpeg" alt="" />
            <div className="midSection">
                <h3>Stay secure and compliant with Asana Gov</h3>
                <span>
                    Asana Gov empowers government agencies to coordinate critical work—from
                     strategic planning to rapid response—on a platform that’s easy to implement,
                      scales seamlessly, and meets your compliance needs.
                </span>
            </div>
            <div className="button">
                <Button className="btn" name="Check out Asana Gov"/>
            </div>
        </section>
      </main>

      <section className="botSection">
        <h1>Connect over 300+ <br /> integrations</h1>
        <p>Asana connects with the enterprise tools your <br /> organization already uses, right out of the box.</p>
        <Button className="btn1" name="See all integrations" />
      </section>

      <main className="bottomSect">
        <section className="top">
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Microsoft-Teams.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Google-Drive.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Salesforce.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Microsoft-Outlook.svg" alt="" />
          </div>
        </section>
        <section className="bottom">
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Nightfall.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Vimeo.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Okta.svg" alt="" />
          </div>
          <div className="wrap1">
            <img className="imgLogo" src="/src/assets/Microsoft.svg" alt="" />
          </div>
        </section>
      </main>
    </div>
  )
}

export default ThirdSection
