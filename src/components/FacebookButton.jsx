import { ArrowUpRight } from "lucide-react";
import { socials } from "../data/site";
import "../facebook.css";

const url = socials.find(({ name }) => name === "Facebook")?.url;

// Facebook's round logo. The white circle behind it shows through as the letter.
const Logo = () => (
  <svg viewBox="0 0 24 24" className="facebook-logo" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#fff" />
    <path
      fill="#0866ff"
      d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
    />
  </svg>
);

// The quickest way to reach me, so it gets a button of its own.
export const FacebookButton = ({ className = "" }) =>
  url ? (
    <a href={url} target="_blank" rel="noreferrer" className={`btn btn-facebook ${className}`}>
      <Logo />
      Facebook
    </a>
  ) : null;

// The same link as a card with the profile's name, for Contact.
export const FacebookCard = () =>
  url ? (
    <a href={url} target="_blank" rel="noreferrer" className="facebook-card">
      <Logo />
      <span>
        <strong>Find me on Facebook</strong>
        <small>{url.split("/").pop()}</small>
      </span>
      <ArrowUpRight size={22} aria-hidden="true" />
    </a>
  ) : null;
