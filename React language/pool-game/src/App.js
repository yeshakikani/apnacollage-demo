import logo from './logo.svg';
import './App.css';
import PoolGame from './components/poolgame';


function App() {
  return (
    <div
    style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    
    >
      <PoolGame/>
    </div>
  );
}

export default App;
