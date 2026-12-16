import reactImg from './assets/react-core-concepts.png';
import componentsImg from './assets/components.png';

const reactDescriptions = ['Fundamentals','Crucial','Core'];

function getRandomInt(max){
  return Math.floor(Math.random() * (max + 1));

}

function Header(){

  const description = reactDescriptions[getRandomInt(2)];

  return (
  <header>
    <img src={reactImg} alt="Stylized atom" />
    <h1>React Essentials</h1>
    <p>
      {description} React concepts you will need for almost any app you are
      going to build!
      </p>
  </header>
  );
}


function CoreConcept() {
  return (
    <li>
      <img src="" alt="" />
      <h3>TITLE</h3>
      <p>DESCRIPTION</p>
    </li>

  );

}

function App() {
  return (
    <div>
      <Header></Header>
      <main>
        <section id='core-concepts'>
          <h2>Time to get started!</h2>
          <ul>
            <CoreConcept 
            title ="Components"
            description ={componentsImg}/>
            <CoreConcept/>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
