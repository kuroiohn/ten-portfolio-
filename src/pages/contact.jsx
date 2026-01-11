import "../App.css";
import PortfolioHeader from "../components/portfolio-header";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaLinkedin, FaFacebook } from "react-icons/fa";

import "./contact.css";
import Spacer from "../components/spacer";

function Contact() {
  return (
    <div className='contact-page'>
      <PortfolioHeader />

      <div className='contact-content'>
        <h1 className='uiux-title'>Contact</h1>

        <p className='uiux-description'>
          Feel free to reach out for collaborations, project inquiries, or
          opportunities. <br></br>I’m always open to connecting and discussing
          ideas.
        </p>

        <Spacer height={20} />

        <div className='contact-grid'>
          {/* EMAIL */}
          <div className='contact-card'>
            <MdEmail className='contact-icon' />
            <div>
              <h3>Email</h3>
              <a href='mailto:mendezjohnmartin@gmail.com'>
                mendezjohnmartin@gmail.com
              </a>
            </div>
          </div>

          {/* PHONE */}
          <div className='contact-card'>
            <MdPhone className='contact-icon' />
            <div>
              <h3>Phone</h3>
              <p>0964 983 4099</p>
            </div>
          </div>

          {/* LINKEDIN */}
          <div className='contact-card'>
            <FaLinkedin className='contact-icon linkedin' />
            <div>
              <h3>LinkedIn</h3>
              <a
                href='https://www.linkedin.com/in/john-martin-mendez-a6b445296/'
                target='_blank'
                rel='noreferrer'
              >
                linkedin.com/in/john-martin-mendez
              </a>
            </div>
          </div>

          {/* FACEBOOK */}
          <div className='contact-card'>
            <FaFacebook className='contact-icon facebook' />
            <div>
              <h3>Facebook</h3>
              <a
                href='https://www.facebook.com/dattebayolks'
                target='_blank'
                rel='noreferrer'
              >
                facebook.com/dattebayolks
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
