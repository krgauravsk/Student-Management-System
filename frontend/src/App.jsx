import React from 'react';
import { Header } from './components/Header';
import { StudentList } from './components/StudentList';

function App() {
  return (
    <div className="app-container">
      <Header />
      <StudentList />
    </div>
  );
}

export default App;
