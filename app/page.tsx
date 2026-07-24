"use client";

import { useState } from "react";
import type { CampaignBrief } from "@/lib/types";

type Memory = Record<string, string>;
const visiblePlatforms = ["instagram", "x"] as const;

export default function Home() {
  const [topic, setTopic] = useState("A Zendesk customer asked us to make vegetarian weekday lunch easier to choose.");
  const [style, setStyle] = useState("Warm, calm, and specific. Less salesy.");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [existingDraft, setExistingDraft] = useState("");
  const [feedback, setFeedback] = useState("Make the vegetarian default unmistakable, but keep the tone calm.");
  const [campaign, setCampaign] = useState<CampaignBrief | null>(null);
  const [previous, setPrevious] = useState<CampaignBrief | null>(null);
  const [memory, setMemory] = useState<Memory | null>(null);
  const [status, setStatus] = useState("Ready. No live credentials are required to rehearse the demo.");
  const [busy, setBusy] = useState(false);

  async function generate(refinement?: string) {
    setBusy(true);
    setStatus(refinement ? "Applying feedback and saving the lesson..." : "Gathering evidence, reading brand memory, and drafting...");
    try {
      const response = await fetch("/api/campaign", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ topic, style, referenceUrl: referenceUrl || undefined, existingDraft: existingDraft || undefined, refinement })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (refinement && campaign) {
        setPrevious(campaign);
        await fetch("/api/memory", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lesson: refinement }) });
      }
      setCampaign(data);
      setStatus(data.mode === "live" ? "Live Octen evidence and OpenAI drafting completed." : "Demo fixture mode: add keys later to switch this exact flow to live services.");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Could not generate the campaign."); }
    finally { setBusy(false); }
  }
  async function loadMemory() { const response = await fetch("/api/memory"); setMemory(await response.json()); }
  async function publish() { const response = await fetch("/api/publish", { method: "POST" }); const result = await response.json(); setStatus(result.message); }

  return <main>
    <header>
      <div><p className="eyebrow">GROWTHOS / VERDANT TABLE</p><h1>From customer signal to a better post.</h1></div>
      <div className={campaign?.mode === "live" ? "badge live" : "badge"}>{campaign?.mode === "live" ? "LIVE EVIDENCE" : "DEMO FIXTURE"}</div>
    </header>
    <section className="input card">
      <div><p className="eyebrow">01 / CAMPAIGN REQUEST</p><label>What should GrowthOS write about?<textarea value={topic} onChange={(event) => setTopic(event.target.value)} /></label></div>
      <div className="optional"><label>Optional style preference<input value={style} onChange={(event) => setStyle(event.target.value)} /></label><label>Optional reference URL<input value={referenceUrl} onChange={(event) => setReferenceUrl(event.target.value)} placeholder="https://..." /></label><label>Optional existing draft<textarea value={existingDraft} onChange={(event) => setExistingDraft(event.target.value)} placeholder="Paste a draft to improve" /></label></div>
      <button onClick={() => generate()} disabled={busy}>{busy ? "Working..." : "Research and draft"}</button><p className="muted">{status}</p>
    </section>
    {!campaign ? <section className="empty"><strong>One traceable loop.</strong><span>Customer signal, current evidence, brand-safe campaign, feedback remembered.</span></section> : <section className="flow">
      <article className="card evidence"><p className="eyebrow">02 / WHY THIS NOW</p><h2>{campaign.trendThesis}</h2><p>{campaign.audienceAngle}</p><div className="signal"><b>Zendesk signal {campaign.customerSignals[0]?.source === "seed" ? "(demo fixture)" : "(live)"}</b>{campaign.customerSignals[0]?.summary}</div><a href={campaign.evidence[0]?.url} target="_blank"><b>Octen evidence {campaign.evidence[0]?.provider === "octen" ? "(live)" : "(demo fixture)"}</b>{campaign.evidence[0]?.title}<small>{campaign.evidence[0]?.highlight}</small></a></article>
      <article className="card draft"><p className="eyebrow">03 / READY TO REVIEW</p><h2>{campaign.mainDraft}</h2><p className="cta">{campaign.cta}</p><div className="platforms">{visiblePlatforms.map((platform) => <div key={platform}><b>{platform}</b><p>{campaign.variants[platform]}</p></div>)}</div><p className="muted inverse">Three additional channel drafts are ready after approval.</p><button onClick={publish}>Connect X to publish via Composio</button></article>
      <article className="card learn"><p className="eyebrow">04 / TEACH GROWTHOS</p><label>What should it do differently next time?<textarea value={feedback} onChange={(event) => setFeedback(event.target.value)} /></label><button className="secondary" onClick={() => generate(feedback)} disabled={busy}>Refine and remember</button>{previous && <div className="diff"><b>Changed draft</b><del>{previous.mainDraft}</del><ins>{campaign.mainDraft}</ins></div>}<button className="link" onClick={loadMemory}>Show the saved Markdown memory</button>{memory && <pre>{memory.preferences}</pre>}</article>
    </section>}
  </main>;
}
