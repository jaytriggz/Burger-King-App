import React from "react";
import classes from "./Layout.module.css";

function Layout({ children }) {
  return (
    <div className={classes.page}>
      <header className={classes.header}>
        <a aria-label="Burger Builder home" className={classes.brand} href="#top">
          <span className={classes.brandMark}>B<span>·</span></span>
          <span>BURGER <strong>BUILDER</strong></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#builder">Build a burger</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className={classes.headerCta} href="#builder">Let’s build <span aria-hidden="true">↗</span></a>
      </header>
      <main className={classes.content} id="top">{children}</main>
      <footer className={classes.footer}>
        <span>Burger Builder · A playful React portfolio project</span>
        <span>Designed to be delicious. Built to be explored.</span>
      </footer>
    </div>
  );
}

export default Layout;
