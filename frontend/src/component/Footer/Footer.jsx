import "./Footer.css";
// import LinkedinIcon from "./Linkedin-icon.svg";
// import InstagramIcon from "./Instagram-icon.svg";
// import FacebookIcon from "./Facebook-icon.svg";
// import GoogleIcon from "./Google-icon.svg";
// import YouTubeIcon from "./YouTube-icon.svg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-links">
            <a href="https://www.linkedin.com/in/anshu-bhatia-52294853"
              target="_blank"
              rel="noopener noreferrer">
              <img src="./Linkedin-icon.svg" alt="Linkedin" />
              <p>Linkedin</p>
            </a>

            <a href="https://www.instagram.com/it_skills_training_institute"
              target="_blank"
              rel="noopener noreferrer">
              <img src="./Instagram-icon.svg" alt="Instagram" />
              <p>Instagram</p>
            </a>

            <a href="https://www.google.com/maps/search/?api=1&query=IT%20Skills%2C%20Gandhi%20Colony%2C%20Muzaffarnagar%2C%20Uttar%20Pradesh%20251001"
            target="_blank"
            rel="noopener noreferrer">
            <img src="./Google-icon.svg" alt="Map" />
            <p>Map</p>
            </a>
            
        </div>

        <div className="footer-heading">

          <h2>Shaping Minds, Building Futures.</h2>
          <p>Your Journey Towards Knowledge, Growth and Success start here.</p>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <img src="./Email-icon.svg" alt="Email" />
            <p><a href="mailto:iactmzn@gmail.com">iactmzn@gmail.com</a></p>
          </div>
          <div className="contact-item">
            <img src="./Contact-icon.svg" alt="Phone" />
            <p>(+91) 9897354197</p>
          </div>
          <div className="contact-item">
            <img src="./Location-icon.svg" alt="Address" />
            <p>133,Gandhi Colony Lane No.11, Muzaffarnagar (U.P) 251001 </p>
          </div> 
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Our Website. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;