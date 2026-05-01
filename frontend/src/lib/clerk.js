// Clerk configuration
const clerkKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;

// Check if we have a valid Clerk key (not a placeholder)
export const isValidClerkKey = () => {
  return clerkKey &&
         !clerkKey.includes('YOUR_KEY') &&
         !clerkKey.includes('pk_test_') &&
         clerkKey.length > 20;
};

export const clerkPublishableKey = clerkKey || 'pk_test_invalid';
