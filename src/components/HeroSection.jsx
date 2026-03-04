import React from "react";
import "./HeroSection.css";


const HeroSection = () => {
  return (
   <div>


     {/* ===== META LOGOS SECTION ===== */}
      <div className="meta-logos">

        <div className="meta-item">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
            alt="WhatsApp" 
          />
          <span>WhatsApp</span>
        </div>

        <div className="meta-item">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" 
            alt="Facebook" 
          />
          <span>Facebook</span>
        </div>

        <div className="meta-item">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" 
            alt="Instagram" 
          />
          <span>Instagram</span>
        </div>

        <div className="meta-item">
          <img 
            src="https://static.vecteezy.com/system/resources/previews/022/498/456/large_2x/3d-render-meta-chat-messenger-facebook-messenger-gradient-pink-blue-icon-bubble-isolated-on-transparent-background-free-png.png" 
            alt="Messenger" 
          />
          <span>Messenger</span>
        </div>

      </div>


<div className="meta-partner">
  <span>🟢 Official Meta Growth Partner</span>
</div>

      <section className="hero">

    


      </section>
    </div>
  );


};
export default HeroSection;