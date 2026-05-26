import './App.css';
import Contador from './componentes/contador';
import LikeInstagram from './componentes/LikeInstagram';
import MostrarOcultar from './componentes/MostrarOcultar';
import TrocaCor from './componentes/TrocaCor';
import CampoNome from './componentes/CampoNome';
import EfeitosContadorEConsole from './componentes/EfeitosContadorConsole';
import SimularCarregamento from './componentes/SimularCarregamento';

function App() {
  return (
    <body>
      
    
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Minhas Atividades de React</h1>
      
      <h2>Exercícios de useState</h2>
      <Contador />
      <LikeInstagram />
      <MostrarOcultar />
      <TrocaCor />
      <CampoNome />

      <hr style={{ margin: '40px 0' }} />

      <h2>Exercícios de useEffect</h2>
      <EfeitosContadorEConsole/>
      <SimularCarregamento />
    </div>
    </body>
  );
}

export default App;