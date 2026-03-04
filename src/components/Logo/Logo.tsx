import React from "react";

function Logo() {
  return (
    <svg width={60} height={40} viewBox='0 0 60 40' fill='none'>
      <circle cx='40' cy='20' r='20' fill='var(--brown-950)' />
      <circle
        cx='20'
        cy='20'
        r='19'
        stroke='var(--white'
        strokeWidth='2'
      />
    </svg>
  );
}

export default Logo;
