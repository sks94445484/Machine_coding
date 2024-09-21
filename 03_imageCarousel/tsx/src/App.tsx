import './App.css';
import { Carousel } from './components/Carousel';
import { slides } from '../data/carouselData.json';
import React from 'react';

function App() {
  return (
    <div className='App'>
      <Carousel data={slides} />
    </div>
  );
}

export default App;
