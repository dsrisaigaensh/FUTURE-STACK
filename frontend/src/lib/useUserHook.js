import { isValidClerkKey } from './clerk';
import { useDemoClerk } from './demoClerk';

// Mock useUser hook for demo mode
export const useUserMock = () => {
  const demoUser = useDemoClerk();
  return {
    user: demoUser,
    isSignedIn: !!demoUser,
    isLoaded: true,
  };
};

// Wrapper that uses either Clerk or mock
export const useUserWrapper = () => {
  const isDemo = !isValidClerkKey();

  if (isDemo) {
    return useUserMock();
  }

  // In production, import and use real Clerk
  // This is delayed until runtime in production mode
  try {
    const { useUser } = require('@clerk/clerk-react');
    return useUser();
  } catch (e) {
    console.error('Clerk useUser failed, falling back to demo:', e);
    return useUserMock();
  }
};
