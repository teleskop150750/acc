import siteHeader from "./site-header.module.css";
import { HeartIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className={siteHeader.logo} aria-label="Рядом — к занятиям">
      <span className={siteHeader.logoMark}>
        <HeartIcon size={20} fill="currentColor" />
      </span>
      <span>
        рядом<span className={siteHeader.logoDot}>.</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className={siteHeader.root}>
      <div className={siteHeader.inner}>
        <Logo />
        <span className={siteHeader.note}>
          Занимаемся вместе, в своём темпе <HeartIcon className={siteHeader.noteIcon} size={15} />
        </span>
      </div>
    </header>
  );
}
