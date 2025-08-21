import { Component } from 'react';
import { nanoid } from 'nanoid';
import './App.css';
import WatchList from './components/WatchList/WatchList';
import WatchForm from './components/WatchForm/WatchForm';
//import Mouse from './components/Mouse';
//import Cat from './components/Cat';
import RingLoader from 'react-spinners/RingLoader';

export class App extends Component {
  state = {
    movies: [
      {
        id: 1,
        title: 'One',
        isDone: false,
      },
      {
        id: 2,
        title: 'Second',
        isDone: false,
      },
      {
        id: 3,
        title: 'Third',
        isDone: false,
      },
      {
        id: 4,
        title: 'Fourth',
        isDone: false,
      },
    ],
  };
  //загрузка данных из localStorage
  /*componentDidMount() {
    const movies = JSON.parse(localStorage.getItem('movies'));
    if (!movies) {
      this.setState({
        movies: [],
      });
    } else {
      this.setState({
        movies: [...movies],
      });
    }
    this.idInter = setInterval(() => console.log(`${Date.now()}`), 5000);
  }*/

  componentDidUpdate() {
    console.log('Component was update');
  }
  toggleToWatch = (id) => {
    //console.log(this);
    this.setState((state) => {
      const movies = state.movies.map((movie) => {
        if (movie.id !== id) {
          return movie;
        }
        return { ...movie, isDone: !movie.isDone };
      });

      this.saveMovies(movies);
      return {
        movies,
      };
    });
  };

  //toggleBindToWatch = this.toggleToWatch.bind(this);

  addMovie = (movie) => {
    movie.id = nanoid();
    this.setState((state) => {
      const movies = [...state.movies, movie];
      this.saveMovies(movies);
      return {
        movies,
      };
    });
  };

  deleteMovie = (id) => {
    this.setState((state) => {
      const movies = state.movies.filter((movie) => movie.id !== id);
      this.saveMovies(movies);
      return {
        movies,
      };
    });
  };

  saveMovies = (arrMovies) => {
    localStorage.setItem('movies', JSON.stringify(arrMovies));
  };
  componentWillUnmount() {
    console.log('Clear interval');
    clearInterval(this.idInters);
  }
  render() {
    return (
      <>
        {this.state.movies.length > 0 ? (
          <WatchList
            movies={this.state.movies}
            onToggle={this.toggleToWatch}
            onDelete={this.deleteMovie}
          />
        ) : (
          <RingLoader color='yellow' size='500' />
        )}
        <WatchForm onSubmit={this.addMovie} />
        {/*<Mouse render={(mouse) => <Cat mouse={mouse} />} />*/}

        {/*<Mouse>{(mouse) => <Cat mouse={mouse} />}</Mouse>*/}
      </>
    );
  }
}

export default App;



