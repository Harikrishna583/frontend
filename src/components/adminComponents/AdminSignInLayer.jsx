
import { Icon } from "@iconify/react/dist/iconify.js";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// import coachSignInLogo from "../../public/customeImages/logo/coachSignInLogo.webp";
import coachSignInLogo from "../../assets/Admin/pexels-anush-1229356.jpg";




const SignInLayer = () => {
  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("HandleSubmit function........");

  //   try {
  //     console.log("Body-Data.....",email,password);
  //     const res = await fetch(`${REACT_APP_API_URL}/api/auth`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json"
  //       },
  //       body: JSON.stringify({ email, password })
  //     });

  //     const data = await res.json();

  //     if (res.ok) {
  //       console.log("dataaaaa",data);
  //       localStorage.setItem("token", data.token);
  //       const { password, ...safeUser } = data.user;
  //       localStorage.setItem("user", JSON.stringify(safeUser));
  //       // localStorage.setItem("user", JSON.stringify(data.user));

  //       // localStorage.setItem('token', res.data.token);

  //       navigate("/dashboard");
  //     } else {
  //       setError(data.message || "Login failed");
  //     }
  //   } catch (err) {
  //     console.error("Login error:", err);
  //     setError("Something went wrong.");
  //   } 
  // };

  //  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");
    // const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    // const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${REACT_APP_API_URL}/api/coach/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("data :::", data);
        const  safeUser  = data.user;
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(safeUser));
        navigate("/admin-dashboard");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <section className='auth bg-base d-flex flex-wrap bg-dark'>
      <div className='auth-left d-lg-block d-none'>
        <div className='d-flex align-items-center flex-column h-100 justify-content-center'>
        <img 
          src={coachSignInLogo} 
          alt="coachSignInLogo" 
          style={{ height: '-webkit-fill-available' }} 
        />

        </div>
      </div>
      <div className='auth-right py-32 px-24 d-flex flex-column justify-content-center'>
        <div className='max-w-464-px mx-auto w-100'>
          <div>
            <Link to='/' className='mb-40 max-w-290-px'>
              <img src='assets/images/logo-light.png' alt='' />
            </Link>
            <h4 className='mb-12'>Sign In to your Account Admin</h4>
            <p className='mb-32 text-secondary-light text-lg'>
              Welcome back! Please enter your details.
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            {error && <div className="text-danger mb-3">{error}</div>}
            <div className='icon-field mb-16'>
              <span className='icon top-50 translate-middle-y'>
                <Icon icon='mage:email' />
              </span>
              <input
                type='text'
                className='form-control h-56-px bg-neutral-50 radius-12'
                placeholder='User name'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className='position-relative mb-20'>
              <div className='icon-field'>
                <span className='icon top-50 translate-middle-y'>
                  <Icon icon='solar:lock-password-outline' />
                </span>
                <input
                  type='password'
                  className='form-control h-56-px bg-neutral-50 radius-12'
                  id='your-password'
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className='d-flex justify-content-between gap-2'>
              <div className='form-check style-check d-flex align-items-center'>
                <input
                  className='form-check-input border border-neutral-300'
                  type='checkbox'
                  id='remember'
                />
                <label className='form-check-label' htmlFor='remember'>
                  Remember me
                </label>
              </div>
              <Link to='#' className='text-primary-600 fw-medium'>
                Forgot Password?
              </Link>
            </div>
            <button
              type='submit'
              className='btn btn-primary text-sm btn-sm px-12 py-16 w-100 radius-12 mt-32'
            >
              Sign In
            </button>
            <div className='mt-32 center-border-horizontal text-center'>
              <span className='bg-base z-1 px-4'>Or sign in with</span>
            </div>
            <div className='mt-32 d-flex align-items-center gap-3'>
              <button type='button' className='btn border w-50'>
                <Icon icon='ic:baseline-facebook' className='me-2' />
                Facebook
              </button>
              <button type='button' className='btn border w-50'>
                <Icon icon='logos:google-icon' className='me-2' />
                Google
              </button>
            </div>
            <div className='mt-32 text-center text-sm'>
              <p className='mb-0'>
                Don’t have an account?{" "}
                <Link to='/sign-up' className='text-primary-600 fw-semibold'>
                  Sign Up
                </Link>
                 
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignInLayer;
