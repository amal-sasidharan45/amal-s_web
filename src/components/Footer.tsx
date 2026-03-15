import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer>
      <div className="social-icons">
        <a href="https://github.com/amal-sasidharan45" target="_blank" rel="noreferrer">
          <GitHubIcon />
        </a>
        <a href="https://www.linkedin.com/in/amal-m-2a1b6425a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
          <LinkedInIcon />
        </a>
        <a href="https://www.instagram.com/amalsasidharan_/" target="_blank" rel="noreferrer">
          <InstagramIcon />
        </a>
      </div>
      <p>
        © {new Date().getFullYear()} All rights reserved. 
      </p>
    </footer>
  );
}

export default Footer;