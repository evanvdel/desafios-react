import './App.css';
import Counter from './components/Counter';
import Family from './components/Family';
import HelloName from './components/HelloName';
import HelloWorld from './components/HelloWorld';
import Profile from './components/Profile';
import ProfileClass from './components/ProfileClass';

function App() {
  const members = [
    { nome: 'Maria', age: 20, job: 'Estagiária' },
    { nome: 'Henrique', age: 35, job: 'Engenheiro' },
    { nome: 'Fernanda', age: 40, job: 'Médica' },
  ];
  return (
    <div>
      <h2>1 - Crinado um componente Simples</h2>
      <HelloWorld />
      <h2>2 - utilizando props</h2>
      <HelloName name="Matheus" />
      <h2>3 - multiplas props</h2>
      <Profile name="Franco" age={58} job="Programador" />
      <h2>4 - composição de componentes</h2>
      <Family members={members} />
      <h2>5 - componente de classe</h2>
      <ProfileClass name="Rodrigo" age={38} job="Programador" />
      <h2>6 - componente com estado</h2>
      <Counter />
    </div>
  );
}

export default App;
