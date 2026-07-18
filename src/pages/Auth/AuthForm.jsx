// import { useState } from "react";
// import "./AuthForm.css";


// export default function Authform() {
//   const [isLogin, setIsLogin] = useState(true);
//   return (
//     <div className='container'>
//       <div className='form-container'>
//         <div className='form-toggle'>
//           <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}
//           >Login</button>
//           <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}
//           >Signup</button>
//         </div>
//         {isLogin ? <>
//           <div className="form">
//             <h2>Login Form</h2>
//             <input type='email' placeholder='email' />
//             <input type='password' placeholder='password' />
//             <a href='#'> Forgot Password?</a>
//             <button>Login </button>
//             <p>Don't have account? <a href='#' onClick={() => setIsLogin(false)}>Sign Now</a>
//             </p>
//           </div>
//         </> : <>
//           <div className='form'>
//             <h2>Signup Form</h2>
//             <input type='email' placeholder='email' />
//             <input type='password' placeholder='password' />
//             <input type='password' placeholder='Confirm password' />
//             <button>Signup</button>
//           </div>
//         </>}
//       </div>
//     </div>
//   )
// }


import { useState } from "react";
import "./AuthForm.css";

export default function AuthForm({ setIsLoggedIn }) {

  const [isLogin, setIsLogin] = useState(true);

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  return (
    <div className="container">

      <div className="form-container">

        <div className="form-toggle">

          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>

        </div>

        {isLogin ? (

          <div className="form">

            <h2>Login Form</h2>

            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <a href="#">Forgot Password?</a>

            <button onClick={handleLogin}>
              Login
            </button>

            <p>
              Don't have account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsLogin(false);
                }}
              >
                Sign Now
              </a>
            </p>

          </div>

        ) : (

          <div className="form">

            <h2>Signup Form</h2>

            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <button onClick={handleLogin}>
              Signup
            </button>

          </div>

        )}

      </div>

    </div>
  );
}
