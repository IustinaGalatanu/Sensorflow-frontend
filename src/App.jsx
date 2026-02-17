import '@fontsource/roboto';
import './App.css'
import Navbar from './components/Navbar/Navbar';
import { Button, Typography } from '@mui/material';
import SensorPage from './components/SensorPage/SensorPage';

function App() {


  return (
    <>
      <Navbar />
      <SensorPage/>
    </>
  )
}

export default App
