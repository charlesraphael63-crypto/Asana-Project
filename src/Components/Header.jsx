import React from 'react'
import { navMenu } from "./dataJson";
import { navSide } from './dataJson';
import "./CSS/Header.css";
import Button from './Button';

const Header = () => {
  return (
    <main className="mainHead">
      <section className="menuHead">
        <nav className="navBar">
          <img src="/src/assets/logo.svg" alt="" />
          <ul className="mainList">
            {navMenu.map((list) => (
              <li className="list" key={list.id}>{list.name}</li>
            ))}
          </ul>
        </nav>
        <nav className="navSid">
          <img className="life" src="/src/assets/lifeIcon.png" alt="" />
          <ul className="mainList">
            {navSide.map((list) => (
              <li className="list" key={list.id}>{list.name}</li>
            ))}
          </ul>
          <Button className="btn" name="Get Started"/>
        </nav>
      </section>
    </main>
  )
}

export default Header
