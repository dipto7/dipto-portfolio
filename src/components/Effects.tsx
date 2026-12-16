"use client";

import { useEffect } from "react";
import { initContactForm } from "../scripts/form";
import { initCursor } from "../scripts/cursor";
import { initMenu } from "../scripts/menu";
import { initMotion } from "../scripts/motion";

let started = false;

/** Starts the small browser behaviours once: mobile menu, scroll animation, cursor and form. */
export default function Effects() {
  useEffect(() => {
    if (started) return;
    started = true;
    initMenu();
    initMotion();
    initCursor();
    initContactForm();
  }, []);
  return null;
}
