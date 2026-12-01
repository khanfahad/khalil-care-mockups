/* Khalil Care mockups: shared reference data and shared sample patients (all made up).
   Loaded by both mockups (treatment-plans.html and soap-note.html) so they show the same facts.
   One fact, one home: diagnosis, goals, phase and payer live in the plan; the note only reads them.
   In the build these lists live in admin-editable tables (Dec 1 feedback): the intervention list, the
   legal-record glossary, the assessment test list and the payer telehealth table. */
window.KC = (() => {

/* The mockups' shared "now": just after Aisha's 4:00 PM session on Wed Dec 2, 2026. */
const NOW = "2026-12-02T17:05:00";
const TODAY = NOW.slice(0, 10);

/* The five TIIP areas. Qalb is the center they feed, not an area (Dr. Fahad, Nov 28 and Dec 1).
   No excess / deficient / I'tidal per area (Dr. Fahad, Dec 1). */
const AREAS = [
  {k:"aql",   name:"'Aql",     en:"cognition", desc:"Thoughts and cognition"},
  {k:"nafs",  name:"Nafs",     en:"behavior",  desc:"Behavioral inclinations"},
  {k:"ruh",   name:"Ruh",      en:"spirit",    desc:"Spirit, meaning, connection with Allah"},
  {k:"ihsas", name:"Ihsas",    en:"emotions",  desc:"Emotions"},
  {k:"ijt",   name:"Ijtima'i", en:"social",    desc:"Social functioning"}
];
const QALB = {name:"Qalb", en:"heart"};

/* The process of change: four phases, clinician's side and patient's side. Never intervention categories. */
const PHASES = [
  {k:"murabatah",  n:1, name:"Murabatah",  gloss:"Alliance",   pt:"Inqiyad",  ptEn:"willingness to engage"},
  {k:"mukashafah", n:2, name:"Mukashafah", gloss:"Uncovering", pt:"Inkishaf", ptEn:"introspective self-awareness"},
  {k:"mualajah",   n:3, name:"Mu'alajah",  gloss:"Treatment",  pt:"I'tidal",  ptEn:"balance", sub:"takhliyah: removing what harms"},
  {k:"muwasalah",  n:4, name:"Muwasalah",  gloss:"Continuity", pt:"Ittihad",  ptEn:"integrative unity", sub:"tahliyah: building what heals"}
];

/* ===== One intervention list for plans and notes (Dec 1) =====
   name  = what the therapist picks (TIIP wording)
   areas = TIIP areas (one item can sit in more than one)
   gloss = plain English for the legal record (empty when the name is already English)
   term  = standard clinical technique term for payers. Prints only in the record, after the gloss.
           Technique terms only, never modality names (CBT, ACT, DBT). DRAFT: needs Dr. Fahad's sign-off.
   rec   = the record wording when it reads better than "name (gloss)"
   src   = "tiip" (Khalil Center's TIIP list) or "bridges" (Bridges Consortium TSC codebook, export 3040, May 29, 2020)
   Merged duplicates (Dec 1): Bridges "Empathic reflection", "Reflect feelings" → Empathic reflection and evocative responding;
   "Empty-chair" → Empty-chair (unfinished business); "Two-chair dialogue" → Two-chair self-critic work;
   both "Exposure and Response Prevention" entries → Exposure hierarchy; "Engage in cognitive restructuring" → RIDA;
   "Discuss goal striving (Mujahada)", "Promote going against unhealthy behavioral inclinations/impulses" → Mujahadah and mukhalafah;
   "Discuss behavioral retrospection (Muhasabah)", "Discuss concept of behavioral self-regulation (Muraqabah)" → Regulation through muhasabah and muraqabah;
   "Encourage spending time with spiritual individuals (Murabata)" → Suhbah (Murabatah is the alliance phase);
   "…God's remembrance (Dhikr)", "Encourage Quran recitation (tilawah)" → Salah, tilawah and dhikr;
   "Encourage charitable service", "Encourage service engagement" → Khidmah; "Assign homework" → Co-create homework assignments. */
const INTERVENTIONS = [
  /* --- TIIP: 'Aql (cognition) --- */
  {name:"RIDA", areas:["aql"], gloss:"Recognize, Identify, Decouple, Alternative formulation", term:"cognitive restructuring", src:"tiip"},
  {name:"Qur'anic reappraisal", areas:["aql"], gloss:"reframing hardship through the Qur'an as test, meaning and growth", term:"cognitive reappraisal", src:"tiip"},
  {name:"Thought records (Inkishaf)", areas:["aql"], gloss:"Inkishaf: introspective self-awareness", term:"thought records and self-monitoring", rec:"Thought records (Inkishaf: introspective self-awareness)", src:"tiip"},
  {name:"Socratic questioning", areas:["aql"], gloss:"", term:"", src:"tiip"},
  {name:"Khawatir psychoeducation", areas:["aql"], gloss:"teaching about passing thoughts", term:"psychoeducation on intrusive thoughts", src:"tiip"},
  {name:"Worry postponement and problem solving", areas:["aql"], gloss:"", term:"", src:"tiip"},
  {name:"Fiqh-informed psychoeducation", areas:["aql","ruh"], gloss:"drawing on Islamic jurisprudence", term:"psychoeducation", src:"tiip"},
  /* --- TIIP: Nafs (behavior) --- */
  {name:"Functional analysis", areas:["nafs"], gloss:"", term:"", src:"tiip"},
  {name:"Mujahadah and mukhalafah", areas:["nafs"], gloss:"striving against, and acting opposite to, unhelpful urges", term:"opposite action and urge resistance", src:"tiip"},
  {name:"Riyadhat by tadrij (small graded steps)", areas:["nafs"], gloss:"practice exercises built up in small graded steps", term:"graded behavioral activation", rec:"Riyadhat by tadrij (practice exercises built up in small graded steps)", src:"tiip"},
  {name:"Positive opposites", areas:["nafs"], gloss:"replacing a harmful habit with its healthy opposite", term:"competing response training", src:"tiip"},
  {name:"Exposure hierarchy", areas:["nafs"], gloss:"", term:"graded exposure and response prevention", src:"tiip"},
  {name:"“If-then” rules for urges", areas:["nafs"], gloss:"", term:"implementation intentions", src:"tiip"},
  {name:"Building himmah", areas:["nafs"], gloss:"will and resolve", term:"motivation enhancement", src:"tiip"},
  /* --- TIIP: Ruh (spirit) --- */
  {name:"Salah, tilawah and dhikr at a sustainable dose", areas:["ruh","nafs"], gloss:"prayer, Qur'an recitation and remembrance of God", term:"positive religious coping", rec:"Salah, tilawah and dhikr (prayer, Qur'an recitation and remembrance of God) at a sustainable dose", src:"tiip"},
  {name:"Du'a (al-hamm wa al-hazan, du'a of Yunus)", areas:["ruh","ihsas"], gloss:"supplication", term:"positive religious coping", rec:"Du'a, supplication (the Prophetic prayer against worry and grief, al-hamm wa al-hazan, and the prayer of the Prophet Jonah, Yunus)", src:"tiip"},
  {name:"Tawakkul at I'tidal", areas:["ruh"], gloss:"balanced reliance on God", term:"acceptance and uncertainty tolerance", src:"tiip"},
  {name:"Istikhara", areas:["ruh"], gloss:"prayer for guidance in a decision", term:"spiritually integrated decision making", src:"tiip"},
  {name:"Asma' al-Husna", areas:["ruh"], gloss:"reflection on the Beautiful Names of God", term:"spiritual meaning-making", rec:"Asma' al-Husna (reflection on the Beautiful Names of God)", src:"tiip"},
  {name:"Morning and evening adhkar", areas:["ruh"], gloss:"remembrances of God", term:"positive religious coping", src:"tiip"},
  {name:"Trusted imam or scholar (with consent)", areas:["ruh","ijt"], gloss:"imam: religious leader", term:"collateral consultation with a faith leader", rec:"Trusted imam (religious leader) or scholar, with consent", src:"tiip"},
  /* --- TIIP: Ihsas (emotions) --- */
  {name:"Empathic reflection and evocative responding", areas:["ihsas"], gloss:"", term:"", src:"tiip"},
  {name:"Primary vs secondary emotion work", areas:["ihsas"], gloss:"", term:"emotion differentiation", src:"tiip"},
  {name:"Regulation through muhasabah and muraqabah", areas:["ihsas","ruh","nafs"], gloss:"self-reflection and self-monitoring", term:"emotion regulation and self-monitoring", src:"tiip"},
  {name:"Two-chair self-critic work", areas:["ihsas"], gloss:"", term:"experiential chair work", src:"tiip"},
  {name:"Empty-chair (unfinished business)", areas:["ihsas"], gloss:"", term:"experiential chair work", src:"tiip"},
  {name:"Changing emotion with emotion", areas:["ihsas"], gloss:"", term:"emotion transformation", src:"tiip"},
  {name:"Grounding skills", areas:["ihsas"], gloss:"", term:"", src:"tiip"},
  /* --- TIIP: Ijtima'i (social) --- */
  {name:"Reconnect with family and community", areas:["ijt","nafs"], gloss:"", term:"social activation", src:"tiip"},
  {name:"Family session (with consent)", areas:["ijt"], gloss:"", term:"collateral family session", src:"tiip"},
  {name:"Boundaries with family", areas:["ijt"], gloss:"", term:"boundary setting", src:"tiip"},
  {name:"Suhbah", areas:["ijt","ruh"], gloss:"good company", term:"social support building", src:"tiip"},
  {name:"Khidmah at a healthy dose", areas:["ijt","ruh"], gloss:"service to others", term:"prosocial behavioral activation", rec:"Khidmah (service to others) at a healthy dose", src:"tiip"},

  /* --- Bridges codebook items, reworded to plan wording, mapped to the five areas (Nov 28). English already, so no gloss;
         a term only where the item names an Arabic concept. --- */
  ...[
  ["Affirm client's divine worth", ["ruh"]], ["Encourage acceptance of God's love", ["ruh"]], ["Encourage listening to the heart", ["ruh","ihsas"]],
  ["Affirm client confession/repentance", ["ruh"]], ["Encourage personal du'a", ["ruh"], "personal supplication"], ["Discuss forgiveness", ["ruh","ihsas"]],
  ["Use spiritual assessment", ["ruh"]], ["Engage in spiritual relaxation or imagery", ["ruh"]], ["Engage in spiritual self-disclosure", ["ruh"]],
  ["Therapist's silent prayer for the client", ["ruh"]], ["Affirm trusting God", ["ruh"]], ["Refer to religious community", ["ijt"]],
  ["Confront agenda of emotional control", ["ihsas","nafs"]], ["Develop cognitive defusion skills", ["aql"]], ["Encourage acceptance", ["ruh","ihsas"]],
  ["Encourage committed action", ["nafs"]], ["Encourage present-moment awareness", ["ruh","ihsas"]], ["Use metaphors", ["aql","nafs","ruh","ihsas","ijt"]],
  ["Clarify values", ["ruh","aql"]], ["Assertiveness training", ["ihsas"]], ["Encourage self-monitoring", ["nafs"]], ["Modeling", ["nafs"]],
  ["Progressive relaxation", ["ihsas"]], ["Reinforce positive behavior", ["nafs"]], ["Systematic desensitization", ["nafs"]],
  ["Communicate unconditional positive regard", ["ihsas"]], ["Facilitate congruence", ["ihsas"]], ["Focus on creating a warm and supportive environment", ["ihsas"]],
  ["Focus on therapeutic relationship", ["ihsas"]], ["Share authentic reactions with client", ["ihsas"]],
  ["Challenge cognitive distortions", ["aql"]], ["Decision making training", ["aql"]], ["Guided imagery", ["ruh","ihsas"]], ["Identify automatic thoughts", ["aql"]],
  ["Identify emotions", ["ihsas"]], ["Modify beliefs", ["aql"]], ["Problem solving", ["aql"]], ["Role play", ["ijt","nafs"]], ["Skills training", ["aql","nafs","ruh","ihsas","ijt"]],
  ["Teach mindfulness", ["ruh","ihsas"]], ["Teach new responses to automatic thoughts", ["aql"]], ["Track moods and behavior", ["nafs","ihsas"]],
  ["Focus on accepting responsibility for self-direction", ["nafs","ruh"]], ["Help client find a purpose beyond self", ["ruh"]], ["Help client make meaning of experience", ["ruh"]],
  ["Communication analysis", ["ijt"]], ["Discuss interpersonal incidents", ["ijt"]], ["Explore repressed feelings", ["ihsas"]], ["Free association", ["aql","ihsas"]],
  ["Identify how early family dynamics influence current behavior", ["ijt"]], ["Interpret early memories", ["aql","ihsas"]], ["Challenge “should, musts, or oughts”", ["aql"]],
  ["Change language about problems", ["aql"]], ["Dispute irrational beliefs", ["aql"]], ["Encourage unconditional acceptance", ["ihsas","ruh"]],
  ["Disembed from relational patterns", ["ijt"]], ["Empathic exploration", ["ihsas"]], ["Explore relational meaning of client’s symptoms", ["ijt","ihsas"]],
  ["Identify client’s withdrawal behaviors", ["nafs"]], ["Provide an explanation for a task or goal", ["aql"]], ["Empathic affirmation", ["ihsas"]],
  ["Encourage compassionate self-soothing", ["ihsas"]], ["Experiential focusing", ["ihsas"]], ["Explore problematic reaction points (systematic evocative unfolding)", ["ihsas"]],
  ["Trauma retelling", ["ihsas"]], ["Co-create homework assignments", ["aql","nafs","ruh","ihsas","ijt"]], ["Compliment client", ["ihsas"]], ["Discuss potential relapse", ["nafs"]],
  ["Explore previous solutions", ["aql"]], ["Miracle question", ["aql"]], ["Reframe client concerns", ["aql"]], ["Discuss gratitude", ["ruh","ihsas"]],
  ["Discuss compassion", ["ihsas"]], ["Discuss hope", ["ruh","aql"]], ["Discuss self-control", ["nafs"]], ["Discuss humility", ["ruh"]], ["Listen to spiritual issues", ["ruh"]],
  ["Discuss the spiritual dimensions of problems and solutions", ["ruh"]], ["Explore religious questions and doubts", ["ruh"]], ["Explore questions about ultimate meaning", ["ruh"]],
  ["Help in discerning God's will", ["ruh"]], ["Clarify thoughts about evil", ["aql","ruh"]], ["Encourage reconciling beliefs in God with pain and suffering", ["ruh"]],
  ["Identify pathways to God or the sacred", ["ruh"]], ["Discuss acceptance and contentment with Allah’s decree", ["ruh"]], ["Encourage embracing and focusing on Allah’s Mercy", ["ruh"]],
  ["Correct misinformed Islamic beliefs", ["aql"], "", "psychoeducation"],
  ["Discuss and encourage positive thinking (Husn al-Zan)", ["aql"], "thinking well of God and others", "cognitive reappraisal"],
  ["Focus on character development", ["nafs","ruh"]],
  ["Discuss progressive dehabituation and extinction of unhealthy behaviors", ["nafs"]],
  ["Discuss commitment to behavioral change (Musharatah)", ["nafs"], "setting conditions with oneself", "behavioral contracting"],
  ["Discuss self-reprimand (Mu'aqabah)", ["nafs"], "holding oneself to account", "self-monitoring with consequences"],
  ["Discuss positive punishment of the lower self (nafs)", ["nafs"], "", "self-administered consequences"],
  ["Prescribe daily spiritual activities (awraad)", ["ruh"], "daily devotional routines", "spiritual routine scheduling"],
  ["Encourage repentance (Istighfar/Tawbah)", ["ruh"], "seeking God's forgiveness and turning back to Him", "spiritually integrated guilt and shame work"],
  ["Explore alternative healing practices", ["ruh"]], ["Discuss selflessness", ["ijt","nafs"]], ["Instill more positive behaviors to replace negative ones", ["nafs"]],
  ["Encourage seeking a Muslim spiritual healer", ["ruh","ijt"]], ["Engage in experiential guided Islamic imagery", ["ruh"]],
  ["Encourage prayer and salutations upon the Prophet Muhammad (salawat)", ["ruh"], "", "positive religious coping"],
  ["Discuss concepts of the Afterlife", ["ruh"]], ["Discuss perceptions of Allah (reliance on Allah, mercy, justice)", ["ruh"]], ["Discuss the prophetic example", ["ruh"]],
  ["Encourage coping through belief in the Unseen (Afterlife, ultimate justice, rewards and punishment)", ["ruh"], "", "positive religious coping"],
  ["Inculcate positive character virtues (bravery, generosity, forgiveness)", ["nafs","ruh"]],
  ["Discuss eradication of spiritual flaws (e.g. pride, envy, jealousy, malice, self-amazement)", ["ruh"]],
  ["Validation of emotions and realities", ["ihsas"]], ["Heighten & expand", ["ihsas"]]
  ].map(([name, areas, gloss="", term=""]) => ({name, areas, gloss, term, src:"bridges"}))
];
const TX = Object.fromEntries(INTERVENTIONS.map(x => [x.name, x]));
/* The intervention as the signed note and the printed plan show it: "RIDA (Recognize, …; cognitive restructuring)" */
function txRecord(name){
  const x = TX[name]; if(!x) return name;
  const base = x.rec || (x.gloss ? `${x.name} (${x.gloss})` : x.name);
  if(!x.term) return base;
  return /\)$/.test(base) ? base.slice(0, -1) + `; ${x.term})` : `${base} (${x.term})`;
}

/* ===== English for built-in wording in the legal record. What the therapist types is left as written (Dec 1). ===== */
const GLOSS = [["RIDA","Recognize, Identify, Decouple, Alternative formulation"],["TIIP","Traditional Islamically Integrated Psychotherapy"],["PHQ-9","Patient Health Questionnaire-9"],["GAD-7","Generalized Anxiety Disorder-7"],["CORE-10","Clinical Outcomes in Routine Evaluation-10"],["C-SSRS","Columbia-Suicide Severity Rating Scale"],["CBT","cognitive behavioral therapy"],["SI","suicidal ideation"],["HI","homicidal ideation"],
  ["Fajr","dawn prayer"],["Dhuhr","midday prayer"],["Asr","afternoon prayer"],["Maghrib","sunset prayer"],["Isha","night prayer"],["salah","prayer"],["salat","prayer"],["du'a","supplication"],["dhikr","remembrance of God"],["adhkar","remembrances of God"],["tilawah","Qur'an recitation"],["halaqah","religious study circle"],["masjid","mosque"],["imam","religious leader"],["khutbah","sermon"],["jumu'ah","Friday congregational prayer"],["Allah","God"],["salawat","prayers upon the Prophet"],["awraad","daily devotional routines"],
  ["'aql","cognition"],["nafs","behavior"],["ruh","spirit"],["ihsas","emotions"],["ijtima'i","social"],["qalb","heart"],["Murabatah","alliance"],["Mukashafah","uncovering"],["Mu'alajah","treatment"],["Muwasalah","continuity"],["Inqiyad","willingness to engage"],["Inkishaf","introspective self-awareness"],["I'tidal","balance"],["Ittihad","integrative unity"],["takhliyah","removing what harms"],["tahliyah","building what heals"],
  ["tawakkul","reliance on God"],["istikhara","prayer for guidance"],["waswasa","intrusive whispers"],["khawatir","passing thoughts"],["himmah","will and resolve"],["suhbah","good company"],["khidmah","service to others"],["muhasabah","self-reflection"],["muraqabah","self-monitoring"],["riyadhat","practice exercises"],["tadrij","gradual steps"],["mujahadah","striving"],["mukhalafah","acting opposite to an urge"],["musharatah","setting conditions with oneself"],["mu'aqabah","holding oneself to account"],["istighfar","seeking God's forgiveness"],["tawbah","repentance"],["husn al-zan","thinking well of God and others"],["sabr","patience"],["qadar","divine decree"],["fiqh","Islamic jurisprudence"]];

/* ===== Mental status exam: InSync's 17 findings and options, in InSync's order (Nov 30), with the labels fixed (Dec 1):
   rational (thought process), abstract (thought content) and spontaneous (speech) are within normal limits;
   concrete (thought process and thought content) is abnormal. The saved word stays the same, so InSync imports still map.
   wnl = within normal limits, abn = abnormal, more = opens a sub-list, norm = what "All within normal limits" picks,
   single = one answer only, optional = not needed to sign, mixedOk = a normal and an abnormal answer together are common
   (no conflict flag). Any other finding with both a normal and an abnormal answer gets a gentle flag; it never blocks signing. */
const MSE = [
  {k:"appearance", name:"Appearance", wnl:["weight","hygiene","casually groomed","neat","well-groomed"], abn:["bizarre","disheveled","frail looking","inappropriate","other","poor posture","slouched","stooped"], more:["weight","hygiene","other"], norm:"well-groomed"},
  {k:"attitude", name:"Attitude", wnl:["cooperative","pleasant"], abn:["belligerent","evasive","fearful","guarded","passive","suspicious","threatening","uncooperative"], norm:"cooperative"},
  {k:"psychomotor", name:"Psychomotor activity", wnl:["normal"], abn:["agitated","hyperactive","psychomotor agitation","slow","tremors/tics"], norm:"normal"},
  {k:"affect", name:"Affect", wnl:["normal","appropriate"], abn:["blunted","constricted","expansive","flat","inappropriate"], norm:"appropriate"},
  {k:"mood", name:"Mood", hint:"as they describe it", wnl:["calm","euthymic","friendly","happy","relaxed","optimistic"], abn:["angry","anxious","apprehensive","blue","exhausted","depressed","desperate","discouraged","distrustful","elevated","euphoric","fearful","frustrated","guarded","guilty","hopeless","hypomanic","irritable","labile","manic","overwhelmed","panicky","paranoid","sad","pessimistic","stressed","tearful","tense","unhappy","worried"], norm:"euthymic", mixedOk:true},
  {k:"speech", name:"Speech", wnl:["clear","spontaneous"], abn:["delayed","impoverished","incoherent","loud","monotone","perseverating","pressured","rapid","slurred","soft","slow"], norm:"clear"},
  {k:"process", name:"Thought process", wnl:["clear","normal","intact","rational"], abn:["circumstantial","concrete","distractible","flight of ideas","illogical","loosening of associations","obsessive","racing thoughts","tangential","thought blocking"], norm:"normal"},
  {k:"content", name:"Thought content and perceptions", wnl:["lucid","abstract"], abn:["concrete","delusions","depersonalization","derealization","hallucinations","hypochondria","ideas of reference","impairment of esteem","obsessions","poverty of thought","psychosis"], more:["delusions","hallucinations"], norm:"lucid"},
  {k:"orientation", name:"Orientation", wnl:["A&O times 3"], abn:["person","place","time"], more:["A&O times 3"], norm:"A&O times 3"},
  {k:"memory", name:"Memory", wnl:["intact"], abn:["did not assess","impaired","recent","remote"], norm:"intact"},
  {k:"judgment", name:"Judgment", wnl:["normal"], abn:["did not assess","fair","poor"], norm:"normal", single:true},
  {k:"insight", name:"Insight", wnl:["good"], abn:["did not assess","fair","poor"], norm:"good", single:true},
  {k:"concentration", name:"Concentration", wnl:["good"], abn:["did not assess","fair","poor"], norm:"good", single:true},
  {k:"intelligence", name:"Intelligence", wnl:["average & above"], abn:["did not assess","below average"], norm:"average & above", single:true},
  {k:"behavior", name:"Behavior", wnl:["cooperative","engaged","motivated","normal","open","pleasant"], abn:["apathetic","compliant but poorly motivated","defensive","defiant","evasive","hostile","negativistic","oppositional","shy","uncooperative","unmotivated","withdrawn"], norm:"engaged"},
  {k:"attention", name:"Attention", wnl:["attentive"], abn:["distracted","fidgety","hyper","restless","short attention span"], norm:"attentive"},
  {k:"daily", name:"Daily patterns", hint:"optional", wnl:["Functioning at Work","Self Care","Sleep","Socialization with others"], abn:["Medication Compliance"], more:["Functioning at Work","Self Care","Sleep","Socialization with others","Medication Compliance"], optional:true, mixedOk:true}
];

/* ===== Columbia (C-SSRS) screener, with Columbia's own skip rule (Dr. Fahad, Dec 1):
   questions 1, 2 and 6 always; 3 to 5 only when question 2 is Yes. A skipped question prints "Not asked (question 2 was No)",
   never "No". Nothing defaults to No. Harm to others is always asked when risk is Yes or the patient declined to answer.
   Short labels here; the exact Columbia wording in production. */
const CSSRS = [
  {n:1, q:"Wish to be dead (past month)", ask:"always"},
  {n:2, q:"Thoughts of killing themself (past month)", ask:"always"},
  {n:3, q:"Thought about how they might do it", ask:"if2"},
  {n:4, q:"Some intention of acting on the thoughts", ask:"if2"},
  {n:5, q:"Started to work out details or a plan", ask:"if2"},
  {n:6, q:"Any preparatory act or attempt (past 3 months)", ask:"always"}
];
/* answers: {1:"Yes"|"No", …}. Returns the question numbers still needed. */
function cssrsNeeded(ans){
  ans = ans || {};
  return CSSRS.filter(c => c.ask==="always" || ans[2]==="Yes").map(c => c.n).filter(n => !ans[n]);
}
function cssrsAsked(n, ans){ const c = CSSRS.find(x=>x.n===n); return c.ask==="always" || (ans||{})[2]==="Yes"; }

/* Risk answers, in the note and at plan review (Dec 1): "none" (None reported), "yes", "declined" (Patient declined to answer:
   the clinician gives their own level and one line why; Moderate/High follows the same path as Yes; the next note opens with
   a reminder to ask again). Moderate/High: the safety plan before signing, or "Couldn't complete it in session" with a reason
   and a follow-up date; the same-day notice goes out when the level is saved. */
const RISK = [["none","None reported"],["yes","Yes"],["declined","Patient declined to answer"]];
const SAFETY_FIELDS = ["Warning signs","Coping steps I can do on my own","People and places that help","Professionals and crisis lines (including 988)","Making the environment safe (means)"];

const CLIN = {
  yusuf:{name:"Yusuf Rahman, LCPC", short:"Yusuf Rahman", intern:false},
  maryam:{name:"Maryam Qureshi, counseling intern", short:"Maryam Qureshi", intern:true, sup:"Dr. Bilal Ahmed"},
  bilal:{name:"Dr. Bilal Ahmed, PsyD", short:"Dr. Bilal Ahmed", intern:false, supervisor:true}
};

/* Billing code from minutes (90832 / 90834 / 90837), shown with its band. The claim goes out once the session is
   completed (Nov 14, reaffirmed Dec 1); a later change to the times or code in the note flags billing for a corrected claim. */
function cpt(min){
  if(min < 16) return {code:"—", band:"under 16 min", why:"Under 16 minutes is not billable as psychotherapy"};
  if(min <= 37) return {code:"90832", band:"16–37 min", why:"16 to 37 minutes"};
  if(min <= 52) return {code:"90834", band:"38–52 min", why:"38 to 52 minutes"};
  return {code:"90837", band:"53+ min", why:"53 minutes or more"};
}
/* 90837 rationale chips (optional, shown at 53+ minutes) */
const RATIONALE_90837 = ["Experiential or two-chair work needed the time","Crisis or safety assessment","Complex clinical and spiritual integration","Family member joined for part of the session","Trauma processing needed the time"];

/* ===== Shared sample patients (all made up). Both mockups read these facts; neither re-enters them. ===== */
const depGoals = actN => [
  {k:"g1", areas:["ihsas"], title:"Sadness, shame and the inner critic", words:"I feel heavy and empty, and I'm so hard on myself.",
   clinical:"Depressed mood with prominent shame and self-criticism", goal:"I want to feel like myself again and stop beating myself up.",
   steps:[{text:"Names the main feeling under their low mood or anger, and the need beneath it (Inkishaf: bringing it into the open)", session:6}],
   tx:["Empathic reflection and evocative responding","Primary vs secondary emotion work","Two-chair self-critic work","Du'a (al-hamm wa al-hazan, du'a of Yunus)"]},
  {k:"g2", areas:["aql"], title:"Hopeless and self-critical thinking", words:"Nothing will ever get better, and it's my fault.",
   clinical:"Hopelessness; cognitive distortions (personalization, overgeneralization)", goal:"I want to see things as they really are and have hope again.",
   steps:[{text:"Identifies their 3 most frequent negative thoughts and the distortions in them (the ways those thoughts bend the truth), using thought records (a worksheet for writing a thought down and checking it)", session:4},
          {text:"Uses RIDA (Recognize, Identify, Decouple, Alternative: catching an upsetting thought and finding a truer way to see it) or a thought record on their own at least 3 times a week", session:8}],
   tx:["RIDA","Thought records (Inkishaf)","Qur'anic reappraisal","Socratic questioning"]},
  {k:"g3", areas:["nafs","ruh"], title:"Withdrawal, distance from Allah, and safety", words:"I've stopped doing everything, even praying, and I feel far from Allah.",
   clinical:"Behavioral withdrawal, anhedonia, spiritual disconnection; risk monitored", goal:"I want to get my life and my worship moving again.",
   steps:[{text:`Does at least ${actN} planned, valued activities a week (things that matter to them, one with family or community)`, session:4},
          {text:"Keeps the five daily prayers, or their chosen practice, at a sustainable dose (an amount they can keep up) on at least 5 days a week", session:6},
          {text:"When any risk is present: a safety plan by session 2, reviewed whenever risk changes", session:2, safety:true}],
   tx:["Functional analysis","Riyadhat by tadrij (small graded steps)","Positive opposites","Salah, tilawah and dhikr at a sustainable dose","Reconnect with family and community"]}
];

const SAMPLE = {
  aisha:{
    id:"aisha", name:"Aisha K.", first:"Aisha", pr:{s:"she", o:"her", p:"her"}, age:32, payer:"Blue Cross (commercial)",
    service:"individual", clin:"yusuf", firstSession:"2026-08-26", concerns:"Low mood, can't get out of bed, stopped praying regularly",
    /* sessions completed before today's (session 13 on Dec 2, the SOAP mockup's note) */
    sessionsBefore:12, attendance:{attended:12, noShow:1, late:1},
    today:{session:13, date:"2026-12-02", start:"16:00", end:"16:53", mode:"video", loc:"Illinois"},
    nextBooked:{date:"2026-12-09", time:"16:00", mode:"video", how:"Booked by Aisha in the portal on Nov 30"},
    dx:["F32.1"],
    auth:{required:false, note:"Blue Cross (commercial): no prior authorization needed for outpatient psychotherapy"},
    roi:[{to:"Dr. Sana Ali (primary care doctor)", scope:"Diagnosis, treatment plan summary and attendance", expires:"2027-08-26"}],
    plan:{version:2, signedOn:"2026-09-02", signedBy:"Yusuf Rahman, LCPC", phase:"mukashafah", freq:{n:1, unit:"week"}, sessions:16,
      reviewDue:"2026-12-01", reviewWhy:"90 days since the plan was signed on Sep 2",
      agreement:{status:"agreed", version:2, at:"2026-10-07T18:22:00", how:"portal"},
      versions:[{v:1, date:"2026-09-02", who:"Yusuf Rahman", what:"Plan signed (from the Depression starter plan)"},
                {v:2, date:"2026-10-07", who:"Yusuf Rahman", what:"Goal 3: activity target raised from 3 to 4 a week"}],
      goals:depGoals(4)},
    measures:{
      "CORE-10":[["2026-08-26",24,"session 1"],["2026-09-16",21,"session 4"],["2026-10-14",17,"session 8"],["2026-11-25",13,"session 12"]],
      "PHQ-9":[["2026-08-24",14,"intake"],["2026-10-20",11],["2026-12-01",8]],
      "GAD-7":[["2026-08-24",9,"intake"],["2026-12-01",5]]
    },
    item9:"Not at all", coreNextAt:16,
    ratings:{date:"2026-11-30", why:"before her plan review", prev:[2,3,2], now:[6,5,7]},
    risk:{level:"none", date:"2026-11-25", by:"Yusuf Rahman"}
  },
  sumayyah:{
    id:"sumayyah", name:"Sumayyah A.", first:"Sumayyah", pr:{s:"she", o:"her", p:"her"}, age:24, payer:"Blue Cross (commercial)",
    service:"individual", clin:"maryam", firstSession:"2026-10-29", concerns:"Feeling empty since graduating; isolating",
    sessionsBefore:4, attendance:{attended:4, noShow:0, late:1},
    today:{session:5, date:"2026-12-01", start:"14:00", end:"14:45", mode:"inperson", loc:null},
    nextBooked:null,
    dx:["F32.1"],
    auth:{required:false, note:"Blue Cross (commercial): no prior authorization needed for outpatient psychotherapy"},
    roi:[],
    plan:{version:1, signedOn:"2026-11-12", signedBy:"Maryam Qureshi, counseling intern", cosignOn:"2026-11-13", cosignBy:"Dr. Bilal Ahmed",
      phase:"murabatah", freq:{n:1, unit:"week"}, sessions:14, reviewDue:null,
      agreement:{status:"talk", version:1, at:"2026-11-14T10:05:00", how:"portal", goal:"g3", text:"I'm not sure about the prayer goal. Can we start smaller?"},
      versions:[{v:1, date:"2026-11-12", who:"Maryam Qureshi", what:"Signed (from the Depression starter plan)"},{v:1, date:"2026-11-13", who:"Dr. Bilal Ahmed", what:"Co-signed"}],
      goals:depGoals(3)},
    measures:{
      "CORE-10":[["2026-10-29",20,"session 1"],["2026-11-17",18,"session 4"]],
      "PHQ-9":[["2026-10-27",16,"intake"],["2026-11-30",15]]
    },
    item9:"Not at all", coreNextAt:8,
    ratings:null,
    risk:{level:"none", date:"2026-11-24", by:"Maryam Qureshi"}
  }
};

return {NOW, TODAY, AREAS, QALB, PHASES, INTERVENTIONS, TX, txRecord, GLOSS, MSE, CSSRS, cssrsNeeded, cssrsAsked, RISK, SAFETY_FIELDS, CLIN, cpt, RATIONALE_90837, SAMPLE};
})();
