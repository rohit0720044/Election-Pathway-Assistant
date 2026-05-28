const timelines = {
  general: [
    {
      title: "Register and verify eligibility",
      body: "The process starts with the voter list. Election offices define who is eligible, maintain voter rolls, and publish registration or update deadlines.",
      happens: ["Eligibility rules are checked against local law.", "Voters register, update addresses, or confirm their status.", "Election officials prepare the voter list used at polling places."],
      watch: ["Registration deadlines vary by jurisdiction.", "Name or address mismatches can slow down check-in.", "Use official election office sites for deadline dates."]
    },
    {
      title: "Election schedule is announced",
      body: "Officials publish the calendar: candidate filing dates, campaign periods, polling days, counting windows, and certification targets.",
      happens: ["Key dates become public.", "Parties, candidates, voters, and observers can plan around the same calendar.", "Rules for campaign conduct may begin at this stage."],
      watch: ["Some elections happen in phases.", "Local contests may follow different calendars.", "Emergency changes should be confirmed from official notices."]
    },
    {
      title: "Candidates qualify for the ballot",
      body: "Candidates or parties submit paperwork, signatures, fees, or affidavits required to appear on the ballot.",
      happens: ["Election officials review filings.", "Candidate names, parties, or symbols are finalized.", "Challenges may be handled before ballots are printed."],
      watch: ["Filing errors can remove a candidate from the ballot.", "Ballot order rules differ.", "Independent and party candidates may have different requirements."]
    },
    {
      title: "Campaigning and voter education",
      body: "Candidates campaign while election offices explain how, when, and where people can vote.",
      happens: ["Campaigns contact voters and present platforms.", "Officials publish voter guides and polling information.", "Campaign finance or conduct rules may be enforced."],
      watch: ["Misinformation can spread quickly.", "Official sources are best for voting procedures.", "Campaign messages are not the same as election administration notices."]
    },
    {
      title: "Voting begins",
      body: "Depending on local rules, voters may cast ballots by mail, early in person, or on election day.",
      happens: ["Ballots are issued to eligible voters.", "Voters mark choices and cast ballots.", "Accessibility and assistance options are provided where required."],
      watch: ["Bring required identification where applicable.", "Check polling place hours and location.", "If eligibility is questioned, provisional or challenged ballot rules may apply."]
    },
    {
      title: "Ballots are counted",
      body: "After voting, election workers count valid ballots using procedures designed for accuracy, transparency, and chain of custody.",
      happens: ["In-person, mail, early, and provisional ballots are processed under local rules.", "Vote totals are reported as they become available.", "Initial election-night totals are usually unofficial."],
      watch: ["Late-arriving valid ballots may still be counted.", "Close races can change as more ballot types are processed.", "Speed is less important than counting every valid ballot correctly."]
    },
    {
      title: "Canvass, audits, and possible recounts",
      body: "Officials reconcile records, verify totals, resolve discrepancies, and conduct audits or recounts when required.",
      happens: ["The number of voters and ballots is reconciled.", "Audits check whether systems and counts performed correctly.", "Recounts may occur in close or contested races."],
      watch: ["Audits and recounts are different processes.", "The public may be able to observe parts of the process.", "Rules vary widely by place and election type."]
    },
    {
      title: "Results are certified",
      body: "Certification is the formal step that turns verified results into official results.",
      happens: ["Local or state authorities approve final totals.", "Winning candidates or outcomes are declared according to law.", "Records are archived for transparency and future review."],
      watch: ["Certification deadlines vary.", "Legal contests can continue after certification in some systems.", "Official results may differ from election-night reports."]
    }
  ],
  us: [
    {
      title: "Register and confirm voting options",
      body: "In the United States, election administration is mostly handled by states and local jurisdictions, so registration deadlines and voting options vary.",
      happens: ["Voters register or update their registration.", "States publish options for mail, early, absentee, or Election Day voting.", "Local offices assign precincts or vote centers."],
      watch: ["Check your state election site for exact deadlines.", "Federal elections must offer provisional ballots in specific situations.", "Rules for ID and mail voting differ by state."]
    },
    {
      title: "Primaries, caucuses, and nominations",
      body: "Before the general election, parties select candidates through primaries, caucuses, conventions, or other party processes.",
      happens: ["Candidates compete for party nominations.", "Voters may need party affiliation for closed primaries.", "Nominees advance to the general election ballot."],
      watch: ["Primary rules differ by state and party.", "Presidential nominations include delegate selection.", "Local nonpartisan contests may skip this stage."]
    },
    {
      title: "Ballot preparation",
      body: "Election officials finalize ballot content, test voting systems, recruit poll workers, and send information to voters.",
      happens: ["Candidate lists and ballot measures are locked.", "Voting equipment is tested and certified under applicable rules.", "Sample ballots and voter guides may be distributed."],
      watch: ["Ballot design affects voter understanding.", "Military and overseas voting follows special timelines.", "Official sample ballots help voters prepare."]
    },
    {
      title: "Early, mail, absentee, and Election Day voting",
      body: "Voters cast ballots using the options available in their state. Election Day for U.S. presidential elections is the first Tuesday after the first Monday in November.",
      happens: ["Eligible voters check in and receive a ballot.", "Mail or absentee ballots are verified under state rules.", "In-person votes are cast at assigned polling places or vote centers."],
      watch: ["Mail ballot receipt rules vary.", "Poll closing times vary by state.", "Provisional ballots are reviewed before being counted."]
    },
    {
      title: "Unofficial results are reported",
      body: "Election-night results are preliminary. Totals can change as mail, provisional, overseas, and corrected precinct reports are added.",
      happens: ["Jurisdictions report totals as counting progresses.", "Media outlets may project winners before official results.", "Election offices continue processing valid ballots after election night."],
      watch: ["A changing total is normal, not proof of a problem.", "Close races may take longer.", "Official election offices are the source for final results."]
    },
    {
      title: "Canvass, audit, and certification",
      body: "The official canvass aggregates and confirms every valid ballot. Audits and recounts may happen before or after certification depending on state law.",
      happens: ["Election officials reconcile voters, ballots, and vote totals.", "Results are certified by local and state authorities.", "For presidential elections, Electoral College steps follow state certification."],
      watch: ["Certification dates are set by state law.", "Recounts and audits serve different purposes.", "The certified result is the official result."]
    }
  ],
  india: [
    {
      title: "Election schedule and Model Code",
      body: "In India, the Election Commission of India announces the election schedule. The Model Code of Conduct comes into force when the schedule is announced.",
      happens: ["The Commission publishes nomination, polling, and counting dates.", "Campaign conduct rules begin applying.", "Government and campaign activity face election-period restrictions."],
      watch: ["Large elections may be held in several phases.", "The Model Code guides parties and candidates.", "Official ECI notices are the source for dates."]
    },
    {
      title: "Electoral rolls and voter services",
      body: "Voter lists are prepared and updated before elections. Voters should confirm that their name, address, and polling station information are correct.",
      happens: ["Electoral rolls are maintained and revised.", "Voters can check enrollment status.", "Polling station information is published before voting."],
      watch: ["Carry accepted identification for voting.", "Polling station assignment matters.", "Corrections have deadlines."]
    },
    {
      title: "Candidate nominations and scrutiny",
      body: "Candidates file nominations, submit required affidavits, and go through scrutiny before the final candidate list is published.",
      happens: ["Nomination papers are submitted.", "Officials scrutinize documents.", "Candidates may withdraw before the final list is set."],
      watch: ["Affidavits disclose important candidate information.", "Rejected nominations can change the contest.", "Symbols and party affiliations help voters identify candidates."]
    },
    {
      title: "Campaign period",
      body: "Candidates and parties campaign while following spending, conduct, and silence-period rules.",
      happens: ["Public meetings, media, manifestos, and outreach take place.", "Authorities monitor spending and code violations.", "Campaigning stops during the legally defined silence period."],
      watch: ["Official machinery cannot be misused for campaigning.", "Paid news and misinformation are key concerns.", "Manifesto and advertisement rules apply."]
    },
    {
      title: "Polling day",
      body: "Voters go to assigned polling stations, verify identity, and cast votes using the prescribed voting method.",
      happens: ["Polling personnel manage voter check-in.", "Votes are cast and secured.", "Agents and observers may be present under rules."],
      watch: ["Check polling hours and station location.", "Assistance and accessibility arrangements may be available.", "Complaints should be routed through official channels."]
    },
    {
      title: "Counting and result declaration",
      body: "Votes are counted on the announced counting date. Results are declared after counting and verification processes are complete.",
      happens: ["Counting centers follow official procedures.", "Round-wise trends may be reported.", "Final results are declared by authorized officials."],
      watch: ["Trends are not final results.", "Close contests can require careful verification.", "Official ECI channels should be treated as authoritative."]
    }
  ]
};

const quizBank = [
  {
    question: "Why can election-night results change later?",
    options: ["More valid ballots may still be processed", "Votes are reset overnight", "Only campaign staff count ballots"],
    answer: 0
  },
  {
    question: "What does certification usually mean?",
    options: ["A candidate starts campaigning", "Verified results become official", "Voter registration opens"],
    answer: 1
  },
  {
    question: "What is the safest place to check a deadline?",
    options: ["A forwarded message", "A campaign ad", "An official election office"],
    answer: 2
  }
];

const answers = [
  {
    keys: ["register", "registration", "eligibility", "voter list", "roll"],
    text: "Registration is the step where the election office confirms who is eligible to vote and where they should vote. Deadlines and ID rules are local, so the best answer always comes from the official election office for that place."
  },
  {
    keys: ["before polling", "before voting", "campaign", "candidate", "nomination", "ballot"],
    text: "Before polling day, officials publish the election calendar, finalize candidates, prepare ballots, test systems, train workers, and tell voters where and how to vote. Campaigns are active during this period, but voting instructions should come from official sources."
  },
  {
    keys: ["unofficial", "election night", "change", "late", "mail", "provisional"],
    text: "Election-night totals are usually unofficial because some valid ballots may still need verification or counting. Mail, provisional, overseas, and corrected precinct reports can update the totals before final certification."
  },
  {
    keys: ["certification", "certify", "certified"],
    text: "Certification is the formal approval of verified results. Officials reconcile records, confirm valid ballots were included, resolve discrepancies, and then make the result official under the applicable law."
  },
  {
    keys: ["audit", "recount"],
    text: "An audit checks whether the process and count were accurate. A recount counts ballots again for a contest. The trigger, timing, and public observation rules depend on the jurisdiction."
  },
  {
    keys: ["india", "model code", "mcc", "eci"],
    text: "In India, the Election Commission announces the schedule and the Model Code of Conduct starts when that schedule is announced. The flow then moves through nominations, scrutiny, campaigning, polling, counting, and declaration of results."
  },
  {
    keys: ["us", "united states", "electoral college", "presidential"],
    text: "In U.S. federal elections, states and local offices run the mechanics. Presidential elections also include party nominations before the general election and Electoral College steps after state results are certified."
  }
];

const state = {
  mode: "general",
  index: 0,
  query: ""
};

const timelineList = document.querySelector("#timelineList");
const jurisdiction = document.querySelector("#jurisdiction");
const search = document.querySelector("#search");
const stepKicker = document.querySelector("#stepKicker");
const stepTitle = document.querySelector("#stepTitle");
const stepBody = document.querySelector("#stepBody");
const whatHappens = document.querySelector("#whatHappens");
const watchFor = document.querySelector("#watchFor");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const currentStepTitle = document.querySelector("#currentStepTitle");
const currentStepSummary = document.querySelector("#currentStepSummary");
const progressValue = document.querySelector("#progressValue");
const chatLog = document.querySelector("#chatLog");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const clearChat = document.querySelector("#clearChat");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const quizFeedback = document.querySelector("#quizFeedback");

function activeTimeline() {
  return timelines[state.mode];
}

function filteredIndexes() {
  const query = state.query.trim().toLowerCase();
  return activeTimeline()
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => {
      if (!query) return true;
      const haystack = [step.title, step.body, ...step.happens, ...step.watch].join(" ").toLowerCase();
      return haystack.includes(query);
    })
    .map(({ index }) => index);
}

function renderTimeline() {
  const indexes = filteredIndexes();
  timelineList.innerHTML = "";

  indexes.forEach((stepIndex) => {
    const step = activeTimeline()[stepIndex];
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = stepIndex === state.index ? "active" : "";
    button.innerHTML = `<span class="number">${stepIndex + 1}</span><span class="timeline-title">${step.title}</span>`;
    button.addEventListener("click", () => {
      state.index = stepIndex;
      render();
    });
    item.append(button);
    timelineList.append(item);
  });

  if (!indexes.includes(state.index) && indexes.length) {
    state.index = indexes[0];
    render();
  }
}

function renderDetail() {
  const steps = activeTimeline();
  const step = steps[state.index];
  stepKicker.textContent = `Step ${state.index + 1} of ${steps.length}`;
  stepTitle.textContent = step.title;
  stepBody.textContent = step.body;
  currentStepTitle.textContent = step.title;
  currentStepSummary.textContent = step.body;
  progressValue.textContent = state.index + 1;
  document.documentElement.style.setProperty("--progress", ((state.index + 1) / steps.length) * 100);

  whatHappens.innerHTML = step.happens.map((item) => `<li>${item}</li>`).join("");
  watchFor.innerHTML = step.watch.map((item) => `<li>${item}</li>`).join("");
  prevBtn.disabled = state.index === 0;
  nextBtn.disabled = state.index === steps.length - 1;
}

function render() {
  renderTimeline();
  renderDetail();
}

function addMessage(kind, text) {
  const node = document.createElement("div");
  node.className = `message ${kind}`;
  node.textContent = text;
  chatLog.append(node);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function answerQuestion(question) {
  const normalized = question.toLowerCase();
  const match = answers.find((entry) => entry.keys.some((key) => normalized.includes(key)));
  return match
    ? match.text
    : "A helpful way to think about elections is as a sequence: prepare the voter list, set the schedule, qualify candidates, vote, count, verify, and certify. For exact dates or rules, check the official election office for the place holding the election.";
}

function renderQuiz() {
  const quiz = quizBank[Math.floor(Math.random() * quizBank.length)];
  quizQuestion.textContent = quiz.question;
  quizFeedback.textContent = "";
  quizFeedback.className = "feedback";
  quizOptions.innerHTML = "";

  quiz.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      const correct = index === quiz.answer;
      quizFeedback.textContent = correct ? "Correct. That is the key idea." : "Not quite. Try the option tied to official verification.";
      quizFeedback.className = `feedback ${correct ? "correct" : "wrong"}`;
    });
    quizOptions.append(button);
  });
}

jurisdiction.addEventListener("change", () => {
  state.mode = jurisdiction.value;
  state.index = 0;
  state.query = "";
  search.value = "";
  render();
});

search.addEventListener("input", () => {
  state.query = search.value;
  renderTimeline();
});

prevBtn.addEventListener("click", () => {
  state.index = Math.max(0, state.index - 1);
  render();
});

nextBtn.addEventListener("click", () => {
  state.index = Math.min(activeTimeline().length - 1, state.index + 1);
  render();
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage("user", question);
  addMessage("bot", answerQuestion(question));
  chatInput.value = "";
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.question;
    chatForm.requestSubmit();
  });
});

clearChat.addEventListener("click", () => {
  chatLog.innerHTML = "";
  addMessage("bot", "Ask me about registration, candidates, polling, counting, recounts, audits, or certification.");
});

addMessage("bot", "Ask me about registration, candidates, polling, counting, recounts, audits, or certification.");
renderQuiz();
render();
