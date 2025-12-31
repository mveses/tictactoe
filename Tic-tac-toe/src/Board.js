import React from 'react';
import Square from './Square';

class Board extends React.Component {
  createBoard(row, col) {
    const board = [];
    let cellCounter = 0;

    for (let i = 0; i < row; i += 1) {
      const columns = [];
      for (let j = 0; j < col; j += 1) {
        columns.push(this.renderSquare(cellCounter++));
      }
      board.push(<div key={i} className="board">{columns}</div>);
    }

    return board;
  }

  renderSquare(i) {
    const winner =
      this.props.SquaresWon &&
      (this.props.SquaresWon[0] === i ||
        this.props.SquaresWon[1] === i ||
        this.props.SquaresWon[2] === i)
        ? 'field-won'
        : '';

    return (
      <Square
        winner={winner}
        key={i}
        value={this.props.squares[i]}
        onClick={() => this.props.onClick(i)}
      />
    );
  }

  render() {
    return <div>{this.createBoard(3, 3)}</div>;
  }
}

export default Board;
