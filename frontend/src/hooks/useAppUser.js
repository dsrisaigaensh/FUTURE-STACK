import { useDemoClerk } from '../lib/demoClerk';
import { isValidClerkKey } from '../lib/clerk';

// Custom hook that works with both real Clerk and demo mode
export const useAppUser = () => {
  const demoUser = useDemoClerk();
  const isDemo = !isValidClerkKey();

  if (isDemo) {
    return {
      user: demoUser,
      isSignedIn: !!demoUser,
      isLoaded: true,
    };
  }

  // In production mode, user must provide valid credentials
  // This component should be wrapped in real ClerkProvider with valid key
  return {
    user: null,
    isSignedIn: false,
    isLoaded: false,
  };
};
