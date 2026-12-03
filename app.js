// Operation First 20: GNC Master Blueprint to 1,000 Clients
(() => {
  "use strict";

  // =========================================================================
  // 1. COPY DISPATCH & 5 TEAM DELIVERABLES CHECKLIST
  // =========================================================================
  const copyDispatchBtn = document.getElementById("copyDispatchBtn");
  const dispatchText = document.getElementById("dispatchText");
  copyDispatchBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(dispatchText.textContent).then(() => {
      copyDispatchBtn.textContent = "Copied Dispatch";
      setTimeout(() => (copyDispatchBtn.textContent = "Copy Dispatch"), 1800);
    });
  });

  function renderChecklist(containerId, storageKey, items, progressEl) {
    const container = document.getElementById(containerId);
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");

    function updateProgress() {
      if (!progressEl) return;
      const doneCount = items.filter((_, idx) => Boolean(saved[idx])).length;
      progressEl.textContent = `${doneCount} / ${items.length} complete`;
    }

    container.innerHTML = "";
    items.forEach((text, idx) => {
      const label = document.createElement("label");
      label.className = `check-item${saved[idx] ? " is-done" : ""}`;
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(saved[idx]);
      cb.addEventListener("change", () => {
        saved[idx] = cb.checked;
        localStorage.setItem(storageKey, JSON.stringify(saved));
        label.classList.toggle("is-done", cb.checked);
        updateProgress();
      });
      const span = document.createElement("span");
      span.textContent = text;
      label.appendChild(cb);
      label.appendChild(span);
      container.appendChild(label);
    });
    updateProgress();
  }

  renderChecklist("deliverablesList", "op20_deliverables", [
    "1. One source-backed GNC package sheet (marking unpublished terms as unresolved).",
    "2. One actual prospect audit and live demonstration ready.",
    "3. One client onboarding and recurring-delivery checklist.",
    "4. Staging website copy and direct booking path ('Book a Google Visibility Review').",
    "5. Complete cost sheet identifying existing access vs. subscriptions needed."
  ]);

  // =========================================================================
  // 2. LIVE MARGIN & SCALE SIMULATOR (20 TO 1,000 CLIENTS)
  // =========================================================================
  const managedEl = document.getElementById("managedClients");
  const priceEl = document.getElementById("avgPrice");
  const diyEl = document.getElementById("diyClients");
  const citationsEl = document.getElementById("includeCitations");

  const managedVal = document.getElementById("managedClientsVal");
  const priceVal = document.getElementById("avgPriceVal");
  const diyVal = document.getElementById("diyClientsVal");

  const outRevenue = document.getElementById("outRevenue");
  const outPaige = document.getElementById("outPaige");
  const outCitations = document.getElementById("outCitations");
  const outMargin = document.getElementById("outMargin");

  function fmtMoney(n) {
    return `$${Math.round(n).toLocaleString("en-US")}/mo`;
  }

  function updateCalculator() {
    const managed = Number(managedEl.value);
    const price = Number(priceEl.value);
    const diy = Number(diyEl.value);
    const useCitations = citationsEl.checked;

    managedVal.textContent = managed;
    priceVal.textContent = `$${price.toLocaleString("en-US")}`;
    diyVal.textContent = diy;

    const totalProfiles = managed + diy;
    const revenue = managed * price + diy * 275;
    const paigeCost = totalProfiles * 99;
    const partnerFee = 100;
    const citationCost = useCitations ? managed * 20 : 0;
    const margin = revenue - paigeCost - partnerFee - citationCost;

    outRevenue.textContent = fmtMoney(revenue);
    outPaige.textContent = `-${fmtMoney(paigeCost)}`;
    outCitations.textContent = citationCost > 0 ? `-${fmtMoney(citationCost)}` : "$0/mo";
    outMargin.textContent = fmtMoney(margin);
  }

  [managedEl, priceEl, diyEl, citationsEl].forEach((el) => el.addEventListener("input", updateCalculator));

  document.getElementById("resetCalcBtn").addEventListener("click", () => {
    managedEl.value = 20;
    priceEl.value = 500;
    diyEl.value = 0;
    citationsEl.checked = false;
    updateCalculator();
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      if (p === "first20") {
        managedEl.value = 20;
        priceEl.value = 500;
        diyEl.value = 0;
        citationsEl.checked = false;
      } else if (p === "pro20") {
        managedEl.value = 20;
        priceEl.value = 750;
        diyEl.value = 0;
        citationsEl.checked = true;
      } else if (p === "scale1000") {
        managedEl.value = 300;
        priceEl.value = 750;
        diyEl.value = 700;
        citationsEl.checked = true;
      }
      updateCalculator();
    });
  });

  updateCalculator();

  // =========================================================================
  // 3. 7-PART LIVE DEMONSTRATION & BREAK-EVEN CALCULATOR
  // =========================================================================
  const demoParts = [
    { num: "01", title: "Their Objective", body: "Confirm the exact services, service area, and additional high-ticket work they actually want." },
    { num: "02", title: "Their Current Position", body: "Show their Google Business Profile and the Partner Light Audit's observed ranking results." },
    { num: "03", title: "The Competitive Picture", body: "Compare real local competitors for the exact same searches and surrounding locations." },
    { num: "04", title: "Specific Work", body: "Identify the profile, review, website, or citation work covered by their matching package." },
    { num: "05", title: "Break-Even Economics", body: "Calculate what one additional completed job is worth using the owner's own profit figures." },
    { num: "06", title: "Honest Expectations", body: "Explain the 6-month organic ramp, client photo/review dependencies, and monthly reporting." },
    { num: "07", title: "Decision", body: "Present the matching package clearly and ask whether they want to move forward." }
  ];

  const demoStepsEl = document.getElementById("demoSteps");
  demoParts.forEach((d) => {
    const card = document.createElement("div");
    card.className = "demo-card";
    card.innerHTML = `<span class="demo-num">${d.num}</span><div><h4>${d.title}</h4><p>${d.body}</p></div>`;
    demoStepsEl.appendChild(card);
  });

  const beFeeEl = document.getElementById("beFee");
  const beProfitEl = document.getElementById("beProfit");
  const beJobsEl = document.getElementById("beJobs");
  const beSentenceEl = document.getElementById("beSentence");

  function updateBreakEven() {
    const fee = Number(beFeeEl.value);
    const profit = Math.max(50, Number(beProfitEl.value) || 450);
    const jobs = fee / profit;
    beJobsEl.textContent = `${jobs.toFixed(1)} jobs / month`;
    beSentenceEl.textContent = `At $${profit.toLocaleString("en-US")} profit per job, ${jobs.toFixed(1)} additional completed jobs cover the $${fee.toLocaleString("en-US")}/mo fee (break-even math, not a guarantee).`;
  }

  beFeeEl.addEventListener("change", updateBreakEven);
  beProfitEl.addEventListener("input", updateBreakEven);
  updateBreakEven();

  // =========================================================================
  // 4. MUSA VS BALINT COMPARISON, HUMMELSTOWN SCRIPT LAB & PRACTICE ROUNDS
  // =========================================================================
  const scriptCompareData = [
    {
      tab: "Opener & Angle",
      musa: "\"Hi, is this [Name]? Jason with GetNewCustomers.com here in Hummelstown. I came across your [verified HomeAdvisor/Angi listing]. Just to be clear, I'm not with them. Are you still using that service to bring in work?\"",
      balint: "\"Hey [Name], this is Jason Tierney with Get New Customers. I was looking at [Trade]s in [City], saw you have [X] reviews, and noticed you're buried on Google Maps for [high-ticket job]. Got 30 seconds?\"",
      mesh: "Use Musa's opener when the contractor is verified on Angi or HomeAdvisor (they already spend money on leads). Use Balint's opener when you find them purely on Google Maps."
    },
    {
      tab: "Discovery & Listening",
      musa: "Consultative and calm: \"How has that been working for you?\" [Listen deeply.] \"Which kinds of plumbing jobs would you like more of? Are you looking for more work right now or at capacity?\" Then reflects back: \"So you're getting [X] and what you really want is [Y]. Have I got that right?\"",
      balint: "Fast 3-question pattern-interrupt: \"How long have you been running [Company]? What job do you want more of? Do you know where you're showing up on Google Maps right now?\" Keeps pace brisk and ends every statement with a question.",
      mesh: "Musa's reflection question ('Have I got that right?') builds deep trust with skeptical owners; Balint's pace prevents rambling and keeps call control."
    },
    {
      tab: "Proof & Demonstration",
      musa: "Visual screen-share with the Partner Light Audit (no Google login needed): walks through profile checks, geographic heatmaps, competitor comparisons, and owner break-even job math on a computer now or at a booked appointment.",
      balint: "Audio-only live Google Maps lookup right on the phone (no Zoom required): types audibly, names the real top-3 competitors outranking them, scrolls to #19/#22, and teaches the 4 ranking levers in plain English.",
      mesh: "Run Balint's audio-only live lookup on every cold call to create immediate pain, then drop into Musa's Light Audit screen-share if they are at a desk or want to see the visual grid."
    },
    {
      tab: "Close & Follow-Up",
      musa: "Presents the matching package after walking through the 7-part demo and break-even math, confirms 6-month expectations, and asks if they want to proceed (or books a decision-maker review if they aren't at a computer).",
      balint: "Assumptive one-call close right on the phone: \"Month-to-month, no contract, $750 Pro plan. Do you want to use Visa or Mastercard?\" Holds 5 full seconds of silence and stays on the line through checkout.",
      mesh: "Combine Musa's honest break-even math and 6-month expectations with Balint's assumptive close and 5-second silence hold—never rush to fill the silence."
    },
    {
      tab: "When to Use Which",
      musa: "Best when the owner is paying Angi/HomeAdvisor, wants to see visual proof on a screen, has a spouse/partner who co-decides, or is considering Pro/Elite ($750 to $1,500/mo).",
      balint: "Best when you reach a decisive owner directly on mobile, they aren't in front of a computer, and you want to surface ranking pain and close Starter/Pro ($500 to $750/mo) in 10 to 15 minutes.",
      mesh: "Both scripts sell the exact same locked GNC offer (Musa Gee tiers + Paige fulfillment). The only difference is whether you close audio-only on call one or visual-first via Light Audit."
    }
  ];

  const cmpTabsEl = document.getElementById("scriptCompareTabs");
  const cmpMusaText = document.getElementById("cmpMusaText");
  const cmpBalintText = document.getElementById("cmpBalintText");
  const cmpMeshText = document.getElementById("cmpMeshText");

  function renderScriptCompare(idx) {
    const item = scriptCompareData[idx];
    cmpMusaText.textContent = item.musa;
    cmpBalintText.textContent = item.balint;
    cmpMeshText.textContent = item.mesh;
    cmpTabsEl.querySelectorAll(".chip-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
  }

  scriptCompareData.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip-btn${i === 0 ? " active" : ""}`;
    btn.textContent = item.tab;
    btn.addEventListener("click", () => renderScriptCompare(i));
    cmpTabsEl.appendChild(btn);
  });
  renderScriptCompare(0);

  const scName = document.getElementById("scName");
  const scSource = document.getElementById("scSource");
  const scGoal = document.getElementById("scGoal");
  const scriptLiveBox = document.getElementById("scriptLiveBox");

  function renderScript() {
    const n = scName.value.trim() || "[Name]";
    const s = scSource.value.trim() || "[verified listing]";
    const g = scGoal.value.trim() || "[desired jobs]";
    scriptLiveBox.innerHTML = `
      <div><strong>1. Relevant Intro & Permission:</strong> "Hi, is this ${n}? Jason with GetNewCustomers.com here in Hummelstown. I came across your ${s}. Just to be clear, I'm not with them. Are you still using that service to bring in work?" <em>[Listen.]</em></div>
      <div><strong>2. Diagnostic Questions:</strong> "How has that been working for you?" <em>[Listen and ask about their answer rather than launching into a monologue.]</em> "Which kinds of plumbing jobs would you like more of? And are you looking for more work right now, or are you already at capacity?"</div>
      <div><strong>3. Reflect Their Problem:</strong> "So you're getting [their situation], and what you really want is more ${g}. Have I got that right?"</div>
      <div><strong>4. Direct Inquiries Bridge:</strong> "Our service focuses on improving how your business shows up when local customers search for those services, so customers can contact your business directly."</div>
      <div><strong>5. Demonstrate Now or Book:</strong> "I can walk you through your current Google visibility, what the audit actually finds, and what we would work on. Are you in front of a computer and able to look now?" <em>[If yes: demonstrate. If no: lock a specific time and confirm who else should be involved.]</em></div>
    `;
  }

  [scName, scSource, scGoal].forEach((el) => el.addEventListener("input", renderScript));
  renderScript();

  const masteryRounds = [
    {
      q: "Round 1: You want to run a live visibility demonstration on a cold call before asking the owner to sign up. Which Merchynt audit do you use?",
      options: [
        "The Free Owner-Facing Audit (ask them to log into their Google account on the phone).",
        "The Partner Light Audit (works without the prospect signing into Google or granting profile access)."
      ],
      correct: 1,
      why: "The Agency Partner Program includes 50 monthly credits for Light Audits that work with zero prospect login."
    },
    {
      q: "Round 2: At published supplier rates, what is your gross margin before labor for 20 Starter clients at $500/mo (without citations)?",
      options: [
        "$7,920/mo ($10,000 revenue minus $1,980 Paige licenses and $100 Agency Partner fee).",
        "$9,900/mo ($100 covers all 20 client profiles)."
      ],
      correct: 0,
      why: "Paige is $99/GBP/month per client ($1,980 for 20) plus $100/mo for the Agency Partner Program."
    },
    {
      q: "Round 3: A prospect asks if you already manage 300 plumbing companies like Musa Gee. How do you respond?",
      options: [
        "Claim Web Rank Digital's 1,000 clients as your team's track record to build authority.",
        "Use your truthful GetNewCustomers.com identity in Hummelstown without borrowing someone else's client count or results."
      ],
      correct: 1,
      why: "Never claim Musa's clients or results as your own. The truthful script works cleanly on live audit proof."
    },
    {
      q: "Round 4: Why can't we treat the interview clip's 'no contracts' line as our complete written agreement yet?",
      options: [
        "Because Web Rank Digital's published website terms describe 4-week billing, advance cancellation notice, and possible contract obligations.",
        "Because Merchynt forbids month-to-month billing."
      ],
      correct: 0,
      why: "Mark unpublished contract, setup fee, and Elite guarantee conditions as unresolved until verified from source docs."
    },
    {
      q: "Round 5: A contractor's contribution profit per water heater job is $500, and they are looking at the $750/mo Pro plan. How do you frame the math?",
      options: [
        "Promise them 10 new water heater jobs in the first 30 days.",
        "Show the break-even math: $750 divided by $500 profit = 1.5 additional jobs to cover the fee, framed as break-even math rather than a guarantee."
      ],
      correct: 1,
      why: "Always use the owner's real numbers for break-even calculation and keep honest 6-month organic ramp expectations."
    },
    {
      q: "Round 6: What happens to the Estimate Follow-Up Map funnel on GetNewCustomers.com?",
      options: [
        "Retire it as the main offer, preserve the approved visual design, and switch the main CTA to 'Book a Google Visibility Review'.",
        "Rebuild the entire website from scratch and delete the GoHighLevel calendar."
      ],
      correct: 0,
      why: "Keep the approved design, logo, hero video, and calendar work; only change the offer and booking journey."
    }
  ];

  let quizIdx = 0;
  const clearedRounds = new Set();
  const masteryReadout = document.getElementById("masteryReadout");
  const quizCounter = document.getElementById("quizCounter");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");

  function renderQuiz() {
    const item = masteryRounds[quizIdx];
    quizCounter.textContent = `Round ${quizIdx + 1} of ${masteryRounds.length}`;
    quizQuestion.textContent = item.q;
    quizOptions.innerHTML = "";
    quizFeedback.hidden = true;

    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const all = quizOptions.querySelectorAll(".option-btn");
        all.forEach((b) => (b.disabled = true));
        if (i === item.correct) {
          btn.classList.add("is-correct");
          quizFeedback.className = "quiz-feedback pass";
          quizFeedback.textContent = `Cleared: ${item.why}`;
          clearedRounds.add(quizIdx);
          masteryReadout.textContent = `${clearedRounds.size} / 6 rounds cleared`;
        } else {
          btn.classList.add("is-wrong");
          all[item.correct].classList.add("is-correct");
          quizFeedback.className = "quiz-feedback warn";
          quizFeedback.textContent = `Review: ${item.why}`;
        }
        quizFeedback.hidden = false;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn-secondary btn-sm";
        nextBtn.style.marginTop = "8px";
        nextBtn.textContent = quizIdx < masteryRounds.length - 1 ? "Next Round" : "Restart Rounds";
        nextBtn.addEventListener("click", () => {
          quizIdx = (quizIdx + 1) % masteryRounds.length;
          renderQuiz();
        });
        quizOptions.appendChild(nextBtn);
      });
      quizOptions.appendChild(btn);
    });
  }
  renderQuiz();

  // =========================================================================
  // 5. ONBOARDING CHECKLIST & 5 UNRESOLVED GAPS
  // =========================================================================
  renderChecklist(
    "onboardingList",
    "op20_onboarding",
    [
      "1. Obtain authorized Google Business Profile access.",
      "2. Confirm accurate business details, services, and service areas.",
      "3. Select relevant service keywords and geographic tracking area (usually 3 cities).",
      "4. Review proposed profile and service-description edits before publishing.",
      "5. Collect genuine client job photos (target 20+ monthly) and deploy QR/NFC review tools.",
      "6. Configure content and review-response approval rules.",
      "7. Set up monthly reporting, client access, and 6-month expectation milestones."
    ],
    document.getElementById("onboardProgress")
  );

  const gaps = [
    "Unresolved 1: Exact written package inclusion sheet (Starter vs Pro vs Elite quantities).",
    "Unresolved 2: Setup fees and bulk/partner discount rules.",
    "Unresolved 3: Written 4-week billing cycle and advance cancellation requirements.",
    "Unresolved 4: Complete Elite conditional guarantee terms (top-3 in 6 months or work free).",
    "Unresolved 5: Exact task boundary between Merchynt/Paige automation and GNC human oversight."
  ];

  const gapListEl = document.getElementById("gapList");
  gaps.forEach((g) => {
    const div = document.createElement("div");
    div.className = "gap-item";
    div.textContent = g;
    gapListEl.appendChild(div);
  });

  // =========================================================================
  // 6. INTERACTIVE MIND MAP & INFOGRAPHIC LIGHTBOX
  // =========================================================================
  const mmData = {
    core: {
      title: "Operation First 20: 0 to 1,000 Client Engine",
      body: "Follow Musa Gee / Web Rank Digital's published model: help local contractors win direct Google inquiries via GBP optimization, website SEO, reviews, and reporting using Paige by Merchynt.",
      rule: "Next concrete deliverable: 1 real prospect Light Audit, 1 matching priced package, and 1 onboarding checklist."
    },
    tiers: {
      title: "4-Tier Ladder ($250 DIY to $1,500+ Elite)",
      body: "Starter ($500/mo), Pro ($700 to $900/mo), Elite ($1,200 to $1,500/mo, up to $2,000), DIY Software ($250 to $300/mo), plus Optional LSA ($1,000+ ad spend & 30% fee).",
      rule: "Benchmark scale: ~300 managed-service clients and ~700 DIY software clients."
    },
    paige: {
      title: "Paige by Merchynt Unit Economics",
      body: "Published supplier rates: $99/GBP/mo + $100/mo Agency Partner Program (white-label + 50 Light Audit credits + Musa training) + $20/profile/mo partner citations.",
      rule: "20 clients at $500/mo = $10,000 revenue, $2,080 supplier cost, $7,920/mo gross margin before labor."
    },
    audit: {
      title: "Partner Light Audit Live Demonstration",
      body: "Walk through 7 steps: Objective, Current Position, Competitors, Specific Work, Owner Break-Even Math, 6-Month Expectations, and Package Decision.",
      rule: "Light Audit needs zero prospect Google login, so you can demonstrate value right on the first call."
    },
    delivery: {
      title: "7-Step Onboarding & Monthly Delivery",
      body: "GBP access, verified details, 3 target cities, profile edits, 20+ monthly client photos, QR/NFC review flow, and monthly reporting.",
      rule: "Jason owns the client relationship; bots prep work, inspect reports, and flag missing client photos."
    },
    gaps: {
      title: "Source Terms Audit (No Invented Offers)",
      body: "Obtain written package sheet, setup fees, 4-week billing/cancellation terms, and full Elite guarantee conditions directly from mentor/supplier resources.",
      rule: "Never invent contract terms or borrow Musa's client results as your own."
    },
    mesh: {
      title: "How Operation First 20 Meshes with Cold-Call Academy",
      body: "Operation First 20 locks your commercial offer, supplier math, Light Audit demo, onboarding, and GHL calendar. The Cold-Call Academy trains your phone delivery, live lookup narration, and 5-second silence close.",
      rule: "Use both studios together: prep the brief here, drill the 15-minute call in the Cold-Call Academy."
    }
  };

  const mmTitle = document.getElementById("mmTitle");
  const mmBody = document.getElementById("mmBody");
  const mmRule = document.getElementById("mmRule");

  function setNode(key) {
    const d = mmData[key];
    mmTitle.textContent = d.title;
    mmBody.textContent = d.body;
    mmRule.textContent = d.rule;
    document.querySelectorAll(".mm-node").forEach((n) => n.classList.toggle("active", n.dataset.node === key));
  }

  document.querySelectorAll(".mm-node").forEach((n) => n.addEventListener("click", () => setNode(n.dataset.node)));
  setNode("core");

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".info-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = card.querySelector("strong").textContent;
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // =========================================================================
  // 7. EXECUTION ORDER & PROSPECT RECORD TRACKER
  // =========================================================================
  renderChecklist(
    "executionList",
    "op20_execution",
    [
      "1. Send the Offer Direction Change dispatch to GrokBot Chief of Staff and Codex.",
      "2. Check existing memberships for Merchynt access and document exact setup cost.",
      "3. Obtain missing written package, billing, and Elite guarantee terms from source docs.",
      "4. Prepare one real local plumber Light Audit and rehearse the 7-part demonstration.",
      "5. Finish and test the branded Eastern-time booking path ('Book a Google Visibility Review').",
      "6. Start manual Google Maps + verified Angi/HomeAdvisor calls from Hummelstown.",
      "7. Measure paid clients, retention, and real fulfillment costs on the road to 20 clients."
    ],
    document.getElementById("execProgress")
  );

  const practiceSampleProspects = [
    { company: "[PRACTICE SAMPLE] Keystone Plumbing (Dave)", phone: "717-555-0142 (Sample)", jobs: "Practice example only (not exported)", next: "Add real prospects above" }
  ];

  function isLegacyOp20Sample(str) {
    const val = String(str || "");
    return val.startsWith("[FICTIONAL SAMPLE]") || val.includes("Keystone Plumbing (Dave)") || val.includes("Susquehanna Drain");
  }

  function safeParseOp20(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function csvCell(val) {
    let s = String(val ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  }

  // Preserve existing saved browser entries without clearing storage
  const prospects = safeParseOp20("op20_prospects");
  const prospectTableBody = document.getElementById("prospectTableBody");

  function renderProspects() {
    prospectTableBody.textContent = "";
    const realRows = prospects.filter((p) => !isLegacyOp20Sample(p.company));
    const legacyRows = prospects.filter((p) => isLegacyOp20Sample(p.company));

    if (realRows.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.textContent = "No real prospects saved yet in this browser. CSV export includes only your real saved entries.";
      tr.appendChild(td);
      prospectTableBody.appendChild(tr);
    }

    realRows.forEach((p) => {
      const tr = document.createElement("tr");
      [p.company, p.phone, p.jobs, p.next].forEach((val, idx) => {
        const td = document.createElement("td");
        if (idx === 0) {
          const strong = document.createElement("strong");
          strong.textContent = String(val || "");
          td.appendChild(strong);
        } else {
          td.textContent = String(val || "");
        }
        tr.appendChild(td);
      });
      prospectTableBody.appendChild(tr);
    });

    const sampleDisplay = legacyRows.length > 0 ? legacyRows : practiceSampleProspects;
    sampleDisplay.forEach((p) => {
      const tr = document.createElement("tr");
      tr.style.opacity = "0.72";
      const label = String(p.company || "").includes("SAMPLE") ? p.company : `[PRACTICE SAMPLE] ${p.company}`;
      [label, p.phone, p.jobs, p.next].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = String(val || "");
        tr.appendChild(td);
      });
      prospectTableBody.appendChild(tr);
    });
  }

  document.getElementById("prospectForm").addEventListener("submit", (e) => {
    e.preventDefault();
    prospects.unshift({
      company: document.getElementById("prCompany").value.trim(),
      phone: document.getElementById("prPhone").value.trim(),
      jobs: document.getElementById("prJobs").value.trim(),
      next: document.getElementById("prNext").value.trim()
    });
    localStorage.setItem("op20_prospects", JSON.stringify(prospects));
    e.target.reset();
    renderProspects();
  });

  const exportProspectsBtn = document.getElementById("exportProspectsBtn");
  exportProspectsBtn.addEventListener("click", () => {
    const realRows = prospects.filter((p) => !isLegacyOp20Sample(p.company));
    if (realRows.length === 0) {
      exportProspectsBtn.textContent = "No Real Rows";
      setTimeout(() => (exportProspectsBtn.textContent = "Copy CSV"), 1800);
      return;
    }
    const rows = [
      "Company,Phone/Source,Marketing & Jobs,Outcome/Next",
      ...realRows.map((p) => [csvCell(p.company), csvCell(p.phone), csvCell(p.jobs), csvCell(p.next)].join(","))
    ];
    navigator.clipboard.writeText(rows.join("\n")).then(() => {
      exportProspectsBtn.textContent = "Copied CSV";
      setTimeout(() => (exportProspectsBtn.textContent = "Copy CSV"), 1800);
    });
  });

  renderProspects();
})();
