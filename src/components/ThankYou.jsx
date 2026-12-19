import { useSearchParams, Link } from "react-router-dom";
import { StarIcon, CheckBadgeIcon } from "@heroicons/react/24/solid";

const ThankYou = () => {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan") || "silver";
  const isGold = plan === "gold";
  return <section className="premium-page">
    <div className="thankyou-card soft-panel">
      <div className={`plan-medallion ${isGold ? "gold" : "silver"}`}><StarIcon /></div>
      <CheckBadgeIcon className="success-mark" />
      <span className="page-kicker">Membership confirmed</span>
      <h1 className="page-title">Thank you for joining.</h1>
      <span className={`plan-pill ${isGold ? "gold" : "silver"}`}>{isGold ? "Gold" : "Silver"} member</span>
      <p className="page-subtitle">Your {isGold ? "Gold" : "Silver"} membership is ready. Enjoy getting to know the community.</p>
      <Link to="/feed" className="primary-button">Back to Discover →</Link>
    </div>
  </section>;
};
export default ThankYou;
