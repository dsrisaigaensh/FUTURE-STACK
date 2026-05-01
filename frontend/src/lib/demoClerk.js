import React, { createContext, useContext } from 'react';

// Demo mode mock for Clerk when no valid credentials
const DemoClerkContext = createContext();

export const DemoClerkProvider = ({ children }) => {
  const demoUser = {
    id: 'demo_user_001',
    primaryEmailAddress: { emailAddress: 'demo@futuretracker.com' },
  };

  return (
    <DemoClerkContext.Provider value={demoUser}>
      {children}
    </DemoClerkContext.Provider>
  );
};

export const useDemoClerk = () => {
  return useContext(DemoClerkContext);
};
