(function () {
  const host = document.getElementById('reginald-assistant');
  if (!host) return;

  const topics = {
    support: {
      label: 'Remote IT Support',
      text: 'Over a decade of enterprise Remote IT Support & Complex Incident Management experience—specializing in Tier 2/3 root-cause diagnostics, SLA-driven escalation resolution, remote desktop tooling, and high-availability endpoint operations.'
    },
    networking: {
      label: 'Cisco & Juniper',
      text: 'Hands-on enterprise network troubleshooting across Cisco and Juniper routing/switching environments, VLAN segmentation, VPN/firewall tunnel diagnostics, DNS/DHCP resolution, and packet-level fault isolation.'
    },
    iam: {
      label: 'Active Directory & RBAC',
      text: 'Enterprise Identity & Access Management (IAM) administration including Active Directory OU design, AGDLP role-based access control (Account -> Global -> Domain Local -> Permission), Group Policy enforcement, and LDIF object auditing—demonstrated live in the Studio AD & RBAC module.'
    },
    editing: {
      label: 'Video Editing & Post',
      text: 'Precision non-linear video editing, multi-clip timeline pacing, LUT color grading passes, audio leveling, and motion graphics—paired with custom browser-based post-production tooling like Corona Cut Edit Bay (v13) and Scene Vault.'
    },
    availability: {
      label: 'Availability & Contact',
      text: 'Available for remote IT Support, Incident Management, Systems Administration, and Post-Production/Creative Tech opportunities. Reach out directly at reginaldcoronado@gmail.com or connect on LinkedIn (in/regcor2726).'
    }
  };

  host.className = 'assistant-panel';
  host.innerHTML = `
    <div class="assistant-header">
      <h2>Interactive Skill &amp; Career Assistant</h2>
      <span class="assistant-badge">Zero-Dependency Concierge</span>
    </div>
    <div class="assistant-chips" role="group" aria-label="Career topics">
      <button type="button" class="assistant-chip active" data-topic="support">Remote IT Support</button>
      <button type="button" class="assistant-chip" data-topic="networking">Cisco &amp; Juniper</button>
      <button type="button" class="assistant-chip" data-topic="iam">Active Directory &amp; RBAC</button>
      <button type="button" class="assistant-chip" data-topic="editing">Video Editing &amp; Post</button>
      <button type="button" class="assistant-chip" data-topic="availability">Availability &amp; Contact</button>
    </div>
    <div class="assistant-output" id="assistant-output">${topics.support.text}</div>
    <div class="assistant-input-row">
      <input type="text" id="assistant-query" class="assistant-input" placeholder="Ask about incident management, Active Directory, Cisco, video editing, or contact..." aria-label="Ask a question" />
      <button type="button" id="assistant-ask" class="btn btn-primary">Ask Assistant</button>
    </div>
  `;

  const output = document.getElementById('assistant-output');
  const input = document.getElementById('assistant-query');
  const askBtn = document.getElementById('assistant-ask');
  const chips = host.querySelectorAll('.assistant-chip');

  function setTopic(key) {
    chips.forEach((c) => c.classList.toggle('active', c.dataset.topic === key));
    if (topics[key]) output.textContent = topics[key].text;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => setTopic(chip.dataset.topic));
  });

  function handleQuery() {
    const q = (input.value || '').trim().toLowerCase();
    if (!q) return;
    if (q.includes('cisco') || q.includes('juniper') || q.includes('network') || q.includes('vpn')) {
      setTopic('networking');
    } else if (q.includes('active directory') || q.includes('rbac') || q.includes('iam') || q.includes('ldap') || q.includes('group')) {
      setTopic('iam');
    } else if (q.includes('video') || q.includes('edit') || q.includes('lut') || q.includes('corona cut') || q.includes('youtube')) {
      setTopic('editing');
    } else if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('available') || q.includes('linkedin')) {
      setTopic('availability');
    } else {
      setTopic('support');
    }
  }

  askBtn.addEventListener('click', handleQuery);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleQuery();
  });
})();
