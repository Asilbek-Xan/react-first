import React from "react";
import "../index.css";
import phones from "../assets/phones.svg";
import playmarket from "../assets/Group 51.svg";
import appstore from "../assets/Group 52.svg";

function Main() {
  return (
    <div className="container">
      <div className="hero">

        <div className="text">
          <h1>
            New <span className="a-1">E-commerce App</span> <br />
            best for You
          </h1>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet sed
            vulputate vitae velit dictum cursus amet. Turpis donec ut velit quis.
            Cursus commodo, eget urna, sapien amet.
          </p>

          <div className="apps">
            <img src={playmarket} alt="playmarket" />
            <img src={appstore} alt="appstore" />
          </div>

        </div>

        <div className="image">
          <img src={phones} alt="phones" />
        </div>

      </div>
    </div>
  );
}

export default Main;