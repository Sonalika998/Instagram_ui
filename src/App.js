import "./App.css";
import phone from "./assets/phones.png";
import google from "./assets/google.png";
import microsoft from "./assets/microsoft.png";
import facebook from "./assets/facebook.png";

function App() {
  return (
    <div className="page">
      <div className="main">
        {/* LEFT PHONE IMAGE */}
        <div className="left">
          <img src={phone} alt="Instagram preview" />
        </div>

        {/* RIGHT LOGIN */}
        <div className="right">
          <div className="box login">
            <h1 className="logo">Instagram</h1>

            <input
              type="text"
              placeholder="Phone number, username, or email address"
            />
            <input type="password" placeholder="Password" />

            <button className="login-btn">Log in</button>

            <div className="divider">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            <div className="fb-login">
              <span className="fb-icon">f</span>
              <span>Log in with Facebook</span>
            </div>

            <div className="forgot">Forgotten your password?</div>
          </div>

          <div className="box signup">
            Don&apos;t have an account? <span>Sign up</span>
          </div>

          <div className="apps">
            <p>Get the app.</p>
            <div className="stores">
              <img src={google} alt="Google Play" />
              <img src={microsoft} alt="Microsoft Store" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
