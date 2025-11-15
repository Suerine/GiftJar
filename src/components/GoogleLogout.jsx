import { GoogleLogin } from "@react-oauth/google";

const clientId = "506309145979-iub5g4trqud2ha313778sv05a71e97jd.apps.googleusercontent.com"


export default function GoogleLogoutButton() {
  const handleSuccess = (response) => {
    console.log("Google logout successful:", response.profileObj);
    // Handle successful login here (e.g., send token to backend)
  };

  const handleFailure = (error) => {
    console.log("Google logout failed:", error);
    // Handle login failure here
  };

  return (
   <div className="signOutButton">
    <GoogleLogin
      clientId={clientId}
      buttonText="Logout"
      onSuccess={handleSuccess}
      onFailure={handleFailure}
      cookiePolicy={'single_host_origin'}
    />
   </div>
  );
}