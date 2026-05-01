import { SignedIn, SignedOut, RedirectToSignIn } from '../../lib/clerkComponents';
import { isValidClerkKey } from '../../lib/clerk';

const ProtectedRoute = ({ children }) => {
    // In demo mode, always show protected content
    if (!isValidClerkKey()) {
        return <>{children}</>;
    }

    return (
        <>
            <SignedIn>
                {children}
            </SignedIn>
            <SignedOut>
                <RedirectToSignIn />
            </SignedOut>
        </>
    );
};

export default ProtectedRoute;
