import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import BASE_URL from "../utils/constants";
import { addUser } from "../utils/userSlice";
import toast from "react-hot-toast";
import UserCard from "./UserCard";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [age, setAge] = useState(user?.age || "");
  const [about, setAbout] = useState(user?.about || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();

  const handleEditProfile = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const res = await axios.patch(`${BASE_URL}/profile/edit`, { firstName, lastName, age, about }, { withCredentials: true });
      dispatch(addUser(res.data));
      toast.success("Profile updated");
      setError("");
    } catch (err) {
      const message = err.response?.data?.message || "Profile update failed";
      setError(message);
      toast.error(message);
    } finally { setBusy(false); }
  };

  return <div className="profile-layout">
    <form className="profile-form soft-panel" onSubmit={handleEditProfile}>
      <h2>Edit your details</h2><p className="page-subtitle" style={{ fontSize: 14 }}>Let your personality and experience show.</p>
      <div className="field"><label htmlFor="profile-first">First name</label><input id="profile-first" required value={firstName} onChange={(e) => setFirstName(e.target.value)} /></div>
      <div className="field"><label htmlFor="profile-last">Last name</label><input id="profile-last" value={lastName} onChange={(e) => setLastName(e.target.value)} /></div>
      <div className="field"><label htmlFor="profile-age">Age</label><input id="profile-age" type="number" min="18" value={age} onChange={(e) => setAge(e.target.value)} /></div>
      <div className="field"><label htmlFor="profile-about">A little about you</label><textarea id="profile-about" rows="4" maxLength="300" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="What are you building or curious about?" /><span style={{ color: "var(--muted)", fontSize: 12 }}>{about.length}/300</span></div>
      {error && <p className="error-text" role="alert">{error}</p>}
      <button className="primary-button" style={{ width: "100%", marginTop: 24 }} disabled={busy}>{busy ? "Saving…" : "Save changes  →"}</button>
    </form>
    <div className="profile-preview"><UserCard user={{ ...user, firstName, lastName, age, about }} hideActions /></div>
  </div>;
};
export default EditProfile;
