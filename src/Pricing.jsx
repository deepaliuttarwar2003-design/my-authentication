import React, { useState } from "react";
import "./pricing.css";

const Pricing = () => {
  const [billing, setBilling] = useState("monthly");

  // We created a simple "Map" to decide which ID is popular for each tab
  const popularPlanId = {
    monthly: 2,   // ID 2 (Pro) is popular on Monthly
    quarterly: 3, // ID 3 (Ultimate) is popular on Quarterly
    yearly: 4     // ID 4 (Business) is popular on Yearly
  };

  const plans = [
    {
      id: 1,
      name: "Free",
      prices: { monthly: 0, quarterly: 0, yearly: 0 },
      credits: "15K AI Credits",
      profiles: "3 Profiles",
      support: false,
      conversation: false,
    },
    {
      id: 2,
      name: "Pro",
      prices: { monthly: 1199, quarterly: 2999, yearly: 9999 },
      credits: "150K AI Credits",
      profiles: "5 Profiles",
      support: true,
      conversation: false,
    },
    {
      id: 3,
      name: "Ultimate",
      prices: { monthly: 2999, quarterly: 7999, yearly: 24999 },
      credits: "1.5M AI Credits",
      profiles: "7 Profiles",
      support: true,
      conversation: true,
    },
    {
      id: 4,
      name: "Business",
      prices: { monthly: 8999, quarterly: 23999, yearly: 79999 },
      credits: "7.5M AI Credits",
      profiles: "10 Profiles",
      support: true,
      conversation: true,
    },
  ];

  return (
    <div className="pricing-wrapper">
      <h1 className="pricing-title">Upgrade Plan</h1>

      <div className="billing-toggle">
        {["monthly", "quarterly", "yearly"].map((type) => (
          <button
            key={type}
            className={billing === type ? "active" : ""}
            onClick={() => setBilling(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => {
          // CHECK: Is this specific plan the popular one for the current billing cycle?
          const isPopular = plan.id === popularPlanId[billing];

          return (
            <div
              key={plan.id}
              className={`pricing-card ${isPopular ? "popular" : ""}`}
            >
              {isPopular && <div className="badge">Most Popular</div>}

              <h2 className="plan-name">{plan.name}</h2>

              <h3 className="price">
                ₹{plan.prices[billing].toLocaleString()}
                <span>
                  /{billing === "monthly" ? "mo" : billing === "quarterly" ? "qtr" : "yr"}
                </span>
              </h3>

              <div className="features">
                <p>✓ {plan.credits}</p>
                <p>✓ {plan.profiles}</p>
                <p style={{ opacity: plan.support ? 1 : 0.4 }}>
                  {plan.support ? "✓ Priority Support" : "✕ No Priority Support"}
                </p>
                <p style={{ opacity: plan.conversation ? 1 : 0.4 }}>
                  {plan.conversation ? "✓ AI Conversation" : "✕ No AI Conversation"}
                </p>
              </div>

              <button className="pricing-btn">
                {plan.name === "Free" ? "Start Free" : `Choose ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Pricing;