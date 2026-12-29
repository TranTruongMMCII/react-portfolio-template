import "../assets/styles/Main.scss";
import NameWithFlag from "./FlagIcon";
import SocialLinks from "./SocialLinks";

function Main() {
  return (
    <div className="container">
      <div className="about-section">
        <div className="content">
          <div className="social_icons">
            <SocialLinks />
          </div>
          <h1>Trần Văn Đan Trường</h1>
          <div className="headline">
            <p>Software Engineer (Back-end)</p>
            <div className="aliases">
              <NameWithFlag code="GB" name="Harvey" size={32} />
              <NameWithFlag code="KR" name="하비" size={32} />
            </div>
          </div>

          <div className="mobile_social_icons">
            <SocialLinks withPhone />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
