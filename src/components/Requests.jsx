import { useCallback, useEffect } from "react";
import axios from "axios";
import BASE_URL from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequestById } from "../utils/requestSlice";
import UserCard from "./UserCard";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.request);
  const fetchRequests = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/requests/received`, { withCredentials: true });
      dispatch(addRequest(res.data.data));
    } catch (error) { console.error("Unable to load requests", error); }
  }, [dispatch]);
  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const reviewRequest = async (status, id) => {
    try {
      await axios.post(`${BASE_URL}/request/review/${status}/${id}`, {}, { withCredentials: true });
      dispatch(removeRequestById(id));
      toast.success(status === "accepted" ? "You’re connected!" : "Request declined");
    } catch (error) { toast.error(error.response?.data?.message || "Could not update request"); }
  };

  return <section className="page">
    <div className="page-heading"><div><span className="page-kicker">A new hello</span><h1 className="page-title">Connection requests</h1><p className="page-subtitle">People who’d like to get to know you. Say hello back when it feels right.</p></div>{requests?.length > 0 && <span className="feed-badge">{requests.length} waiting</span>}</div>
    {requests == null ? <div className="empty-state"><div className="spinner" /></div> : requests.length === 0 ? <div className="empty-state soft-panel"><div className="empty-icon">✉</div><h2>No requests just yet</h2><p>When someone wants to connect, their request will show up here. Your next connection could be just around the corner.</p><Link className="primary-button" to="/feed">Discover people →</Link></div> : <div className="collection-grid">{requests.map((request) => <UserCard key={request._id} user={request.fromUserId} actions={<><button className="secondary-button action-grow" onClick={() => reviewRequest("rejected", request._id)}>Pass</button><button className="primary-button action-grow" onClick={() => reviewRequest("accepted", request._id)}>Accept ✦</button></>} />)}</div>}
  </section>;
};
export default Requests;
