"use client";

import { connect, profile } from "@/data/profile";
import { Icon } from "./ui";

function buildVCard() {
  const [first, ...rest] = profile.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    connect.phone ? `TEL;TYPE=CELL:${connect.phone}` : "",
    `URL;TYPE=LinkedIn:${profile.linkedin}`,
    `URL;TYPE=GitHub:${profile.github}`,
    `ADR;TYPE=HOME:;;;${profile.location};;;India`,
    "END:VCARD",
  ];
  return lines.filter(Boolean).join("\r\n");
}

/** Downloads a .vcf contact card so a recruiter can save Priyanshu to their phone in one tap. */
export function SaveContact({ className = "" }: { className?: string }) {
  function save() {
    const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <button type="button" onClick={save} className={className}>
      <Icon.card />
      <span>Save contact</span>
    </button>
  );
}
