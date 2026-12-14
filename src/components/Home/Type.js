import React from "react";
import Typewriter from "typewriter-effect";
import { heroData } from "../../data/portfolioData";

function Type() {
  return (
    <Typewriter
      options={{
        strings: heroData.typewriterStrings,
        autoStart: true,
        loop: true,
        deleteSpeed: 45,
      }}
    />
  );
}

export default Type;
