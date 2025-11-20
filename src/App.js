// import logo from './logo.svg';
// import './App.css';

import Navbar from './Components/Navbar/Navbar';
import HerSection from './Components/heroSection';
import ProductSection from './Components/Products';
import FooterSection from './Components/footer';

function App() {
  return (
      <>
{/* <nav>
<img src="sweather-logo.png" width={400}></img>
<ul>
  <li><a href='#home'>Home</a></li>
  <li><a href='about'>About Us</a></li>
  <li><a href='services'>Services</a></li>
  <li><a href='contactus'>Contact Us</a></li>
</ul> */}
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      {/* </nav> */}
      <Navbar/>
      <HerSection/>
      <ProductSection/>
      <FooterSection/>
    </>
  );
}
export default App;
