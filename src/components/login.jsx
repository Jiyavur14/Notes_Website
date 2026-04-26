import { useState } from "react";

function Login({ setShowLogin, login, signup }) {
  const [isSignUp, SetisSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div className="login-overlay" onClick={() => setShowLogin(false)}></div>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <i
          className="fa-solid fa-xmark close"
          onClick={() => setShowLogin(false)}
        ></i>
        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (isSignUp) {
              signup(username, password);

              SetisSignUp(false); // back to login
            } else {
              login(username, password);

              setShowLogin(false); // close modal
            }
          }}
        >
          <div className="login">
            <label htmlFor="">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your email..."
            />
            {isSignUp && (
              <>
                {" "}
                <label htmlFor="">New Password</label>
                <input
                  type="password"
                  placeholder="Enter Your New Password..."
                />
              </>
            )}
            <label htmlFor="">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password..."
            />
            <input
              type="submit"
              value={isSignUp ? "Create Account" : "Login"}
            />
            <a
              href=""
              onClick={(e) => {
                e.preventDefault();
                SetisSignUp(false);
              }}
            >
              sign in?
            </a>

            <a
              href=""
              onClick={(e) => {
                e.preventDefault();
                SetisSignUp(true);
              }}
            >
              Create Account
            </a>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;
