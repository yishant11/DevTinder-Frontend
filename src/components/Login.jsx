import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import BASE_URL from "../utils/constants";
import toast from "react-hot-toast";
import heroImage from "../assets/hero.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const res = await axios.post(`${BASE_URL}/${isLogin ? "login" : "signup"}`, isLogin ? { email, password } : { email, password, firstName, lastName }, { withCredentials: true });
      dispatch(addUser(isLogin ? res.data : res.data.data));
      toast.success(isLogin ? "Welcome back" : "Your account is ready");
      navigate(isLogin ? "/feed" : "/profile");
    } catch (err) {
      const message = err?.response?.data?.message || err?.response?.data || "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally { setBusy(false); }
  };

  return <main className="auth-page">
    <section className="auth-art" style={{ backgroundImage: `url(${heroImage})` }}><div className="auth-art-copy"><span className="page-kicker" style={{ color: "#ffc0ad" }}>Your people are out there</span><h1>Build more<br />than your<br />next project.</h1><p>A welcoming space for developers to meet, share their craft, and find their kind of people.</p></div></section>
    <section className="auth-form-side"><form className="auth-form" onSubmit={submit}>
      <Link to="/feed" className="brand"><span className="brand-mark">✦</span> devtinder</Link>
      <h2>{isLogin ? "Welcome back" : "Find your people"}</h2>
      <p>{isLogin ? "Your next great connection is waiting." : "Create your account and join the community."}</p>
      {!isLogin && <div className="field"><label htmlFor="firstName">First name</label><input id="firstName" autoComplete="given-name" required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Alex" /></div>}
      {!isLogin && <div className="field"><label htmlFor="lastName">Last name</label><input id="lastName" autoComplete="family-name" required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Morgan" /></div>}
      <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" /></div>
      {error && <p className="error-text" role="alert">{error}</p>}
      <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : isLogin ? "Sign in  →" : "Create account  →"}</button>
      <div className="auth-switch">{isLogin ? "New to DevTinder?" : "Already part of the community?"}<button className="text-link" type="button" onClick={() => { setIsLogin((value) => !value); setError(""); }}>{isLogin ? "Create an account" : "Sign in"}</button></div>
    </form></section>
  </main>;
};
export default Login;
