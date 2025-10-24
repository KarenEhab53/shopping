import React, { useState } from 'react';
import './Auth.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import loginphoto from '../../assets/login.png'
const AUTH = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    lastname: '',
    confirm_password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLogin && formData.password !== formData.confirm_password) {
      alert('Passwords do not match');
      return;
    }
    const url = isLogin ? '/api/v1/auth/login' : '/api/v1/auth/register';
    const dataToSend = isLogin
      ? { email: formData.email, password: formData.password }
      : {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        };

    try {
      console.log('Sending:', dataToSend, 'to', url);
      // const res = await axios.post(url, dataToSend);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="Contact">
       <img src={loginphoto} alt="Login"  />
      <div className="BookContent" >

        <div className="BookContainer">
             <h1 className="BookHeader" style={{ marginTop: '2rem' ,color: '#8B6441'}}>
          {isLogin ? 'Login' : 'Register'}
        </h1>
        <p style={{color:"#8B6441",margin:"0"}}>Hi! Welcome Back. you have been missed</p>
          <form className="BookContainer" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="datee">
                  <h1>Name</h1>
                  <input
                    className="input"
                    type="text"
                    name="name"
                    placeholder="Write your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="datee">
                  <h1>Last Name</h1>
                  <input
                    className="input"
                    type="text"
                    name="lastname"
                    placeholder="Write your last name"
                    value={formData.lastname}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="datee">
                  <h1>Email</h1>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    placeholder="Write your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="datee" style={{ position: 'relative' }}>
                  <h1>Password</h1>
                  <input
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Write your Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </span>
                </div>
                <div className="datee" style={{ position: 'relative' }}>
                  <h1>Re-Enter Password</h1>
                  <input
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    name="confirm_password"
                    placeholder="Write Re-Enter Password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </span>
                </div>
              </>
            )}

            {isLogin && (
              <>
                <div className="datee">
                  <h1>Email</h1>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    placeholder="Write your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="datee" style={{ position: 'relative' }}>
                  <h1>Password</h1>
                  <input
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Write your Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </span>
                </div>
              </>
            )}

            <div className="button">
              <button className="loginbtn" type="submit">
                {isLogin ? 'Login' : 'Register'}
              </button>
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'start',color: '#4A3F35' }}>
              {isLogin ? (
                <>
                  <span>Don't have an account? </span>
                  <span
                    onClick={() => setIsLogin(false)}
                    style={{
                      cursor: 'pointer',
                      fontWeight:"bold",
                      color: '#4A3F35',
                    }}
                  >
                    Create Account
                  </span>
                </>
              ) : (
                <>
                  <span>Already have an account? </span>
                  <span
                    onClick={() => setIsLogin(true)}
                    style={{
                      color: '#4A3F35',
                      fontWeight:"bold",
                      cursor: 'pointer',
                    }}
                  >
                    Login
                  </span>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AUTH;
