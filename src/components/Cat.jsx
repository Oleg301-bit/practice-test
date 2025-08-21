import { Component } from 'react';

export class Cat extends Component {
  render() {
    const mouse = this.props.mouse;
    return (
      <>
        <p style={{ fontSize: '25px' }}>
          Horiz:{mouse.x}, Vert:{mouse.y}
        </p>
      </>
    );
  }
}

export default Cat;
