import 'bootstrap/dist/css/bootstrap.min.css';
import CinimaTiket from './components/CinimaTiket';
import movies from './movies';

function App() {
  const logo = '/images/movies.png';
  const navItems = ['Cinima Tiket ', 'Home', 'Movie', 'My Ticket', 'Contact'];

  const slides = [
    {
      id: 1,
      image: '/images/banner1.jpg',
      subtitle: "Enjoy the latest and exiting cinima experiences",
      title: 'DISCOVER YOUR MOVIE',
    },
    {
      id: 2,
      image: '/images/banner2.jpg',
      subtitle: 'SPECIAL MOVIES TICKET',
      title: 'Get special offers when booking your favorite movie ticket',
    },
    {
      id: 3,
      image: '/images/banner3.jpg',
      subtitle: 'BOOK YOUR TICKET',
      title: 'Choose your favorite movie and book your ticket today',
    },
  ];

  const footerInfo = {
    studentName: 'BUI HOANG PHUC',
    studentId: 'HE191152',
  };

  return (
    <CinimaTiket
      logo={logo}
      navItems={navItems}
      slides={slides}
      movies={movies}
      footerInfo={footerInfo}
    />
  );
}

export default App;
