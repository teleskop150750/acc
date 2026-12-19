import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Рядом — к занятиям">
      <span className="logo-mark">
        <Heart size={20} fill="currentColor" />
      </span>
      <span>
        рядом<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Logo />
        <span className="header-note">
          Занимаемся вместе, в своём темпе <Heart size={15} />
        </span>
      </div>
    </header>
  );
}
