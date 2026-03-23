import React from 'react'
import "./CSS/SecondSection.css"

const SecondSection = () => {
  return (
    <div>
        <main className="MainSecSect">
            <section className="container">
                <div className="wrap">
                    <img className="first" src="/src/assets/first.png" alt="" />
                    <h3>Campaign management</h3>
                    <span>Plan, track, and complete your campaigns all in one place</span>
                    <div className="cont1">
                        <h4>See campaign management</h4>
                        <div className="wraps1">
                            <img className="arrow" src="https://img.icons8.com/?size=32&id=mzDjXw5Qp14E&format=png" alt="" />
                        </div>
                    </div>
                </div>
                <div className="wrap">
                    <img className="first" src="/src/assets/second.png" alt="" />
                    <h3>Creative production</h3>
                    <span>Accelerate creative work by automating workflows from start to finish</span>
                    <div className="cont">
                        <h4>See creative production</h4>
                        <div className="wraps">
                            <img className="arrow" src="https://img.icons8.com/?size=32&id=mzDjXw5Qp14E&format=png" alt="" />
                        </div>
                    </div>
                </div>
                <div className="wrap">
                    <img className="first" src="/src/assets/third.png" alt="" />
                    <h3>Project intake</h3>
                    <span>Capture, priotize, and assign requests automatically so your teams have more time to work.</span>
                    <div className="cont">
                        <h4>See project intake</h4>
                        <div className="wraps">
                            <img className="arrow" src="https://img.icons8.com/?size=32&id=mzDjXw5Qp14E&format=png" alt="" />
                        </div>
                    </div>
                </div>
                <div className="wrap">
                    <img className="first" src="/src/assets/fourth.png" alt="" />
                    <h3>Product launches</h3>
                    <span>Coordinate teams , tasks and timelines to keep every launch on schedule.</span>
                    <div className="cont">
                        <h4>See product launches</h4>
                        <div className="wraps">
                            <img className="arrow" src="https://img.icons8.com/?size=32&id=mzDjXw5Qp14E&format=png" alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <main className="mainSecond">
            <section className="menuSecond">
                <h1>What sets Asana apart</h1>
                <img className="edit" src="/src/assets/editPaste.png" alt="" />
            </section>
        </main>
    </div>
  )
}

export default SecondSection
