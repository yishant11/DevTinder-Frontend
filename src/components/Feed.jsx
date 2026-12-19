import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import BASE_URL from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (feed) return undefined;
    let active = true;
    axios.get(`${BASE_URL}/user/feed`, { withCredentials: true })
      .then((res) => { if (active) { dispatch(addFeed(res.data.data)); setLoadError(false); } })
      .catch((error) => { console.error("Unable to load discover feed", error); if (active) setLoadError(true); });
    return () => { active = false; };
  }, [feed, dispatch, retry]);

  return <section className="feed-layout">
    <div className="feed-copy">
      <span className="page-kicker">DEV COMMUNITY · DISCOVER</span>
      <h1>Meet someone <span>great.</span></h1>
      <p>Swipe through developers and find your next connection.</p>
    </div>
    <div className="discover-wrap">
      {feed?.length > 0 ? feed.slice(0, 3).map((profile, index) => <UserCard key={profile._id} user={profile} stacked={index > 0} stackDepth={index} />) : feed ? <div className="empty-state soft-panel"><div className="empty-icon">✦</div><h2>You’re all caught up</h2><p>There are no new profiles to discover right now. Check back soon for more thoughtful builders.</p></div> : loadError ? <div className="empty-state soft-panel"><div className="empty-icon">↻</div><h2>Couldn’t load profiles</h2><p>Something interrupted the connection. Give it another try.</p><button className="primary-button" onClick={() => { setLoadError(false); setRetry((count) => count + 1); }}>Try again</button></div> : <div className="empty-state"><div className="spinner" /><p style={{ marginTop: 17 }}>Finding your people…</p></div>}
    </div>
  </section>;
};
export default Feed;
