import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailIcon from "@mui/icons-material/Mail";
import PhoneIcon from "@mui/icons-material/Phone";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/TranTruongMMCII",
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/trantruongmmcii",
    Icon: LinkedInIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/TranTruongMMCII",
    Icon: FacebookIcon,
  },
  {
    label: "Email",
    href: "mailto:truong.tranvandan@gmail.com",
    Icon: MailIcon,
  },
];

const phone = { label: "Phone", href: "tel:+84337198206", Icon: PhoneIcon };

function SocialLinks({ withPhone = false }: { withPhone?: boolean }) {
  return (
    <>
      {(withPhone ? [...links, phone] : links).map(({ label, href, Icon }) => {
        // mailto: and tel: open an app, so a new tab would only sit there blank.
        const isWebPage = href.startsWith("https:");
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={isWebPage ? "_blank" : undefined}
            rel={isWebPage ? "noreferrer" : undefined}
          >
            <Icon />
          </a>
        );
      })}
    </>
  );
}

export default SocialLinks;
