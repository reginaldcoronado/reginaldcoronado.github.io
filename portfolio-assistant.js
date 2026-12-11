/**
 * CORONA CUT STUDIO // Interactive Portfolio Skill & Career Assistant
 * Zero-dependency client-side career concierge for Reginald G. Coronado
 * Canonical Hub: https://reginaldcoronado.github.io/
 */
(function () {
  const container = document.getElementById("reginald-assistant");
  if (!container) return;

  const KNOWLEDGE_BASE = {
    overview: {
      label: "Executive Summary",
      reply:
        "<strong>Reginald G. Coronado</strong> is an IT Service Desk Analyst, L2 Technical Support Specialist, and Network Operations Engineer with <strong>15+ years of enterprise IT &amp; telecom experience (2011–2026)</strong> (Unisys, Atos/WebHelp/Concentrix supporting McDonald's Ops Tech, Comcast, and Verizon)—grounded in 1999 programming/web development training and backed by 20 years of operations, MIS systems, and leadership experience."
    },
    workingStudent: {
      label: "Education & Work Ethic",
      reply:
        "<strong>Working Student Grit &amp; Academic Foundation:</strong> Reginald financed and completed his <strong>BA in Anthropology at the University of the Philippines (UP) Diliman (1991–1995)</strong> and his <strong>BSBA in Marketing &amp; Management at PSBA Quezon City (1996–2002)</strong> while working full-time—closing <strong>150 paid &amp; turned-over real estate properties</strong> at Dragon Estate Development Corp., leading sales training at PILVIC Contractors, earning his <strong>Philippine Stock Exchange (PSE) Licensed Forex &amp; Commodities Trader</strong> credential at Eastern Vanguard Futures (1993–1994), and landing major government/infrastructure contracts at CONMARK—before completing formal programming, database, and web design training at <strong>Informatics Computer Institute (1999)</strong>."
    },
    itsm: {
      label: "L2 Support & ITSM",
      reply:
        "<strong>24x7x365 L1/L2 Enterprise Support (2019–Present):</strong> Supporting global McDonald's Store &amp; Operations Technology across <strong>Unisys, Concentrix, WebHelp, and Atos</strong>. Specializes in complex incident management, Root Cause Analysis (RCA), repairing corrupt POS/back-office databases (NewPOS, eRestaurant, ISP, RFM, Aux), swapping corrupt executables, authoring custom scripts/workarounds, and supporting Special Venue &amp; Tech Seed rollouts."
    },
    networking: {
      label: "Cisco, VoIP & Telecom",
      reply:
        "<strong>Network &amp; Telecom Engineering (2011–2019):</strong> Served as <strong>Tier II WiFi &amp; VoIP Network Engineer</strong> for Comcast (Western New England / Greater Boston via West Contact Services, 2014–2019) and <strong>Broadband &amp; Ethernet Network Engineer II / SME</strong> for Verizon's Circuit Test &amp; Install Group (via Sykes Asia, 2011–2014)—provisioning Ethernet, DS3, OCN, and SONET/WAVE circuits and configuring Cisco, Juniper, Nortel, Alcatel-Lucent, and Fujitsu hardware."
    },
    iam: {
      label: "Active Directory & IAM",
      reply:
        "<strong>Identity, Access &amp; Compliance:</strong> Certified in <strong>Atos IDM AIMS Awareness (June 2020)</strong> with hands-on Windows OS and Active Directory administration. Built the interactive <strong>Studio Active Directory &amp; RBAC</strong> simulator (<code>DC=coronacut,DC=studio</code>) demonstrating 5 Organizational Units, AGDLP group nesting, RFC 2849 LDIF inspection, and least-privilege session enforcement."
    },
    studio: {
      label: "Web Apps & Video Suite",
      reply:
        "<strong>Full-Stack Browser Ecosystem:</strong> Building on 1999 Informatics training (Visual Basic, HTML, CMS, SEO, MS Access/Project), Reginald engineered zero-dependency browser tools including <strong>Corona Cut Studio (v14.2.0)</strong>, <strong>Corona Forge (v1.4.3)</strong>, <strong>SiTa (v1.6.0)</strong>, and <strong>Ofis DeskPal (v1.0.0)</strong>—100% client-side, privacy-first, and WCAG 2.1 AA aligned."
    },
    availability: {
      label: "Contact & Availability",
      reply:
        "<strong>Connect with Reginald:</strong> Based in Alaminos, Laguna, Philippines and experienced in 24x7x365 global remote operations across US and international time zones. Reach out directly via email at <a href='mailto:reginaldcoronado@gmail.com' style='color:#ff4d4d;font-weight:700;'>reginaldcoronado@gmail.com</a> or LinkedIn at <a href='https://www.linkedin.com/in/regcor2726' target='_blank' rel='noopener noreferrer' style='color:#ff4d4d;font-weight:700;'>linkedin.com/in/regcor2726</a>."
    }
  };

  function resolveIntent(query) {
    const q = query.toLowerCase().trim();
    if (!q) return KNOWLEDGE_BASE.overview;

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
      return KNOWLEDGE_BASE.workingStudent;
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
      return KNOWLEDGE_BASE.itsm;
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
      return KNOWLEDGE_BASE.networking;
    }

    if (
      q.includes("active directory") ||
      q.includes("rbac") ||
      q.includes("iam") ||
      q.includes("idm") ||
      q.includes("aims") ||
      q.includes("security") ||
      q.includes("access") ||
      q.includes("agdlp")
    ) {
      return KNOWLEDGE_BASE.iam;
    }

    if (
      q.includes("video") ||
      q.includes("corona cut") ||
      q.includes("corona forge") ||
      q.includes("sita") ||
      q.includes("deskpal") ||
      q.includes("app") ||
      q.includes("web") ||
      q.includes("html") ||
      q.includes("edit")
    ) {
      return KNOWLEDGE_BASE.studio;
    }

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire") ||
      q.includes("available") ||
      q.includes("remote") ||
      q.includes("linkedin") ||
      q.includes("schedule")
    ) {
      return KNOWLEDGE_BASE.availability;
    }

    return KNOWLEDGE_BASE.overview;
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
    <div class="assistant-output" id="assistant-output" role="status" aria-live="polite">
      ${KNOWLEDGE_BASE.overview.reply}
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

  const outputEl = document.getElementById("assistant-output");
  const inputEl = document.getElementById("assistant-input");
  const askBtn = document.getElementById("assistant-ask-btn");
  const chips = container.querySelectorAll(".assistant-chip");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const key = chip.getAttribute("data-intent");
      const entry = KNOWLEDGE_BASE[key] || KNOWLEDGE_BASE.overview;
      outputEl.innerHTML = entry.reply;
    });
  });

  function handleCustomQuery() {
    const matched = resolveIntent(inputEl.value);
    chips.forEach((c) => {
      c.classList.toggle("active", KNOWLEDGE_BASE[c.getAttribute("data-intent")] === matched);
    });
    outputEl.innerHTML = matched.reply;
  }

  askBtn.addEventListener("click", handleCustomQuery);
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCustomQuery();
    }
  });
})();