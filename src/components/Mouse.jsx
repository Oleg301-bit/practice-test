import { Component } from 'react';

export class Mouse extends Component {
  state = {
    x: 0,
    y: 0,
  };

  handelMouseMove = (event) => {
    this.setState({
      x: event.clientX,
      y: event.clientY,
    });
  };
  render() {
    return (
      <div
        style={{ height: '100vh', border: '1px solid white' }}
        onMouseMove={this.handelMouseMove}
      >
        {/*{this.props.render(this.state)}*/}
        {this.props.children(this.state)}
      </div>
    );
  }
}

export default Mouse;
