import styles from "./site-header.module.css";
import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className={styles["logo"]} aria-label="Рядом — к занятиям">
      <span className={styles["logo-mark"]}>
        <Heart size={20} fill="currentColor" />
      </span>
      <span>
        рядом<span className={styles["logo-dot"]}>.</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className={styles["header"]}>
      <div className={styles["header-inner"]}>
        <Logo />
        <span className={styles["header-note"]}>
          Занимаемся вместе, в своём темпе{" "}
          <Heart className={styles["header-note-icon"]} size={15} />
        </span>
      </div>
    </header>
  );
}
