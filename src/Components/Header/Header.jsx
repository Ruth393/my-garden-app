import React from "react";
import "./Header.css";

export default function SiteHeader({ title = "הגינה שלי!" }) {
  const siteTitle = title.trim();
  return (
    <header className="site-header" role="banner" aria-label="הכותרת הראשית">
      <div className="site-header__inner">
        <h1 className="site-header__title">{siteTitle}</h1>
        <nav className="site-header__nav" aria-label="תפריט ראשי">
          <button className="btn btn--theme" type="button" aria-pressed="false">✨ נושא</button>
        </nav>
      </div>
    </header>
  );
}