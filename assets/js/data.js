/* ============================================================
   Shared workshop data + tiny progress store (localStorage)
   Used by index.html (tracker) and certificate.html
   ============================================================ */
(function (global) {
  "use strict";

  // The AI Institute series — Welcome + four working sessions.
  var SESSIONS = [
    {
      id: "welcome",
      title: "Welcome & Orientation",
      tag: "Start here",
      intro: true,
      short: "Setting the table — why we gather, and the questions we'll hold",
      blurb:
        "Before the activities, the framing. We open by naming where higher ed actually stands with AI — the hype, the fear, the genuine uncertainty — and agree to treat all of it as a question worth thinking about rather than a verdict to accept.",
      acts: [
        { label: "Norms for a hard conversation" },
        { label: "Where you stand right now: a quick self-inventory" }
      ]
    },
    {
      id: "controversial",
      title: "Teaching AI as a Controversial Topic",
      tag: "Critical inquiry",
      short: "Treat AI as a topic of inquiry, not a settled answer",
      blurb:
        "There are no established best practices for integrating — or resisting — AI in education. One strong emerging practice is to teach students to engage with AI as a topic of critical inquiry. We explore ways students can learn about and with AI, methods for treating it as a contentious topic, and ideas to help them develop a stance of their own.",
      acts: [
        { label: "Provocative scenarios to spark critical conversations about AI", url: "https://docs.google.com/document/d/1x3IU7BQREc2q73tBxkE6lHkPZGdCP_fbmPFFkQBEXRc/edit?usp=sharing" },
        { label: "Sorting out AI's role in your discipline", url: "https://docs.google.com/document/d/1J0FL3VND6M1uFoGCYQFiP2fk__Hi-5mtjJ-XPbTc70I/edit?usp=sharing" }
      ]
    },
    {
      id: "preserve",
      title: "Preserving Learning in an Era of Automation",
      tag: "Analog & intention",
      short: "Find the balance that protects the core skills students need",
      blurb:
        "Many of us are exploring analog learning alongside new technology. The key is finding a balance that meaningfully preserves the skills students need before AI ever enters the room. We look at strategies — oral exams, discussion, semester-long notebooks — that keep the thinking where it belongs.",
      acts: [
        { label: "Maha Bali's playful confessions: getting students talking about how they used AI", url: "https://docs.google.com/document/d/1pwr75H9jb-cZo2JVSLZnRalssTC7cq4o2gU1CvHXmF4/edit?usp=sharing" },
        { label: "Mark Marino's Analog Sandwich", url: "https://docs.google.com/document/d/1Ar0byY8WdV-eXHwfSvPo9bNNszlL-iPdfXZjHp_Le4o/edit?usp=sharing" },
        { label: "Danielle Carr's \u201CHow to Take Notes in this Class\u201D", url: "https://docs.google.com/document/d/11ETAoN1hYcXcRE8fLISFU2tUXNz9RPev5TN5MMzEwZA/edit?usp=sharing" },
        { label: "Oral histories & interviews to resist AI", url: "https://docs.google.com/document/d/1-Rk80OkX6-GW4o7Tzu9XB5_-AIE9jiMoFnOj_bS4UZg/edit?usp=sharing" },
        { label: "Process-based workbooks: Deconstructing Calculus & Drafted", url: "https://docs.google.com/document/d/11d0pgMhpWSSmOgwE3LoFLio1PPt2-iijARgRUGpnLDo/edit?usp=sharing" }
      ]
    },
    {
      id: "agency",
      title: "Emphasizing Student Agency & Autonomy",
      tag: "Pause before you prompt",
      short: "Help students choose when — and whether — to reach for a chatbot",
      blurb:
        "AI may not be appropriate or helpful for every part of learning. When students do use it, we can help them understand the role intentionality and personal choice play. We look at activities that ask students to slow down and consider their motivations before turning to a machine.",
      acts: [
        { label: "Pause Before You Prompt", url: "https://docs.google.com/document/d/1dMqR5Lk-IHwu5A_VwRCxLiXsR4crY7cRGXcruXpxURE/edit?usp=sharing" },
        { label: "Data privacy in our AI era", url: "https://docs.google.com/document/d/1bV_fwZA8TAESLYty49LwILV7A180QjTtpqXihbpL_Os/edit?usp=sharing" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced AI Use Cases",
      tag: "Hands-on",
      short: "When the models move, the techniques move with them",
      blurb:
        "Generative AI isn't static. As models and features change, so do the techniques for using them. We work through advanced prompting and explore how you can build educational websites, simulations, and even multiplayer games with AI as a collaborator.",
      acts: [
        { label: "Research: explore information literacy with deep background", url: "https://docs.google.com/document/d/1FB87O8_BHfJ9M48LvlIl6wgiIXnv5TisAb_bDAx8FJU/edit?usp=sharing" },
        { label: "Vibe coding learning materials", url: "https://docs.google.com/document/d/1WCZyrqFdG8TNsht2athnz_xzwMeupkmqTJYyf9gFkPI/edit?usp=sharing" }
      ]
    }
  ];

  var STORE_KEY = "aii_attended_v1";

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return {};
      return JSON.parse(raw) || {};
    } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function toggle(id) {
    var s = load();
    s[id] = !s[id];
    save(s);
    return s;
  }
  function attendedIds() {
    var s = load();
    return SESSIONS.filter(function (x) { return s[x.id]; }).map(function (x) { return x.id; });
  }
  function attendedCount() { return attendedIds().length; }

  var META_KEY = "aii_cert_meta_v1";
  function loadMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveMeta(m) {
    try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) {}
  }

  global.AII = {
    SESSIONS: SESSIONS,
    load: load, save: save, toggle: toggle,
    attendedIds: attendedIds, attendedCount: attendedCount,
    loadMeta: loadMeta, saveMeta: saveMeta
  };
})(window);
