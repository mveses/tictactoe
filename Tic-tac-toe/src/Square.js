import React from 'react';

const Square = props => (
  <button className={`${props.winner} square`} onClick={props.onClick}>
    {props.value}
  </button>
);

export default Square;
