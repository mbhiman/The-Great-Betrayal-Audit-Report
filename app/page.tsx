import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { FailureCard } from "@/components/FailureCard";
import { ScamGrid } from "@/components/ScamGrid";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Pullquote } from "@/components/Pullquote";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION I — SOVEREIGNTY FAILURES                    */}
        {/* ──────────────────────────────────────────────────── */}
        <section id="sovereignty" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <SectionHeader
            number="I"
            title="Sovereignty Failures & Strategic Disasters"
            subtitle="The nation that could not protect its borders, feed its people, or deter its enemies"
          />

          <FailureCard
            title="The 1962 Canvas Shoe Disaster — Soldiers Sent to Die"
            year="1962"
            severity="critical"
            tags={["Military", "Sino-Indian War", "Aksai Chin"]}
            verdict="Military failure caused by political ego, ideological delusion, and the deliberate suppression of intelligence warnings from the IB. The loss of Aksai Chin — an area larger than Switzerland — is permanent."
          >
            <p>
              The Sino-Indian War is the most catastrophic military failure in
              independent India&apos;s history — and it was entirely preventable.
              Nehru&apos;s &quot;Forward Policy&quot; placed Indian outposts deep into
              contested Himalayan territory while his ideological refusal to
              believe China would attack left the Indian Army in an impossible
              position.
            </p>
            <p>
              Indian soldiers were deployed at altitudes above 14,000 feet in{" "}
              <strong className="font-semibold text-[--color-crimson]">
                canvas shoes and summer uniforms
              </strong>{" "}
              against a fully-equipped, battle-hardened People&apos;s Liberation
              Army. Ammunition supply chains were nonexistent. Officers had no
              maps. Defence Minister V.K. Krishna Menon — the same official of
              the 1948 Jeep Scandal — had systematically sidelined capable
              generals in favour of loyalists. The result: India lost Aksai
              Chin in 30 days and its global standing for a decade.
            </p>
          </FailureCard>

          <FailureCard
            title="The Kashmir Original Sin — Victory Surrendered at the UN"
            year="1947–1948"
            severity="critical"
            tags={["Kashmir", "UN Referral", "PoK", "Patel vs Nehru"]}
            verdict="A domestic military operation that was winning was surrendered to international diplomacy at the exact moment of victory. Sardar Patel opposed this decision. The creation of PoK — and 75+ years of conflict and tens of thousands of deaths — is the direct consequence."
          >
            <p>
              In October 1947, Pakistani-backed tribal militias invaded Jammu
              &amp; Kashmir. The Maharaja signed the Instrument of Accession to
              India; the Indian Army was airlifted in and was winning. By
              January 1948, Indian forces were pushing invaders back across
              what would become the Line of Control.
            </p>
            <p>
              At the moment of imminent military victory, Nehru took the matter
              to the United Nations — against the explicit advice of Home
              Minister Sardar Vallabhbhai Patel. This single decision
              transformed a domestic security operation into a permanent
              international dispute. The UN ceasefire froze the line, and
              Pakistan retained one-third of J&amp;K — the territory now known as
              Pakistan-occupied Kashmir.
            </p>
          </FailureCard>

          <FailureCard
            title="The PL-480 'Ship-to-Mouth' Humiliation"
            year="1950s–1966"
            severity="severe"
            tags={["Food Security", "US Blackmail", "Agricultural Neglect"]}
            verdict="Food dependence was not a development challenge — it was the direct result of choosing industrial prestige projects over agricultural investment for 18 years. When the US president threatened to cut food during a war, India's sovereignty proved hollow."
          >
            <p>
              For nearly two decades, India&apos;s food security was held hostage
              by American foreign policy. Under the Public Law 480 program,
              India imported surplus — and by many accounts substandard —
              wheat from the United States while neglecting its own agricultural
              sector in favour of Soviet-style industrialisation.
            </p>
            <p>
              The humiliation reached its peak during the 1965 Indo-Pakistan
              War. President Lyndon B. Johnson personally threatened to halt
              PL-480 shipments to pressure India into a ceasefire. A nation
              that had been independent for 18 years, that had ambitions of
              global leadership and nuclear capability, could be blackmailed
              with grain. The Green Revolution only came because this
              humiliation became unbearable.
            </p>
          </FailureCard>

          <FailureCard
            title="Nuclear Hesitancy — Opposing India's Own Deterrent"
            year="1998"
            severity="severe"
            tags={["Pokhran-II", "Nuclear Policy", "Strategic Restraint"]}
            verdict="Opposing India's nuclear deterrent while surrounded by two nuclear-armed adversaries — China since 1964, Pakistan testing days later — is not responsible statesmanship. It is strategic surrender dressed as diplomacy."
          >
            <p>
              When Prime Minister Vajpayee conducted the Pokhran-II tests in
              May 1998, Congress leaders including Sonia Gandhi and P.
              Chidambaram publicly criticised the decision. They warned of
              international isolation and Western sanctions — prioritising
              external approval over national security doctrine.
            </p>
            <p>
              The irony is stark: India was surrounded by a nuclear-armed China
              (which had tested since 1964) and a nuclear-armed Pakistan (which
              tested days after Pokhran-II). The Congress position — that India
              should practice restraint while facing two nuclear-armed
              adversaries on its borders — represented a fundamental failure of
              strategic imagination.
            </p>
          </FailureCard>
        </section>

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION II — NARRATIVE BETRAYAL                     */}
        {/* ──────────────────────────────────────────────────── */}
        <section
          id="narrative"
          className="bg-[--color-paper-alt] dark:bg-[--color-dark-surface] py-16"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <SectionHeader
              number="II"
              title="The Narrative War — Framing the Majority"
              subtitle="How a political establishment weaponised communal framing for electoral survival"
            />

            <FailureCard
              title="26/11 — The 'Hindu Terror' Conspiracy"
              year="2008–2010"
              severity="critical"
              tags={["26/11", "ISI", "Narrative Manipulation", "Digvijaya Singh"]}
              verdict="While India mourned 166 dead, a senior national leader stood on a stage to legitimize the theory that Hindus — not Pakistan — were responsible. This is documented in photographs, video, and press reports. It is not allegation. It is record."
            >
              <p>
                On 26 November 2008, ten Pakistani terrorists trained by
                Lashkar-e-Taiba killed 166 people across Mumbai. The evidence
                was immediate and overwhelming — CCTV footage, phone intercepts,
                and the captured confession of Ajmal Kasab, a Pakistani national
                who was tried and executed.
              </p>
              <p>
                What followed from sections of the Congress establishment was a
                systematic attempt to muddy the narrative. Senior Congress
                leader Digvijaya Singh publicly attended the launch of a book
                titled{" "}
                <em>&quot;26/11 RSS Ki Saazish?&quot;</em> — a volume attempting to
                link the RSS to the attacks despite zero supporting evidence.
                The political intent was transparent: reframe an ISI-sponsored
                Pakistani attack as a domestic Hindu extremist plot.
              </p>
              <p>
                Additionally, former Mumbai Police Commissioner Rakesh Maria
                alleged in his memoir that Kasab was found wearing a{" "}
                <em>kalawa</em> (Hindu red thread) on his wrist when captured —
                suggesting a deliberate attempt to establish a false Hindu
                identity for the attacker.{" "}
                <span className="text-[11px] font-[family-name:var(--font-mono)] text-[--color-subtle] dark:text-[--color-dark-muted]">
                  [Alleged — sourced from Rakesh Maria&apos;s memoir; disputed]
                </span>
              </p>
            </FailureCard>

            <FailureCard
              title="Shah Bano — Women's Rights Sacrificed for Vote Bank"
              year="1985–1986"
              severity="critical"
              tags={["Shah Bano", "Muslim Personal Law", "Supreme Court", "Appeasement"]}
              verdict="A unanimous Supreme Court ruling protecting a destitute 62-year-old woman was overturned by a 414-seat parliamentary majority for electoral calculation. This is documented in the text of the Muslim Women Act, 1986, and in parliamentary debate records."
            >
              <p>
                Shah Bano was a 62-year-old Muslim woman, divorced after 43
                years of marriage and left destitute. The Supreme Court ruled
                unanimously in her favour under the Criminal Procedure Code,
                which applied to all citizens regardless of religion. The
                judgment was a landmark for gender equality across communities.
              </p>
              <p>
                Rajiv Gandhi&apos;s government — with a 414-seat parliamentary
                majority from the sympathy wave following Indira Gandhi&apos;s
                assassination — used that majority to pass the Muslim Women
                (Protection of Rights on Divorce) Act, 1986, nullifying the
                Supreme Court ruling for Muslim women. The pressure came from
                orthodox religious lobbies ahead of state elections. A woman&apos;s
                survival was traded for votes.
              </p>
            </FailureCard>

            <FailureCard
              title="Ram Mandir — Decades of Deliberate Legal Obstruction"
              year="1989–2019"
              severity="severe"
              tags={["Ayodhya", "Kapil Sibal", "Legal Delays", "Supreme Court"]}
              verdict="A request to delay a constitutional case for electoral timing reasons, made on the floor of the Supreme Court by a Congress-linked lawyer, is in court transcripts. It is not allegation. It is on the record of India's highest court."
            >
              <p>
                The Ram Janmabhoomi dispute was permitted to fester for decades
                through deliberate legal strategy. Congress allowed the symbolic
                Shilanyas in 1989 to manage Hindu sentiment while simultaneously
                ensuring the legal case remained paralysed through procedural
                objections.
              </p>
              <p>
                Most explicitly: in 2017, senior lawyer and Congress leader
                Kapil Sibal, appearing before the Supreme Court on behalf of
                one of the petitioners, formally requested that the hearing be{" "}
                <strong className="font-semibold text-[--color-crimson]">
                  deferred until after the 2019 general elections.
                </strong>{" "}
                His stated reason was political sensitivity. The message to
                hundreds of millions of Hindus was unmistakable: the resolution
                of their civilizational claim would be timed to Congress party
                electoral calendars.
              </p>
            </FailureCard>

            <FailureCard
              title="The Waqf Act — A State Within a State"
              year="1995 / 2013 Amendments"
              severity="systemic"
              tags={["Waqf Act", "Land Rights", "Institutional Asymmetry"]}
              verdict="The Waqf Act's text gives the Board powers no equivalent Hindu religious institution possesses. This is documentable by reading the Act itself. The result — Waqf Boards becoming the third-largest landowner in India — is a matter of public record."
            >
              <p>
                The Waqf Act of 1995, significantly expanded by the UPA
                government&apos;s 2013 amendments, created a legal framework with
                no parallel in Indian law. The Waqf Board was given the
                extraordinary power to self-declare any property as &quot;Waqf
                property.&quot; The burden of proof was reversed: if the Board
                declared your land Waqf, you had to disprove it — a near-impossible
                task in an overloaded judicial system.
              </p>
              <p>
                The result: the Waqf Board became the{" "}
                <strong className="font-semibold">
                  third-largest landowner in India
                </strong>
                , after the Defence Ministry and Railways. Cases across multiple
                states documented ordinary citizens, temples, and government
                buildings receiving Waqf notices. No comparable legal power was
                ever granted to any Hindu religious body — a structural
                asymmetry enshrined in statute for three decades.
              </p>
            </FailureCard>

            <Pullquote
              quote="Secularism that applies uniformly is secularism. Secularism that applies asymmetrically is politics wearing secularism's clothes."
            />
          </div>
        </section>

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION III — ECONOMIC SABOTAGE                     */}
        {/* ──────────────────────────────────────────────────── */}
        <section id="economy" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <SectionHeader
            number="III"
            title="The Economy of Sabotage"
            subtitle="From License Raj to the Mega-Scam decade — 60 years of manufactured poverty and institutional loot"
          />

          <FailureCard
            title="The License Raj — Forty Years of Manufactured Poverty"
            year="1951–1991"
            severity="critical"
            tags={["License Raj", "GDP", "Industrial Policy", "Permit System"]}
            verdict="The License Raj was not a misguided experiment in socialist economics. It was a system that centralised economic gatekeeping in the hands of the political class — and it ran for 40 years because it served that class perfectly."
          >
            <p>
              The Industries (Development and Regulation) Act of 1951 built a
              system requiring government permission — a &quot;licence&quot; — for
              virtually every significant economic activity. Expand your
              factory? Licence. Import a machine? Licence. Change your product
              line? Licence. The bureaucracy had every incentive to create
              delay, and routinely did.
            </p>
            <p>
              While India perfected the art of the permit, Japan rebuilt from
              nuclear devastation to become the world&apos;s second-largest economy.
              South Korea — comparable poverty in 1950, fewer natural resources
              — became a technology and manufacturing powerhouse. India averaged
              3.5% GDP growth for decades, mockingly called the{" "}
              <em>&quot;Hindu Rate of Growth&quot;</em> by economists — though it was
              entirely a Congress Rate of Policy. The human cost: hundreds of
              millions kept in poverty that faster growth would have lifted.
            </p>
          </FailureCard>

          <FailureCard
            title="De La Rue & the Fake Currency Crisis (FICN)"
            year="1990s–2016"
            severity="severe"
            tags={["FICN", "De La Rue", "Economic Terrorism", "ISI"]}
            verdict="The FICN threat is documented in parliamentary standing committee reports and RBI annual reports across multiple years. Allowing a single foreign supplier to dominate Indian currency security paper — without switching to domestic manufacturing — over decades of documented threat is a governance failure of the first order."
          >
            <p>
              For decades, India outsourced the security paper used for
              printing currency notes to De La Rue, a British company that also
              supplied security paper to Pakistan. FICN (Fake Indian Currency
              Notes) became a documented tool of ISI-backed economic terrorism,
              flooding Indian markets through Nepal, Bangladesh, and the Gulf.
            </p>
            <p>
              RBI and intelligence reports documented the FICN threat across
              multiple years as a deliberate Pakistani state policy, estimated
              to inject hundreds of crores worth of counterfeit notes annually.
              The failure to address this vulnerability — by switching to
              domestic security paper — over decades was a national security
              failure with direct economic consequences. It became one of the
              documented justifications advanced for the 2016 Demonetization.{" "}
              <span className="text-[11px] font-[family-name:var(--font-mono)] text-[--color-subtle] dark:text-[--color-dark-muted]">
                [Supply chain overlap documented; direct ISI operational link is
                assessed intelligence, not proven in open court]
              </span>
            </p>
          </FailureCard>

          <div className="mt-2">
            <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] mb-2 text-[--color-ink] dark:text-[--color-dark-text]">
              The Mega-Scam Decade (2004–2014)
            </h3>
            <p className="text-[14px] text-[--color-muted] dark:text-[--color-dark-muted] mb-2">
              CAG-confirmed losses, Supreme Court orders, and ministerial
              imprisonments — not opposition allegations.
            </p>
            <ScamGrid />
          </div>
        </section>

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION IV — DIGNITY DEFICIT                        */}
        {/* ──────────────────────────────────────────────────── */}
        <section
          id="dignity"
          className="bg-[--color-paper-alt] dark:bg-[--color-dark-surface] py-16"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <SectionHeader
              number="IV"
              title="The Elite Disconnect — 60 Years of Deliberate Neglect"
              subtitle="When the government built nuclear weapons but couldn't build toilets"
            />

            <FailureCard
              title="Gas Cylinders, Toilets & the 67-Year Dignity Deficit"
              year="1947–2014"
              severity="critical"
              tags={["ODF", "Ujjwala", "Rural India", "Basic Rights"]}
              verdict="By 2014, after 67 years of independence, India had a space programme, nuclear weapons, and billionaires — and 550 million citizens who defecated in the open. This was a question of political will, not national capacity."
            >
              <p>
                By 2014, approximately{" "}
                <strong className="font-semibold text-[--color-crimson]">
                  550 million Indians
                </strong>{" "}
                — nearly half the population — still practised open defecation.
                The Swachh Bharat Mission, launched in 2014, built over 100
                million toilets in five years. The infrastructure and capacity
                always existed. The political will did not.
              </p>
              <p>
                The LPG cooking gas cylinder — clean fuel that eliminates indoor
                air pollution responsible for respiratory disease in millions of
                rural women — was for decades accessible primarily to urban,
                upper-income households. Rural women continued to cook on
                biomass stoves, inhaling smoke equivalent to two packs of
                cigarettes daily. The Pradhan Mantri Ujjwala Yojana connected
                over 90 million households after 2016. For 60 years, it was
                never prioritised.
              </p>
            </FailureCard>

            <FailureCard
              title="Mocking UPI — Sneering at the Common Man"
              year="2016"
              severity="severe"
              tags={["UPI", "Digital India", "Chidambaram", "Parliament"]}
              verdict="The condescension is documented in Lok Sabha records. The 14 billion monthly UPI transactions — from the exact people the establishment claimed were too unsophisticated — are the answer."
            >
              <p>
                When the government launched the Unified Payments Interface,
                senior Congress leader P. Chidambaram — a Harvard-educated
                former Finance Minister — stood in Parliament and asked
                rhetorically how a poor farmer or street vendor in rural India
                could possibly use a mobile phone for digital payments. The
                mockery was shared across the establishment: the underlying
                assumption was that the rural poor were too unsophisticated for
                technology.
              </p>
              <p>
                Today, India processes over{" "}
                <strong className="font-semibold text-[--color-navy] dark:text-[#6666FF]">
                  46% of the world&apos;s real-time digital transactions.
                </strong>{" "}
                UPI processes over 14 billion transactions monthly. The small
                vendor at any Indian street corner — the exact person the
                establishment held in contempt — is a primary user of a system
                now studied and replicated by developed nations including
                Singapore, UAE, France, and the United Kingdom.
              </p>
            </FailureCard>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION V — DEMOCRATIC VIOLATIONS                   */}
        {/* ──────────────────────────────────────────────────── */}
        <section id="democracy" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <SectionHeader
            number="V"
            title="Democratic Violations & Internal Security"
            subtitle="The Emergency, the Pogrom, and the Army questioned in its own country"
          />

          <FailureCard
            title="The Emergency — Suspending the Constitution to Save One Seat"
            year="1975–1977"
            severity="critical"
            tags={["Emergency", "Democracy", "Forced Sterilization", "Censorship"]}
            verdict="Documented by the Justice Shah Commission, Supreme Court jurisprudence, and parliamentary records across multiple decades. The Emergency was declared unconstitutional by the Shah Commission itself. There is no contested history here."
          >
            <p>
              On 25 June 1975, Prime Minister Indira Gandhi declared a State of
              Emergency. The proximate cause: the Allahabad High Court had found
              her guilty of electoral malpractice in the 1971 election and
              disqualified her from Parliament. Rather than resign, she
              suspended the Constitution.
            </p>
            <p>
              For 21 months: all fundamental rights were suspended. Opposition
              leaders including Jayaprakash Narayan, Atal Bihari Vajpayee, and
              L.K. Advani were jailed without trial under MISA. The press faced
              pre-publication censorship. And in the programme that represents
              the Emergency&apos;s darkest chapter:{" "}
              <strong className="font-semibold text-[--color-crimson]">
                approximately 8 million forced sterilizations
              </strong>{" "}
              were carried out under Sanjay Gandhi&apos;s direction, with coercive
              targets imposed on government officials and the rural poor
              disproportionately targeted.
            </p>
          </FailureCard>

          <FailureCard
            title="1984 — The State-Sanctioned Sikh Pogrom"
            year="November 1984"
            severity="critical"
            tags={["1984 Pogrom", "Sikh Massacre", "Delhi", "Nanavati Commission"]}
            verdict="Multiple judicial commissions — including Nanavati — found evidence of political organization behind the massacre. Congress giving party tickets to accused leaders in subsequent elections is the establishment's own statement about how seriously it took those findings."
          >
            <p>
              Following Prime Minister Indira Gandhi&apos;s assassination on 31
              October 1984, mobs descended on Sikh-majority neighbourhoods
              across Delhi and other cities. Over four days, between{" "}
              <strong className="font-semibold text-[--color-crimson]">
                3,000 and 8,000 Sikhs were killed
              </strong>{" "}
              — men burned alive, women assaulted, Gurdwaras destroyed. The
              Delhi Police, under Central government command, was effectively
              absent.
            </p>
            <p>
              Multiple commissions of inquiry — including the Nanavati
              Commission — found evidence that Congress leaders including
              H.K.L. Bhagat and Jagdish Tytler had organised and led mobs.
              Both were named in survivor testimony and committee reports. Both
              received Congress party tickets in subsequent elections. It took
              three decades for a first significant conviction.
            </p>
          </FailureCard>

          <FailureCard
            title="Demanding 'Proof' from the Indian Army"
            year="2016 / 2019 / 2025"
            severity="severe"
            tags={["Surgical Strikes", "Balakot", "Operation Sindoor", "Army Integrity"]}
            verdict="Demanding proof from the Indian Army while Pakistan's government simultaneously denies the same operations is not democratic accountability. Whatever the intent, the effect is domestic validation of enemy propaganda."
          >
            <p>
              After the 2016 Surgical Strikes, in which Indian Special Forces
              crossed the LoC to destroy terrorist launchpads in PoK, Congress
              leaders publicly demanded &quot;video proof&quot; that the operation had
              occurred. The same pattern repeated after the 2019 Balakot
              airstrikes following the Pulwama bombing that killed 40 CRPF
              personnel. After Operation Sindoor in 2025, similar questions
              about &quot;evidence&quot; mirrored Pakistan&apos;s own public denials.
            </p>
            <p>
              The consistent effect — regardless of intent — was to provide
              domestic political legitimacy to Pakistan&apos;s denial narrative, and
              to signal to Indian armed forces personnel that their operations
              would be questioned for electoral purposes by their own opposition
              party.
            </p>
          </FailureCard>

          <FailureCard
            title="Partition — The Asymmetric Legacy"
            year="1947 onward"
            severity="systemic"
            tags={["Partition", "Two-Nation Theory", "Secularism", "Personal Law"]}
            verdict="Partition was caused by multiple actors — Jinnah, the Muslim League, the British, and Congress negotiating decisions all played documented roles. The legal asymmetries that followed — Waqf Act, differential personal law, Article 30 — have compounded over decades in ways the original secular framework did not intend."
          >
            <p>
              Pakistan was established as an Islamic Republic on the explicit
              premise that Muslims required a separate homeland. India became a
              secular republic. The Muslim population that stayed chose India —
              and was entitled to, and received, equal citizenship.
            </p>
            <p>
              However, the post-Partition legal framework created asymmetries
              that compounded over decades: Muslim personal law was exempted
              from the Hindu Code Bill reform process; the Waqf Board received
              statutory powers without Hindu equivalent; Article 30 gave
              minority institutions rights not extended to Hindu institutions in
              the same form. The stated intent was minority protection in a
              secular state. The experienced reality, for the majority, was a
              legal framework in their own country that treated their
              institutions differently by design.
            </p>
          </FailureCard>
        </section>

        {/* ──────────────────────────────────────────────────── */}
        {/* SECTION VII — COMPARISON TABLE / VERDICT            */}
        {/* ──────────────────────────────────────────────────── */}
        <section
          id="verdict"
          className="bg-[--color-paper-alt] dark:bg-[--color-dark-surface] py-16"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader
              number="VI"
              title="Era Comparison — Decay vs Sovereignty"
              subtitle="What changed after 2014: documented outcomes, not political claims"
            />

            <ComparisonTable />

            {/* Conclusion */}
            <div className="mt-16 border-t-4 border-[--color-saffron] pt-10">
              <h2 className="font-[family-name:var(--font-display)] font-black text-[clamp(28px,5vw,44px)] leading-tight text-[--color-ink] dark:text-[--color-dark-text] mb-6">
                What Was Betrayed.
                <br />
                <span className="text-[--color-saffron]">What Was Reclaimed.</span>
              </h2>

              <div className="space-y-4 text-[15px] leading-[1.8] text-[--color-ink-soft] dark:text-[rgba(240,239,232,0.85)] max-w-3xl">
                <p>
                  The arc of this document is not about political parties. It is
                  about power and its consequences. For six decades, the majority
                  of India&apos;s citizens — predominantly rural, predominantly poor —
                  lived in a country whose establishment operated as if their
                  dignity, their security, and their civilizational identity were
                  problems to be managed rather than assets to be protected.
                </p>
                <p>
                  The soldier sent to the Himalayas in canvas shoes. The woman
                  whose Supreme Court victory was legislated away. The farmer eating
                  imported grain because his government built steel plants instead
                  of irrigation canals. The city that mourned 166 dead while a
                  senior leader stood on a stage blaming the wrong enemy. The man
                  who needed a toilet and waited 67 years. These are not statistics.
                  They are the lived cost of governance conducted for constituencies
                  other than the Indian citizen.
                </p>
                <p>
                  India&apos;s reclamation — incomplete, imperfect, ongoing — rests on
                  a simple assertion: that the farmer&apos;s dignity matters. That the
                  army&apos;s integrity is not available for political debate. That the
                  nation&apos;s territory is not a bargaining chip in diplomatic image
                  management. And that a government&apos;s first obligation is to the
                  people who live within its borders — not to those outside it who
                  judge whether it deserves their approval.
                </p>
                <p className="font-[family-name:var(--font-display)] font-bold text-[18px] text-[--color-ink] dark:text-[--color-dark-text] mt-2">
                  That is not a revolutionary idea. It is the minimum.
                </p>
              </div>

              {/* Footer disclaimer */}
              <div className="
                mt-12 p-4 rounded-[--radius-md]
                border border-[--color-border] dark:border-[--color-dark-border]
                bg-white/50 dark:bg-[--color-dark-card]/50
                font-[family-name:var(--font-mono)] text-[11px] leading-[1.8]
                text-[--color-muted] dark:text-[--color-dark-muted]
              ">
                <strong className="text-[--color-ink] dark:text-[--color-dark-text] uppercase tracking-widest text-[10px]">
                  Note on sourcing:
                </strong>{" "}
                All claims without footnote markers are from primary sources:
                parliamentary records, CAG reports, Supreme Court judgments, or
                judicial commission findings. Claims marked [Alleged] are sourced
                from named individuals but disputed. The De La Rue–ISI operational
                link is assessed intelligence, not proven in open court.
                <br />
                <br />
                <strong className="text-[--color-ink] dark:text-[--color-dark-text] uppercase tracking-widest text-[10px]">
                  Primary sources:
                </strong>{" "}
                Justice Shah Commission Report (1978) · CAG Reports 2008–2013 ·
                Nanavati Commission Report (2005) · Supreme Court: Ismail Faruqui
                v. Union of India · Allahabad HC Election Case 1975 · Lok Sabha
                Debates 1986 (Muslim Women Act) · Rakesh Maria, &quot;Let Me Say It
                Now&quot; · RBI Annual Reports on FICN · Parliamentary Standing
                Committee on Home Affairs — FICN Reports
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="tricolor-bar mb-6">
            <div className="t1" />
            <div className="t2" />
            <div className="t3" />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[--color-subtle] dark:text-[--color-dark-muted] uppercase tracking-widest">
              India Governance Audit · 1947–2014 · Public Interest Document
            </p>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[--color-subtle] dark:text-[--color-dark-muted]">
              Built with Next.js · Tailwind CSS v4
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
