import { Scene } from './components/game/Scene';
import { Nav } from './components/ui/Nav';
import { HUD } from './components/ui/HUD';

function App() {
  return (
    <main style={{ width: '100vw', height: '100vh', position: 'relative', background: '#111' }}>
      <Scene />
      <Nav />
      <HUD />
    </main>
  );
}

export default App;
