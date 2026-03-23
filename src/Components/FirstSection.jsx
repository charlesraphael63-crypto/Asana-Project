import React from 'react'
import "./CSS/FirstSection.css"
import Button from "./Button"

const FirstSection = () => {
  return (
    <main>
      <aside className="mainSection"> 
        <section className="menuSection">
          <div className="topSection">
            <h2>85% of Fortune 100 <br /> companies choose Asana¹</h2>
            <img className="imgs" src="/src/assets/amazon.avif" alt="" />
            <img className="imgs" src="/src/assets/accenture.avif" alt="" />
            <img className="imgs" src="/src/assets/JJ.avif" alt="" />
            <img className="imgs" src="/src/assets/dell.jpeg" alt="" />
            <img className="imgs" src="/src/assets/merck.jpeg" alt="" />
          </div>
          <div className="bottomSection">
            <h1>The platform for human + AI <br /> collaboration</h1>
          </div>
        </section>
      </aside>

      <article className="mainPart">
        <section className="menuPart">
          <nav className="btnList">
            <Button className="btn2" name="Marketing" />
            <Button className="btn" name="Operations" />
            <Button className="btn1" name="IT" />
            <Button className="btn" name="Leadership" />
          </nav>
          <div className="wrapper">
            <img className="imgBac" src="/src/assets/homepage_ai_update.webp" alt="" />
            <div className="wrapper2">
                <h2>Maximize campaign ROI</h2>
              <div className="wrap">
                <img className="imgs1" src="/src/assets/markIcon.png" alt="" />
                <span>Streamline campaign management</span>
              </div>
              <div className="wrap">
                <img className="imgs1" src="/src/assets/markIcon.png" alt="" />
                <span>Enhance creative production</span>
              </div>
              <div className="wrap">
                <img className="imgs1" src="/src/assets/markIcon.png" alt="" />
              <span>Manage events and editorial calendars</span>
              </div>
              <Button className="btn" name="Get started"/>
            </div>
          </div>
        </section>
      </article>
      <div className="bottomSection1">
            <h1>See how Asana keeps work <br /> moving across use cases</h1>
      </div>
    </main>
  )
}

export default FirstSection
