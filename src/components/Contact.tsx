import { useState } from "react";
import { profile } from "../data/profile";
import { Icon } from "./Icons";
export default function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${profile.email}`; }
  }
  return <section className="contact-section" id="contact">
    <div className="container contact-inner">
      <div className="eyebrow"><span className="eyebrow-line" />THE NEXT CONVERSATION</div>
      <h2>Have an interesting<br/><em>engineering challenge?</em></h2>
      <p>I’m interested in meaningful conversations about frontend engineering, complex UI systems and building better products.</p>
      <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<Icon name="arrow" /></a>
      <div className="contact-actions">
        <a className="button button-primary" href={`mailto:${profile.email}?subject=Hello%20Ananda`}><Icon name="mail" /> Email me</a>
        <button className="button button-outline" onClick={copyEmail}><Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy address"}</button>
        {profile.githubUrl && <a className="button button-outline" href={profile.githubUrl} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub <Icon name="external" /></a>}
        {profile.linkedInUrl && <a className="button button-outline" href={profile.linkedInUrl} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn <Icon name="external" /></a>}
      </div>
      <div className="contact-location"><span className="status-dot" /> {profile.location}</div>
    </div>
  </section>;
}
