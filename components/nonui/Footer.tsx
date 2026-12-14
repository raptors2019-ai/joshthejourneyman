import { email, emailLink } from "@/lib/contact";
import { ArrowUpRight, Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build together.</h2>
        <a className="email" href={emailLink}>
          {email} <ArrowUpRight />
        </a>
        <div className="footline">
          <span>© {new Date().getFullYear()} Josh Singarayer</span>
          <a href="https://github.com/raptors2019-ai" aria-label="GitHub">
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/joshuasingarayer/"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a href="#top" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
