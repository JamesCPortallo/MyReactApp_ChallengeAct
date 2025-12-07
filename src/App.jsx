import React from 'react';
import Header from './components/Header';
import Car from './components/Car';
import FormContainer from './components/FormContainer';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <Header />
      <main style={{ padding: '20px', textAlign: 'center' }}>
        <Car />
        <FormContainer />
      </main>
      <Footer />
    </div>
  );
}

export default App;