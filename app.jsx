function app() {

    return (
        <>
        <section className="container">
            <h1>Hola React</h1>
        </section>
        </>
    )
}


const Button = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>;
};

import { useState } from 'react';

const FormContainer = () => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  return <InputComponent value={inputValue} onChange={handleChange} />;
};

const InputComponent = ({ value, onChange }) => {
  return <input type="text" value={value} onChange={onChange} />;
};

import React from 'react';
import NavBar from './component/NavBar';
import ItemListContainer from './component/ItemListContainer';

function App() {
  return (
    <div>
      <NavBar />
      <ItemListContainer />
    </div>
  );
}


import React from 'react';
import NavBar from './component/NavBar';
import ItemListContainer from './component/ItemListContainer';

function App() {
  const mensaje = "¡Hola desde App!";
  
  return (
    <div>
      <NavBar />
      <ItemListContainer mensaje={mensaje} />
    </div>
  );
}

export default App;



