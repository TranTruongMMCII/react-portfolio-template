import "../assets/styles/Footer.scss";
import SocialLinks from "./SocialLinks";

function Footer() {
  return (
    <footer>
      <div>
        <SocialLinks withPhone />
      </div>
      <p>
        Based on a template by{" "}
        <a
          href="https://github.com/yujisatojr/react-portfolio-template"
          target="_blank"
          rel="noreferrer"
        >
          Yuji Sato
        </a>{" "}
        💜
      </p>
      <p>
        Thank you for your template 🙇‍♂️.{" "}
        <a
          href="https://github.com/TranTruongMMCII/react-portfolio-template"
          target="_blank"
          rel="noreferrer"
        >
          Hạ Vy
        </a>{" "}
        ❤️
      </p>
    </footer>
  );
}

export default Footer;
