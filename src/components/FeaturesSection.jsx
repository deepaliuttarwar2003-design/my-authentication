import { useEffect, useState } from "react";
import "./FeaturesSection.css";

export default function FeaturesSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < 6 ? prev + 1 : prev));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="features-section">
      <div className="chat-container">

      
        <div className="connection-line"></div>

        
        <div className="avatar-block left">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="AI Avatar"
            className="avatar"
          />

          {step >= 1 && <div className="bubble bubble-left bubble1">Hello 👋</div>}
          {step >= 2 && <div className="bubble bubble-left bubble2">I am your AI assistant</div>}
          {step >= 3 && <div className="bubble bubble-left bubble3">How can I help you?</div>}
        </div>

        
        <div className="avatar-block right">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt="User Avatar"
            className="avatar"
          />

          {step >= 4 && <div className="bubble bubble-right bubble4">Wow that’s cool!</div>}
          {step >= 5 && <div className="bubble bubble-right bubble5">Can you automate tasks?</div>}
          {step >= 6 && <div className="bubble bubble-right bubble6">Let’s build the future 🚀</div>}
        </div>

      </div>
    </section>
  );
}