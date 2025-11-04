
import './App.css';
import Navbar from './Navbar';
import Login from './LoginForm';
import { AuthProvider } from './AuthContext';



function App() {

  return (
      <AuthProvider>
        <Navbar/>
        <Login/>
      </AuthProvider>
  );
}

export default App;
