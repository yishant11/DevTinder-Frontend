import { useCallback, useEffect } from "react";
import axios from "axios";
import BASE_URL from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";
import UserCard from "./UserCard";
import { Link } from "react-router-dom";

const Connection = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connection);
  const fetchConnections = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/connection`, { withCredentials: true });
      dispatch(addConnection(res.data.data));
    } catch (error) { console.error("Unable to load connections", error); }
  }, [dispatch]);
  useEffect(() => { fetchConnections(); }, [fetchConnections]);

  return <section className="page">
    <div className="page-heading"><div><span className="page-kicker">Good things grow together</span><h1 className="page-title">Your connections</h1><p className="page-subtitle">People you’ve connected with. Keep growing your developer circle.</p></div>{connections && <span className="feed-badge">{connections.length} connections</span>}</div>
    {connections == null ? <div className="empty-state"><div className="spinner" /></div> : connections.length === 0 ? <div className="empty-state soft-panel"><div className="empty-icon">♡</div><h2>Your circle starts here</h2><p>When you connect with someone, you’ll find them here. Head to Discover to meet your first person.</p><Link className="primary-button" to="/feed">Discover people →</Link></div> : <div className="collection-grid">{connections.map((connection) => <UserCard key={connection._id} user={connection} hideActions />)}</div>}
  </section>;
};
export default Connection;
