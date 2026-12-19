import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import BASE_URL from "../utils/constants";
import { removeUserfromFeed } from "../utils/feedSlice";

const UserCard = ({ user, hideActions = false, actions, stacked = false, stackDepth = 0 }) => {
  const dispatch = useDispatch();
  const viewer = useSelector((store) => store.user);
  const [busy, setBusy] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [swipeExit, setSwipeExit] = useState("");
  const pointerStart = useRef(null);
  const dragXRef = useRef(0);
  if (!user) return null;
  const { firstName, lastName, gender, photoUrl, age, about } = user;

  const handleSendRequest = async (status) => {
    if (busy || stacked) return;
    setBusy(true);
    setSwipeExit(status === "interested" ? "right" : "left");
    try {
      await axios.post(`${BASE_URL}/request/send/${status}/${user._id}`, {}, { withCredentials: true });
      await new Promise((resolve) => setTimeout(resolve, 300));
      dispatch(removeUserfromFeed(user._id));
      toast.success(status === "interested" ? "Interest sent" : "Profile passed");
    } catch (error) {
      setSwipeExit("");
      toast.error(error.response?.data?.message || "Could not update this profile");
    } finally {
      setBusy(false);
    }
  };

  const handlePointerDown = (event) => {
    if (hideActions || actions || stacked || busy || event.button > 0 || event.target.closest("button")) return;
    pointerStart.current = event.clientX;
    dragXRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };
  const handlePointerMove = (event) => {
    if (pointerStart.current !== null) {
      dragXRef.current = Math.max(-150, Math.min(150, event.clientX - pointerStart.current));
      setDragX(dragXRef.current);
    }
  };
  const handlePointerUp = () => {
    if (pointerStart.current === null) return;
    const distance = dragXRef.current;
    pointerStart.current = null;
    setIsDragging(false);
    setDragX(0);
    dragXRef.current = 0;
    if (Math.abs(distance) > 85) handleSendRequest(distance > 0 ? "interested" : "ignored");
  };
  const handlePointerCancel = () => {
    pointerStart.current = null;
    dragXRef.current = 0;
    setDragX(0);
    setIsDragging(false);
  };
  const handleKeyDown = (event) => {
    if (stacked || busy || event.target.closest("button,input,textarea")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      handleSendRequest(event.key === "ArrowRight" ? "interested" : "ignored");
    }
  };

  return (
    <article
      className={`user-card discover-card ${stacked ? `is-stacked stack-depth-${stackDepth}` : "is-front"} ${viewer?.isPremium && !stacked && !hideActions && !actions ? "premium-swipe-card" : ""} ${isDragging ? "is-dragging" : ""} ${swipeExit ? `swipe-exit-${swipeExit}` : ""}`}
      style={{ zIndex: 4 - stackDepth, ...(dragX && !swipeExit ? { transform: `translate3d(${dragX}px, ${Math.abs(dragX) * -0.035}px, 0) rotate(${dragX / 20}deg)`, transition: "none" } : {}) }}
      tabIndex={stacked ? -1 : 0}
      aria-label={stacked ? undefined : `Profile: ${firstName} ${lastName || ""}. Drag right or press the right arrow to connect. Drag left or press the left arrow to pass.`}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {!stacked && !hideActions && !actions && <>
        <span className="swipe-stamp swipe-pass" style={{ opacity: Math.min(1, Math.max(0, -dragX / 60)) }}>PASS</span>
        <span className="swipe-stamp swipe-like" style={{ opacity: Math.min(1, Math.max(0, dragX / 60)) }}>LIKE ✦</span>
      </>}
      <div className="user-card-photo">
        {photoUrl ? <img src={photoUrl} alt={`${firstName || "Member"} ${lastName || ""}`} /> : <div className="user-placeholder" aria-label={`${firstName || "New member"} profile photo`}><span>{`${firstName?.[0] || "D"}${lastName?.[0] || ""}`}</span><small>DEV COMMUNITY</small></div>}
        <div className="photo-overlay" />
        <span className="photo-label">{viewer?.isPremium && !hideActions && !actions ? "✦  PREMIUM DISCOVERY" : "✦  DEV COMMUNITY"}</span>
      </div>
      <div className="user-card-info">
        <h2 className="user-name">{firstName} {lastName}{age ? `, ${age}` : ""}</h2>
        <div className="user-meta"><span>{gender || "Developer"}</span><span>·</span><span>Open to meaningful connections</span></div>
        {about && <p className="user-bio">{about}</p>}
        {stacked ? null : actions ? <div className="user-card-actions">{actions}</div> : !hideActions && <div className="user-card-actions">
          <button type="button" className="swipe-action swipe-action-pass" disabled={busy} onClick={() => handleSendRequest("ignored")} aria-label="Pass on profile"><span>×</span><small>{busy && swipeExit === "left" ? "Passing…" : "Pass"}</small></button>
          <button type="button" className="swipe-action swipe-action-like" disabled={busy} onClick={() => handleSendRequest("interested")} aria-label="Show interest"><span>♥</span><small>{busy && swipeExit === "right" ? "Sending…" : "Interested"}</small></button>
        </div>}
        {!stacked && !hideActions && !actions && <p className="swipe-hint"><span>←</span> Swipe to pass <i>·</i> <b>Swipe to connect</b> <span>→</span></p>}
      </div>
    </article>
  );
};

export default UserCard;
