import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import '../styles/Register.css';
import { useNavigate } from 'react-router-dom'; 

const clientId = "506309145979-iub5g4trqud2ha313778sv05a71e97jd.apps.googleusercontent.com";

export default function GoogleLoginButton() {
  const navigate = useNavigate();

  const handleSuccess = (credentialResponse) => {
    console.log("Google login successful:", credentialResponse);
    // credentialResponse.credential = JWT token
    // You can send it to your backend for verification
    navigate("/welcome");
  };

  const handleError = () => {
    console.log("Google login failed.");
  };

  return (
    <div className="google-login-wrapper">
      <GoogleOAuthProvider clientId={clientId}>
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={handleError}
          text="signin_with"
          shape="pill"
          theme="filled_black"
          size="large"
          width="300"
        />
      </GoogleOAuthProvider>
    </div>
  );
}
