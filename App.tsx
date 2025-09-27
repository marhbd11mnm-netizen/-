import React, { useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import WelcomeSequence from './components/WelcomeSequence';
import Dashboard from './components/Dashboard';

function App() {
  const [welcomeComplete, setWelcomeComplete] = useState(false);

  const handleWelcomeFinish = () => {
    setWelcomeComplete(true);
  };

  return (
    <ErrorBoundary>
      <div className="main-background text-gray-800 min-h-screen">
        {welcomeComplete ? (
          <Dashboard />
        ) : (
          <WelcomeSequence onFinish={handleWelcomeFinish} />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;