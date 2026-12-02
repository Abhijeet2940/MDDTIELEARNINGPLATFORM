import { Link } from 'react-router-dom';
import { AuthFrame } from './AuthLayout';

export default function ForgotPasswordPage() {
  return (
    <AuthFrame
      eyebrow="Account help"
      title="Contact your administrator"
      description="For security, password changes are handled by an administrator."
    >
      <div className="portal-message" role="status">
        <strong>Need a new password?</strong>
        <span>Ask your administrator to set a new password for your learner account. They can do this from the Learner Progress page.</span>
      </div>
      <p className="portal-auth__switch"><Link to="/login">Return to sign in</Link></p>
    </AuthFrame>
  );
}
