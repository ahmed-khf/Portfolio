# Internship portfolio research

Checked 22 December 2026. Focus on undergraduate computer engineering roles in Egypt and remote work from Egypt, including summer 2027. These are ten leads across seven employers. A visible employer page establishes what it says. Applications, pay, company reputation, actual mentoring and deadlines are not verified unless indicated. No recruiter was contacted. Two entries rely on indexed text and one asks for a degree. The adjacent software positions widen the sample because very few exact undergraduate edge AI roles surfaced.

## Roles and evidence

| Posting | Location and eligibility | Match and missing proof |
| --- | --- | --- |
| [Lotus Power · Embedded and IoT](https://lotuspower-tech.com/career/embedded-and-iot-engineer-intern/) | Cairo, work from home with office visits. Explicitly includes computer engineering students. | C/C++ or Python, MCU firmware, circuits, Wi-Fi and validation. Sensor analysis alone does not demonstrate firmware, protocol handling or board debugging. |
| [Datalentech · AI engineering](https://app.career.datalentech.com/companies/datalentech-2/jobs/29ff752b-586c-4b52-bc98-2131c6d97e28) | Egypt remote, full-time, third or fourth year or fresh graduate. | Python, completed ML project and evaluation. Motion Lab has results and limitations. A runnable evaluation and an integrated feature would improve the match. |
| [Datalentech · Data science](https://app.career.datalentech.com/companies/datalentech-2/jobs/b263aab8-beab-4187-a533-932cba9cdd1a) | Egypt remote, same year requirement and full-time schedule. | Python analysis and quantitative evidence. The participant split and sensor comparison are relevant. Publish a reproducible experiment before claiming independent implementation. |
| [Datalentech · Software engineering](https://app.career.datalentech.com/companies/datalentech-2/jobs/c3c0d2d8-bdcc-42ab-a010-0fda3a21570d) | Egypt remote, full-time. | Programming fundamentals and automated tests. Show the assembler input, expected bytes, and a test of address gaps. |
| [Amazon · 2027 SDE](https://atoz.amazon/en-us/jobs/job/10631742) | Cairo office, full-time, at least one academic term remaining afterwards. | C++ is one accepted language. Algorithms, complexity and OOP matter. A tested C++ compression example would be useful. A full-time role conflicts with regular classes. |
| [Silvaco / Mixel · Digital verification](https://jobs.smartrecruiters.com/Silvaco1/744000136763007-digital-verification-intern?trid=21c119c7-6812-4a28-94d6-5e0463601ffe) | Egypt. Lists a bachelor's degree. Current undergraduate eligibility is not verified. | Verilog is relevant. Add a testbench, timing traces and assertions. SystemVerilog and UVM experience remain unproven. |
| [Bask Health · ML engineering](https://apply.workable.com/bask-health-1/j/71AEBBCADE) | Egypt remote, full-time in indexed Workable text. Current application status not verified. | Model validation and reproducibility. Motion Lab gives a clear comparison. Experiment tracking and monitoring are missing. |
| [Bask Health · AI engineering](https://apply.workable.com/bask-health-1/j/F0E122E877) | Egypt remote, full-time in indexed Workable text. Current application status not verified. | Programming and AI features. A recorded-window demo is relevant. Production integration is missing. |
| [The AI Company · AI and software engineering](https://www.theaicompany.solutions/careers) | Remote, Egyptian students, part-time, three months. Explicitly unpaid. | Python, Git and ML basics. A clean reproducible repo would help. Exclude this lead from paid work searches. |
| [Belsoft · AI automation](https://www.belsoftsolutions.com/internships) | Worldwide remote. Portugal overlap required. Paid or unpaid depends on placement. | Python or JS, APIs, workflow tests and documentation. Model training does not establish automation experience. Confirm compensation before investing time. |

The three Datalentech roles and two Bask roles are correlated hiring signals. They should not be counted as five independent employers. Review evidence about pay, employee experiences and hiring outcomes is insufficient for a credibility ranking.

## Implications for the site

- Repeated programming and test requirements favor a small reproducible code example over a technology list. Add build instructions, an expected output and one failure case per repository.
- ML roles ask about evaluation. Show the single-run limitation, held-out participants, baseline, comparison and measurement platform. The 1D CNN spent 0.210 ms per window at the median on the laptop CPU. Phone sensor data does not show on-device execution.
- The biggest embedded gap is measured behavior on physical hardware. A recorded ESP32 sensor read with code, bus configuration, sample rate, dropped readings and a debug trace would close more of that gap than another visual effect.
- For edge AI, run the same held-out inputs on the board, check output agreement, warm the model, time synchronized repetitions, and report hardware and preprocessing boundaries. Until then, describe embedded and edge AI as targets.
- For C++, prioritize the compressor only after the source, authorship, round-trip tests and handling of empty or single-symbol inputs are confirmed.

## Eight real portfolio references

Observations are editorial judgments about the visible content, not claims about these candidates' hiring outcomes.

| Author | Useful choice | What to avoid here |
| --- | --- | --- |
| [Ravi Shah](https://www.yeetpc.com/index.html) | Direct student identity and concrete telemetry projects in the opening. | A long tool list with no direct link to an artifact. |
| [Mohammad Omar Aleem](https://mohammadomaraleem.com/) | Clear project and CV access and specific boards. | Instrument readouts without a measurement context. |
| [Paul Chukwu](https://skubzy.github.io/) | Graduation year, engineering focus and repositories are easy to find. | Terminal-style decoration consumes attention. |
| [Yousef Moussa](https://yousefmoussa.github.io/Portfolio/?project=arvp) | Specific engineering results support a specialty. | A long initial project index slows selection. |
| [Matthew Sakhno](https://matthewsakhno.com/) | Groups work around engineering problems such as control and perception. | A large technology taxonomy before the strongest example. |
| [Cole Batonyi](https://colebatonyi.dev/) | Distinguishes ongoing and archived work and names the bus used. | A simulated startup message adds no proof. |
| [Fabricio Giusti](https://fabricio-giusti.github.io/Portfolio-Fabricio-Giusti/) | Makes individual responsibilities across a robotics pipeline clear. | Excessive personal details or grades on the opening screen. |
| [Joseph Ma](https://joseph-ma.com/) | Gives hardware interests personal context and links to project work. | A generic greeting or archive ahead of evidence. |

## How strong is recruiter evidence?

- [Weber, 2018](https://www.theijep.com/pdf/IJEP272.pdf#page=1). High relevance, limited generalizability. Eleven engineering employers reviewed one student's portfolio and described how they might use it. Useful for understanding differentiation, fit and convenience. No causal result on hiring.
- [Leahy and Filiatrault, 2017](https://eric.ed.gov/?id=EJ1159830). Moderate evidence about preferences. A survey of 85 recruiters found differences by experience in willingness to open portfolio links. Self-reports do not measure actual clicks.
- [Career ePortfolios and interview performance, 2017](https://eric.ed.gov/?id=EJ1159904). Randomized interventions and mock interviews support practicing explanations. This study does not show that animation increases offers.
- No reliable universal ten-second portfolio scan time emerged. Treat ten seconds as a design test, and ask a stranger to recall name, discipline, role, school, graduation, project and evidence.

## Design references and decision

[Joel Loh](https://www.youtube.com/watch?v=19ich27xVVk&t=794s) pairs large type with tactile objects and a separate work index. [Source](https://github.com/xolotlwastaken/porfolio-website). [AI LABS](https://www.youtube.com/watch?v=GWbUQIov-dU&t=78s) shows how a recurring form connects scenes. Its [pouring example](https://www.youtube.com/watch?v=GWbUQIov-dU&t=582s) demonstrates continuity through movement. Both videos were assessed through timestamped visual analysis. The price claim in a title was not verified.

The approved direction carries an orange gyroscope into the sensor comparison, a group of three rings into the three-byte assembler example and dial marks into timing logic. The orange returns at contact. The artwork illustrates principles. The measurements come from the course work. Keep ordinary scrolling and an unanimated reading path.

Alternatives were an exploded graphite and lavender phone with condensed type and a blue motion study with serif type. The phone risks implying phone inference. The walking study emphasizes human activity but gives hardware less prominence. The gyroscope wins on its link to a real input comparison. Its disadvantage is the risk of implying a physical prototype. Use explicit illustration credits and measured results as the primary evidence.
