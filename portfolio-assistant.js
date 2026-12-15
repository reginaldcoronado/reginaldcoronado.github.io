/**
 * CORONA CUT STUDIO // Interactive Portfolio Skill & Career Assistant
 * Zero-dependency client-side career concierge for Reginald G. Coronado
 * Canonical Hub: https://reginaldcoronado.github.io/
 */
(function () {
  const container = document.getElementById("reginald-assistant");
  if (!container) return;

  let activeKey = "overview";

  const KNOWLEDGE_BASE = {
    overview: {
      label: "Executive Summary",
      reply:
        "<strong>Reginald G. Coronado</strong> is an IT Service Desk Analyst, L2 Technical Support Specialist, and Network Operations Engineer with <strong>15+ years of enterprise IT &amp; telecom experience (2011–2026)</strong> (Unisys, Atos/WebHelp/Concentrix supporting McDonald's Ops Tech, Comcast, and Verizon)—grounded in 1999 programming/web development training and backed by 20 years of operations, MIS systems, and leadership experience.",
      pitch:
        "Reginald G. Coronado — IT Service Desk Analyst | L2 Technical Support & Network Operations Engineer (15+ Years IT/Telecom: Unisys, Atos/WebHelp/Concentrix for McDonald's Ops Tech, Comcast WiFi/VoIP, Verizon Circuit Engineering; 1999 Informatics Programming/Web Training). Portfolio: https://reginaldcoronado-it.github.io/ | Hub: https://reginaldcoronado.github.io/ | Email: reginaldcoronado@gmail.com"
    },
    workingStudent: {
      label: "Education & Work Ethic",
      reply:
        "<strong>Working Student Grit &amp; Academic Foundation:</strong> Reginald financed and completed his <strong>BA in Anthropology at the University of the Philippines (UP) Diliman (1991–1995)</strong> and his <strong>BSBA in Marketing &amp; Management at PSBA Quezon City (1996–2002)</strong> while working full-time—closing <strong>150 paid &amp; turned-over real estate properties</strong> at Dragon Estate Development Corp., leading sales training at PILVIC Contractors, earning his <strong>Philippine Stock Exchange (PSE) Licensed Forex &amp; Commodities Trader</strong> credential at Eastern Vanguard Futures (1993–1994), and landing major government/infrastructure contracts at CONMARK—before completing formal programming, database, and web design training at <strong>Informatics Computer Institute (1999)</strong>.",
      pitch:
        "Resilience & Work Ethic Highlight — Reginald G. Coronado worked full-time while earning his BA in Anthropology at UP Diliman (1991–1995) and BSBA in Marketing & Management at PSBA QC (1996–2002), closing 150 real estate property turnovers, earning his PSE Licensed Forex & Commodities Trader credential, landing major infrastructure/defense accounts, and completing formal Visual Basic, HTML, CMS, SEO & MS Access/Project training at Informatics Computer Institute (1999)."
    },
    itsm: {
      label: "L2 Support & ITSM",
      reply:
        "<strong>24x7x365 L1/L2 Enterprise Support (2019–Present):</strong> Supporting global McDonald's Store &amp; Operations Technology across <strong>Unisys, Concentrix, WebHelp, and Atos</strong>. Specializes in complex incident management, Root Cause Analysis (RCA), repairing corrupt POS/back-office databases (NewPOS, eRestaurant, ISP, RFM, Aux), swapping corrupt executables, authoring custom scripts/workarounds, and supporting Special Venue &amp; Tech Seed rollouts.",
      pitch:
        "L2 ITSM & POS Recovery Highlight — Reginald G. Coronado brings 24x7x365 Tier 1/Tier 2 enterprise support experience (2019–Present across Unisys, Concentrix, WebHelp, and Atos for McDonald's Operations Technology), specializing in SLA-driven incident resolution, corrupt database repair, executable replacement, custom Shell/Perl scripting, and knowledge base authoring."
    },
    networking: {
      label: "Cisco, VoIP & Telecom",
      reply:
        "<strong>Network &amp; Telecom Engineering (2011–2019):</strong> Served as <strong>Tier II WiFi &amp; VoIP Network Engineer</strong> for Comcast (Western New England / Greater Boston via West Contact Services, 2014–2019) and <strong>Broadband &amp; Ethernet Network Engineer II / SME</strong> for Verizon's Circuit Test &amp; Install Group (via Sykes Asia, 2011–2014)—provisioning Ethernet, DS3, OCN, and SONET/WAVE circuits and configuring Cisco, Juniper, Nortel, Alcatel-Lucent, and Fujitsu hardware.",
      pitch:
        "Network & Telecom Engineering Highlight — Reginald G. Coronado has 8 years of carrier and broadband engineering experience (Comcast Tier II WiFi/VoIP Engineer, 2014–2019; Verizon Broadband & Ethernet Network Engineer II / SME, 2011–2014), configuring Cisco, Juniper, Nortel, Alcatel-Lucent, and Fujitsu elements across Ethernet, DS3, OCN, and SONET/WAVE transport."
    },
    iam: {
      label: "Active Directory & IAM",
      reply:
        "<strong>Identity, Access &amp; Compliance:</strong> Certified in <strong>Atos IDM AIMS Awareness (June 2020)</strong> with hands-on Windows OS and Active Directory administration. <strong>Studio AD &amp; RBAC</strong> and <strong>Scene Vault</strong> are owned by <strong>Corona Forge</strong> (<code>v1.4.3 &rarr; v2.0.0</code>, <code>https://corona-forge.pages.dev/edit-bay</code>), modeling enterprise directory structures, AGDLP group nesting, RFC 2849 LDIF inspection, and least-privilege session controls.",
      pitch:
        "IAM & Active Directory Highlight — Reginald G. Coronado holds Atos IDM AIMS Awareness certification (June 2020) with Windows OS & Active Directory administration experience, with Studio AD & RBAC and Scene Vault owned under Corona Forge (v1.4.3 -> v2.0.0, https://corona-forge.pages.dev/edit-bay)."
    },
    studio: {
      label: "Web Apps & Video Suite",
      reply:
        "<strong>Full-Stack Browser Ecosystem:</strong> Building on 1999 Informatics training (Visual Basic, HTML, CMS, SEO, MS Access/Project), Reginald engineered zero-dependency browser tools: <strong>Corona Cut v17.1</strong> (<code>https://corona-cut.pages.dev/edit-bay</code> — <code>edit-bay.html</code>, <code>Free (Live) &bull; Pro Labs (soon)</code>, 30s–300s synced timeline/playhead, <code>Playhead / Timeline</code> &amp; <code>Track Controls</code> tabs, clean clip ejection, <code>Grab Video Frame to Stage</code> + <code>#bay-media-notice</code>, <code>.png/.webp/.jpg</code> + original export via <code>showSaveFilePicker()</code> with fallback, <code>./corona-bridge.js</code>, and PWA cache <code>corona-cut-v17-1</code>; owns capture, cuts, looks, and add-audio-only on the Cut Bay timeline), <strong>Corona Forge</strong> (<code>v1.4.3 &rarr; v2.0.0</code>, sole owner of <strong>Cut Command</strong>, <strong>audio silencing/muting</strong>, <strong>Scene Vault</strong>, and <strong>Studio AD &amp; RBAC</strong>, plus multi-track NLE assembly, BPM beat sync, and mastering), <strong>SiTa v1.7.0</strong> (<code>https://sita-dxk.pages.dev/</code> &amp; <code>https://senior-care.sita-dxk.pages.dev/</code>), and <strong>Ofis DeskPal</strong> (<code>https://ofisdesk-pal.pages.dev</code>).",
      pitch:
        "Web Engineering & Tools Highlight — Grounded in 1999 Informatics programming/web training, Reginald G. Coronado built a zero-dependency client-side suite including Corona Cut v17.1 (https://corona-cut.pages.dev/edit-bay), Corona Forge v1.4.3 -> v2.0.0 (sole owner of Cut Command, audio silencing/muting, Scene Vault, and Studio AD & RBAC; https://corona-forge.pages.dev/edit-bay), SiTa v1.7.0 (https://sita-dxk.pages.dev/), and Ofis DeskPal (https://ofisdesk-pal.pages.dev)."
    },
    availability: {
      label: "Contact & Availability",
      reply:
        "<strong>Connect with Reginald:</strong> Experienced in 24x7x365 global remote operations across US and international time zones. Reach out directly via email at <a href='mailto:reginaldcoronado@gmail.com' style='color:#ff4d4d;font-weight:700;'>reginaldcoronado@gmail.com</a>, LinkedIn at <a href='https://www.linkedin.com/in/regcor2726' target='_blank' rel='noopener noreferrer' style='color:#ff4d4d;font-weight:700;'>linkedin.com/in/regcor2726</a>, or YouTube at <a href='https://www.youtube.com/@UtoysTvmagz' target='_blank' rel='noopener noreferrer' style='color:#ff4d4d;font-weight:700;'>@UtoysTvmagz</a>. <em>Personal street addresses, city/province locations, and phone numbers are intentionally omitted.</em>",
      pitch:
        "Contact Reginald G. Coronado — 24x7x365 Global/US Remote Ready | Email: reginaldcoronado@gmail.com | LinkedIn: https://www.linkedin.com/in/regcor2726 | YouTube: https://www.youtube.com/@UtoysTvmagz | Hub: https://reginaldcoronado.github.io/"
    }
  };

  function resolveIntent(query) {
    const q = (query || "").toLowerCase().trim();
    if (!q) return "overview";

    if (
      q.includes("working student") ||
      q.includes("education") ||
      q.includes("college") ||
      q.includes("degree") ||
      q.includes("up diliman") ||
      q.includes("diliman") ||
      q.includes("psba") ||
      q.includes("work ethic") ||
      q.includes("resilience") ||
      q.includes("grit") ||
      q.includes("quota") ||
      q.includes("forex") ||
      q.includes("pse") ||
      q.includes("trader") ||
      q.includes("informatics") ||
      q.includes("school") ||
      q.includes("university")
    ) {
      return "workingStudent";
    }

    if (
      q.includes("itsm") ||
      q.includes("l2") ||
      q.includes("tier 2") ||
      q.includes("incident") ||
      q.includes("mcdonald") ||
      q.includes("newpos") ||
      q.includes("unisys") ||
      q.includes("atos") ||
      q.includes("concentrix") ||
      q.includes("database") ||
      q.includes("helpdesk") ||
      q.includes("service desk")
    ) {
      return "itsm";
    }

    if (
      q.includes("network") ||
      q.includes("cisco") ||
      q.includes("juniper") ||
      q.includes("ccna") ||
      q.includes("voip") ||
      q.includes("wifi") ||
      q.includes("comcast") ||
      q.includes("verizon") ||
      q.includes("sonet") ||
      q.includes("ethernet") ||
      q.includes("telecom")
    ) {
      return "networking";
    }

    if (
      q.includes("active directory") ||
      q.includes("rbac") ||
      q.includes("iam") ||
      q.includes("idm") ||
      q.includes("aims") ||
      q.includes("security") ||
      q.includes("access") ||
      q.includes("agdlp") ||
      q.includes("scene vault")
    ) {
      return "iam";
    }

    if (
      q.includes("video") ||
      q.includes("corona cut") ||
      q.includes("corona forge") ||
      q.includes("cut command") ||
      q.includes("sita") ||
      q.includes("deskpal") ||
      q.includes("app") ||
      q.includes("web") ||
      q.includes("html") ||
      q.includes("edit")
    ) {
      return "studio";
    }

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire") ||
      q.includes("available") ||
      q.includes("remote") ||
      q.includes("linkedin") ||
      q.includes("youtube") ||
      q.includes("schedule")
    ) {
      return "availability";
    }

    return "overview";
  }

  function copyPitchText(text, btnEl) {
    const showCopiedState = () => {
      const originalLabel = "Copy Recruiter Pitch";
      btnEl.textContent = "Copied to Clipboard!";
      btnEl.style.background = "rgba(16, 185, 129, 0.18)";
      btnEl.style.borderColor = "rgba(16, 185, 129, 0.5)";
      btnEl.style.color = "#10b981";
      setTimeout(() => {
        btnEl.textContent = originalLabel;
        btnEl.style.background = "";
        btnEl.style.borderColor = "";
        btnEl.style.color = "";
      }, 2200);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showCopiedState).catch(() => {
        fallbackCopy(text);
        showCopiedState();
      });
    } else {
      fallbackCopy(text);
      showCopiedState();
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }

  container.className = "assistant-panel";
  container.innerHTML = `
    <div class="assistant-header">
      <h2>Interactive Portfolio &amp; Career Assistant</h2>
      <span class="assistant-badge">Client-Side Concierge</span>
    </div>
    <div class="assistant-chips" role="group" aria-label="Career Topic Quick Chips">
      <button type="button" class="assistant-chip active" data-intent="overview">Executive Summary</button>
      <button type="button" class="assistant-chip" data-intent="workingStudent">Education &amp; Work Ethic</button>
      <button type="button" class="assistant-chip" data-intent="itsm">L2 Support &amp; ITSM</button>
      <button type="button" class="assistant-chip" data-intent="networking">Cisco, VoIP &amp; Telecom</button>
      <button type="button" class="assistant-chip" data-intent="iam">Active Directory &amp; IAM</button>
      <button type="button" class="assistant-chip" data-intent="studio">Web Apps &amp; Video Suite</button>
      <button type="button" class="assistant-chip" data-intent="availability">Contact &amp; Availability</button>
    </div>
    <div class="assistant-output" role="status" aria-live="polite">
      <div id="assistant-output-text">${KNOWLEDGE_BASE.overview.reply}</div>
      <div class="no-print" style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span id="assistant-topic-label" style="font-size:0.78rem;color:var(--muted);font-weight:600;">Active Brief: Executive Summary</span>
        <button type="button" id="copy-recruiter-pitch-btn" class="btn btn-outline" style="padding:5px 12px;font-size:0.8rem;">Copy Recruiter Pitch</button>
      </div>
    </div>
    <div class="assistant-input-row">
      <input
        type="text"
        id="assistant-input"
        class="assistant-input"
        placeholder="Ask about UP Diliman working student background, L2 ITSM, Cisco/VoIP, RBAC, or web apps..."
        aria-label="Ask a question about Reginald G. Coronado's background"
      />
      <button type="button" id="assistant-ask-btn" class="btn btn-primary">Ask Assistant</button>
    </div>
  `;

  const outputTextEl = document.getElementById("assistant-output-text");
  const topicLabelEl = document.getElementById("assistant-topic-label");
  const copyPitchBtn = document.getElementById("copy-recruiter-pitch-btn");
  const inputEl = document.getElementById("assistant-input");
  const askBtn = document.getElementById("assistant-ask-btn");
  const chips = container.querySelectorAll(".assistant-chip");

  function setActiveTopic(key) {
    activeKey = KNOWLEDGE_BASE[key] ? key : "overview";
    const entry = KNOWLEDGE_BASE[activeKey];
    outputTextEl.innerHTML = entry.reply;
    topicLabelEl.textContent = `Active Brief: ${entry.label}`;
    chips.forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-intent") === activeKey);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setActiveTopic(chip.getAttribute("data-intent"));
    });
  });

  function handleCustomQuery() {
    const matchedKey = resolveIntent(inputEl.value);
    setActiveTopic(matchedKey);
  }

  askBtn.addEventListener("click", handleCustomQuery);
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCustomQuery();
    }
  });

  copyPitchBtn.addEventListener("click", () => {
    const entry = KNOWLEDGE_BASE[activeKey] || KNOWLEDGE_BASE.overview;
    copyPitchText(entry.pitch, copyPitchBtn);
  });
})();