import EditProfile from "./EditProfile";
import { useSelector } from "react-redux";

const Profle = () => {
  const user = useSelector((store) => store.user);
  return (
    <div className="page">
      <div className="page-heading"><div><span className="page-kicker">Make it yours</span><h1 className="page-title">Your profile</h1><p className="page-subtitle">A few details help the right people get to know you.</p></div></div>
      {user && <EditProfile user={user} />}
    </div>
  )
};

export default Profle;
