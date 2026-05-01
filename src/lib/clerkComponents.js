import { isValidClerkKey } from './clerk';

// Mock Clerk components for demo mode
const MockSignInButton = ({ children, ...props }) => (
  <button
    {...props}
    className={props.className || 'px-4 py-2 bg-white text-black rounded font-medium'}
  >
    {children || 'Sign In'}
  </button>
);

const MockSignUpButton = ({ children, ...props }) => (
  <button
    {...props}
    className={props.className || 'px-4 py-2 bg-blue-600 text-white rounded font-medium'}
  >
    {children || 'Sign Up'}
  </button>
);

const MockSignedIn = ({ children }) => <>{children}</>;
const MockSignedOut = ({ children }) => <>{children}</>;
const MockUserButton = (props) => (
  <button
    {...props}
    className={props.className || 'w-10 h-10 rounded-full bg-blue-600 text-white'}
  >
    D
  </button>
);

const MockRedirectToSignIn = () => (
  <div className="min-h-screen bg-black flex items-center justify-center">
    <div className="text-white text-center">
      <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
      <p>You need to be authenticated to access this page.</p>
    </div>
  </div>
);

// Export real or mock versions based on environment
export const getClerkComponents = () => {
  if (isValidClerkKey()) {
    return import('@clerk/clerk-react').then(module => ({
      SignInButton: module.SignInButton,
      SignUpButton: module.SignUpButton,
      SignedIn: module.SignedIn,
      SignedOut: module.SignedOut,
      UserButton: module.UserButton,
      RedirectToSignIn: module.RedirectToSignIn,
    }));
  }

  return Promise.resolve({
    SignInButton: MockSignInButton,
    SignUpButton: MockSignUpButton,
    SignedIn: MockSignedIn,
    SignedOut: MockSignedOut,
    UserButton: MockUserButton,
    RedirectToSignIn: MockRedirectToSignIn,
  });
};

// For immediate use, export mock versions
export const SignInButton = MockSignInButton;
export const SignUpButton = MockSignUpButton;
export const SignedIn = MockSignedIn;
export const SignedOut = MockSignedOut;
export const UserButton = MockUserButton;
export const RedirectToSignIn = MockRedirectToSignIn;
