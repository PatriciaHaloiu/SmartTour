import './Home.css';
import background from '../assets/1.jpg';

function Home() {
  return (
    <div
      className="home-background"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="home-hero">
        <h1>SmartTour</h1>
        <h2>Recomandari de Calatorie cu Inteligenta Artificiala</h2>
        <p>
          Descopera recomandari de calatorie personalizate cu ajutorul sistemului nostru inteligent,
          adaptate preferintelor si locatiei tale.
        </p>

        {/*<div className="hero-buttons">
          <button className="primary-btn">Start Free</button>
        </div>*/}
      </div>
    </div>
  );
}

export default Home;
