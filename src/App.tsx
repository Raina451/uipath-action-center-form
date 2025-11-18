import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import LoanApplicationForm from './components/LoanApplicationForm';
import './App.css';
function App() {
  return (
    <div className="app">
      <ThemeToggle />
      <div className="container">
        <Routes>
          <Route path="/" element={<LoanApplicationForm />} />
        </Routes>
      </div>
      <Toaster richColors closeButton />
    </div>
  );
}
export default App;