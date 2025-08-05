import { BadgeCheck } from "lucide-react";
import "./Pricing.scss";

const PricingCard = ({
  heading,
  tagline,
  price,
  features,
  isRecommended,
  tags,
}) => {
  return (
    <div className={`pricing-card ${isRecommended ? "recommended" : ""}`}>
      {tags.map((tag, index) => (
        <p key={index} className="pricing-card__tag">
          {tag}
        </p>
      ))}
      <h3 className="pricing-card__heading heading-m">{heading}</h3>
      <p className="pricing-card__tagline text-m">{tagline}</p>
      <p className="pricing-card__price">${price}</p>
      <p className="pricing-card__month text-m">Per Month</p>
      <button
        className={`pricing-card__button ${
          isRecommended ? "button-fill" : "button-outline"
        }`}
      >
        Choose Plan
      </button>
      <div className="hr"></div>
      <p className="pricing-card__features-h text-m">
        Include everything, plus
      </p>
      <ul className="pricing-card__features">
        {features.map((item, index) => (
          <li key={index} className="pricing-card__features__feature">
            <BadgeCheck className="icon" />
            <span className="text-m"> {item} </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingCard;
