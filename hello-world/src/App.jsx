
import { useState } from 'react';
import './App.css';

function ComponentA() {
  return (
    <>
      <h1>Hello from Component A!</h1>
      <button className="content-btn">Click From A</button>
    </>
  );
}

function ComponentB() {
  return (
    <>
      <h1>Hello from Component B!</h1>
      <button className="content-btn">Click From B</button>
    </>
  );
}

function ComponentC() {
  return (
    <>
      <h1>Hello from Component C!</h1>
      <button className="content-btn">Click From C</button>
    </>
  );
}

function App() {
  const [activeComponent, setActiveComponent] = useState('A');

  return (
    <div className="app">

      <div className="navbar">
        <button onClick={() => setActiveComponent('A')}>
          Component A
        </button>

        <button onClick={() => setActiveComponent('B')}>
          Component B
        </button>

        <button onClick={() => setActiveComponent('C')}>
          Component C
        </button>
      </div>

      <div className="content">
        {activeComponent === 'A' && <ComponentA />}
        {activeComponent === 'B' && <ComponentB />}
        {activeComponent === 'C' && <ComponentC />}
      </div>

    </div>
  );
}

export default App;

