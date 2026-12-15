import Image from "next/image";
import React from "react";
import Question from "@/components/assets/img/question.svg";
import { Mail, Phone } from "lucide-react";
import { articles } from "../page";
import Link from "next/link";

interface PageProps {
    // define props here
}

export const metadata = {
    title: "First-to-File vs. First-to-Use Trademark Systems: What International Businesses Should Know",
    description:
        "How trademark rights arise differently around the world, which major markets are first-to-file or first-to-use, and how to build a filing strategy that works in both.",
    keywords: [
        "First-to-File Trademark",
        "First-to-Use Trademark",
        "International Trademark Strategy",
        "Trademark Squatting",
        "Madrid System",
        "Paris Convention Priority",
    ],
};

const h2 = "text-[20px] sm:text-[22px] md:text-[25px] font-bold";
const h3 = "text-[18px] sm:text-[20px] md:text-[22px] font-bold";
const p = "text-[14px] sm:text-[15px] md:text-[16px]";
const ul = "list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const ol = "list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const table = "w-full text-left border-collapse text-[13px] sm:text-[14px] md:text-[15px]";
const thead = "bg-[#202F5A] text-white";
const th = "p-2 sm:p-3 border border-gray-300";
const td = "p-2 sm:p-3 border border-gray-300";
const tdb = "p-2 sm:p-3 border border-gray-300 font-bold";

const page: React.FC<PageProps> = (props) => {
    return (
        <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
            <section className="w-full md:w-[65%] space-y-5">
                <Image
                    src="/images/S1_First-to-File vs. First-to-Use Trademark Systems.jpg"
                    alt="First-to-File vs. First-to-Use Trademark Systems: What International Businesses Should Know"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                />
                <div className="flex flex-col ">
                    <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
                        First-to-File vs. First-to-Use Trademark Systems: What International Businesses Should Know
                    </h1>

                    <span className="text-[12px] sm:text-[14px] text-blue-600">
                        Published on 12/15/2026
                    </span>
                </div>
                <div className="space-y-4 sm:space-y-5 text-justify">
                    <p className={`text-justify ${p}`}>
                        A company that has spent years building a brand at home often assumes that its rights travel with it. They do not. This practical guide from{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://effemark.com" target="_blank" rel="noopener noreferrer">
                            EffeMark
                        </a>{" "}
                        explains how the basis of trademark rights differs around the world and how to build a filing strategy that works in both kinds of system.
                    </p>
                    <p className={p}>
                        Trademark rights are territorial: a mark is protected only in the countries where the law gives the owner rights, and the way those rights arise differs from country to country. In some jurisdictions rights come principally from use in commerce. In others, they come principally from registration, so that the first person to file an application wins, regardless of who used the mark first.
                    </p>
                    <p className={p}>
                        This difference is not academic. Businesses expanding abroad regularly discover that a local distributor, a competitor or an opportunistic &quot;trademark squatter&quot; has already registered their name in the target market, forcing a costly buy-out, a rebrand or years of litigation. This article explains the two main systems, identifies where each applies, describes the exceptions and hybrid regimes that blur the line and sets out a practical strategy for international businesses.
                    </p>

                    <h2 className={h2}>The Two Models in Outline</h2>

                    <h3 className={h3}>First-to-Use (Use-Based) Systems</h3>
                    <p className={p}>
                        In a first-to-use system, the person who first uses a mark in commerce in connection with particular goods or services in a territory acquires the superior right to it there. Registration is generally evidence of, or a supplement to, that right and not its source. The earlier user can usually oppose or cancel a later registration and can often continue using the mark in its area of use even against a later registrant.
                    </p>
                    <p className={p}>
                        The United States is the best-known example. Rights at common law arise from actual use, and the Lanham Act allows a federal registration to be based on use in commerce (Section 1(a)) or on a bona fide intention to use the mark (Section 1(b)). An intent-to-use applicant gets a priority date equal to the filing date, but only if the mark is eventually registered (15 U.S.C. 1057(c)), and a registration will not issue until use is shown through a statement of use. Priority disputes are decided by asking who first used the mark, or who first filed a successful intent-to-use application.
                    </p>

                    <h3 className={h3}>First-to-File (Registration-Based) Systems</h3>
                    <p className={p}>
                        In a first-to-file system, the right to a mark is acquired by registering it, and the first applicant is generally entitled to registration whether or not it has used the mark and whether or not anyone else used it earlier. Prior use usually gives only limited remedies: some systems allow earlier users to oppose or invalidate registrations that were filed in bad faith or that conflict with well-known or already-influential marks, but absent those narrow routes, the registrant prevails.
                    </p>
                    <p className={p}>
                        The majority of the world&apos;s trademark systems are first-to-file or are predominantly so. Their main justification is legal certainty: the register is the single source of truth, and third parties can search it and rely on it.
                    </p>
                    <p className={p}>
                        <b>Key point.</b> &quot;First-to-file&quot; and &quot;first-to-use&quot; describe a spectrum. Almost every system has exceptions, such as protection for well-known marks, bad-faith filings, agent or distributor registrations and limited prior-user defences. Understanding those exceptions is as important as knowing the headline rule.
                    </p>

                    <h2 className={h2}>A Snapshot by Jurisdiction</h2>
                    <p className={p}>
                        The table below summarizes how rights primarily arise in major markets. It is a general guide: details change and the exceptions are significant. Local counsel should confirm the position before any decision is made.
                    </p>
                    <div className="overflow-x-auto">
                        <table className={table}>
                            <thead>
                                <tr className={thead}>
                                    <th className={th}>Jurisdiction</th>
                                    <th className={th}>General Basis</th>
                                    <th className={th}>Key Points for International Businesses</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className={tdb}>United States</td>
                                    <td className={td}>First-to-use (with intent-to-use filing option)</td>
                                    <td className={td}>Common-law rights arise from use; federal registration requires use or bona fide intent to use. Foreign applicants can also rely on a home registration (Section 44(e)) or a Paris Convention priority claim (Section 44(d)), but must still show use to maintain the registration. Earlier users can oppose or cancel.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>European Union (EUTM)</td>
                                    <td className={td}>First-to-file</td>
                                    <td className={td}>A single EUTM covers all member states. No use is required to register, but it must be used within five years. Earlier national or EU rights and bad-faith applications (Art. 59(1)(b) EUTMR) can be grounds for invalidity. Unregistered earlier rights of more than local significance can support an opposition.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>United Kingdom</td>
                                    <td className={td}>First-to-file with strong passing-off overlay</td>
                                    <td className={td}>Registration gives statutory rights, but an earlier user with goodwill can oppose or invalidate under Section 5(4)(a) Trade Marks Act 1994 (passing off), and bad-faith filings are barred by Section 3(6).</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>China</td>
                                    <td className={td}>First-to-file</td>
                                    <td className={td}>The best-known squatting risk. Unregistered marks get limited help: Article 32 of the Trademark Law protects an earlier mark with &quot;certain influence&quot; in China against pre-emptive registration by another by improper means, Article 4 bars bad-faith applications not intended for use, Article 15 addresses registrations by agents and distributors and Article 13 protects well-known marks. Chinese-character versions of foreign names should be filed separately.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Japan</td>
                                    <td className={td}>First-to-file</td>
                                    <td className={td}>Prior use gives a defence only where the mark was well known at the time of the other party&apos;s filing. Bad-faith filings can be invalidated.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>South Korea</td>
                                    <td className={td}>First-to-file</td>
                                    <td className={td}>Similar to Japan. Marks well known among consumers in Korea are protected against later conflicting applications, and bad-faith applications can be refused or cancelled.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>India</td>
                                    <td className={td}>First-to-use (registration important)</td>
                                    <td className={td}>Section 34 of the Trade Marks Act 1999 preserves the rights of a prior continuous user even against a registered proprietor, and passing off protects unregistered marks. Registration still matters: it creates a presumption of validity and is needed to sue for infringement. Well-known marks receive broader protection.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Canada</td>
                                    <td className={td}>First-to-file in practice, with prior-use rights</td>
                                    <td className={td}>Since 17 June 2019, use is no longer required before registration. Prior use can still ground opposition or invalidity claims, and applications filed in bad faith can be challenged.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Australia</td>
                                    <td className={td}>Hybrid</td>
                                    <td className={td}>An applicant must claim to be the owner of the mark, and earlier use can defeat or limit a later application. Prior-user rights and opposition grounds based on reputation exist.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Brazil</td>
                                    <td className={td}>First-to-file</td>
                                    <td className={td}>Good-faith prior users of at least six months can claim a right of preference over a later filer, and &quot;notoriously known&quot; marks receive special protection regardless of registration.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Mexico</td>
                                    <td className={td}>First-to-file with use-related requirements</td>
                                    <td className={td}>Registration is the main source of rights. Since the 2018-2020 reforms, a declaration of use is needed after registration, and bad-faith filings can be cancelled.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Southeast Asia (e.g., Vietnam, Indonesia, Thailand)</td>
                                    <td className={td}>Predominantly first-to-file</td>
                                    <td className={td}>Pre-emptive filing is common; protection for unregistered foreign marks is limited unless they are well known. Early filing is essential.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Middle East and many other countries</td>
                                    <td className={td}>Mostly first-to-file</td>
                                    <td className={td}>Check local rules; registration is usually the safest route to enforceable rights.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className={h2}>The Risks for International Businesses</h2>

                    <h3 className={h3}>Trademark Squatting and Brand Hijacking</h3>
                    <p className={p}>
                        In first-to-file jurisdictions, opportunists file marks identical to successful foreign brands in the hope of selling them back to the owner or of blocking market entry. Famous disputes have involved Western consumer brands, sports stars and software companies. Chinese courts have developed more robust bad-faith doctrines in recent years, and the 2019 amendments to the Trademark Law emphasise that applications not intended for use can be refused, but outcomes still depend on evidence and cases take time.
                    </p>

                    <h3 className={h3}>Distributors, Agents and Licensees</h3>
                    <p className={p}>
                        A common scenario is that a foreign distributor registers the brand it has been appointed to sell. Many laws, including the Paris Convention (Article 6septies) and several national statutes, give the principal a right to oppose or claim registrations made by an agent or representative without authorization. These protections are valuable but still require action, usually within strict time limits.
                    </p>

                    <h3 className={h3}>Conflicting Rights in a Use-Based Country</h3>
                    <p className={p}>
                        A business that files first abroad is not immune from problems in use-based countries. In the United States, a company that registers a mark without prior use there (for example, relying on a foreign registration) may face a challenger who has used a similar mark in a region and who can oppose or seek cancellation. The registration may also be vulnerable if the registrant never begins use.
                    </p>

                    <h3 className={h3}>Non-Use and Loss of Rights</h3>
                    <p className={p}>
                        First-to-file does not mean file-and-forget. Most registrations can be cancelled for non-use after a period of three to five years. Where the register is crowded with pre-emptive filings, proof of genuine use becomes the key weapon in clearing the path.
                    </p>

                    <h3 className={h3}>Cultural and Linguistic Issues</h3>
                    <p className={p}>
                        In markets with non-Latin scripts, consumers often refer to a foreign brand by a local transliteration or translation, which may not match the owner&apos;s chosen name. If the owner does not register its own version, a third party can. A coherent naming plan, including phonetic and meaning-based forms, should be filed early.
                    </p>

                    <h2 className={h2}>International Mechanisms That Help</h2>

                    <h3 className={h3}>The Paris Convention Priority Period</h3>
                    <p className={p}>
                        Under Article 4 of the Paris Convention, an applicant who files a first application in one member country has six months to file corresponding applications in other member countries and claim the first filing date as the effective date. This is a powerful tool: it neutralises intervening filings by others during the priority period. It must be planned in advance, since the six months pass quickly and the cost of simultaneous filings is front-loaded.
                    </p>

                    <h3 className={h3}>The Madrid System</h3>
                    <p className={p}>
                        The Madrid System, administered by WIPO, allows a single international application, based on a home application or registration, to designate many member countries. It reduces cost and administrative burden. Points to note:
                    </p>
                    <ul className={ul}>
                        <li><b>Dependency:</b> for five years, the international registration depends on the basic application or registration. If the basic mark is cancelled in that period (&quot;central attack&quot;), the international registration falls with it, though it can be converted into national filings.</li>
                        <li><b>National examination:</b> each designated office examines under its own law and can issue a refusal, usually within 12 or 18 months. Madrid does not override first-to-file rules; a prior conflicting registration in the designated country can still block the mark.</li>
                        <li><b>Coverage:</b> not every country is a member, and some significant markets may require separate national filings or additional steps.</li>
                        <li><b>Scope:</b> the goods and services in the international registration cannot exceed those in the basic mark, so overly narrow home filings limit international scope.</li>
                    </ul>

                    <h3 className={h3}>Regional Systems</h3>
                    <p className={p}>
                        The EU trademark, the African Intellectual Property Organization (OAPI) and the African Regional IP Organization (ARIPO), the Benelux Office and the Eurasian system provide regional coverage. They can be economical, but each has its own rules on opposition, use and invalidity.
                    </p>

                    <h3 className={h3}>Well-Known Mark Protection</h3>
                    <p className={p}>
                        Article 6bis of the Paris Convention and Article 16 of TRIPS require members to protect well-known marks even if they are not registered locally, at least against identical or similar marks on identical or similar goods (and, under TRIPS, in some cases beyond). In practice, recognition requires evidence of the mark&apos;s fame within the relevant sector of the public in the country concerned. Foreign fame alone is often insufficient. Many authorities and courts recognise well-known status only for marks with strong, documented local reputation.
                    </p>

                    <h2 className={h2}>A Practical Strategy</h2>
                    <ol className={ol}>
                        <li><b>Prioritise markets early.</b> Identify the countries where you currently sell, plan to sell in the next three to five years, manufacture, or where counterfeiting is likely. Include manufacturing countries, since goods can be seized at customs there under a local registration.</li>
                        <li><b>Clear before you commit.</b> Run trademark searches, including phonetic and, where relevant, transliterated forms, before launching a brand in a new country. Check whether a squatter has already filed. If so, plan a response (negotiation, opposition, invalidation, or an alternative brand) before entering.</li>
                        <li><b>File first, then expand.</b> File a home application and file in key markets within the six-month Paris priority window. If budget is limited, prioritise first-to-file countries with high squatting risk and strong manufacturing or market relevance.</li>
                        <li><b>File the right marks.</b> File the word mark, the logo and, where applicable, local-language versions. Consider slogans and product names separately. Choose goods and services classes broadly enough to cover planned expansion.</li>
                        <li><b>Use Madrid wisely.</b> Use the Madrid System for efficiency, but make direct national filings in markets where local scripts, rapid examination, or strategic importance warrant them.</li>
                        <li><b>Control the supply chain.</b> Contracts with distributors, agents, manufacturers and licensees should state that the principal owns the marks, forbid the other party from registering them (or similar marks and domain names), require assignment of any such registrations on demand and provide for termination and transfer at the end of the relationship.</li>
                        <li><b>Document use everywhere.</b> Keep dated evidence of sales, advertising, trade shows, web traffic and regional awareness. This supports well-known mark claims, prior-use defences and answers to non-use cancellation actions.</li>
                        <li><b>Watch the registers.</b> Subscribe to watch services in key jurisdictions to catch conflicting filings during opposition windows, which are often only one to three months long.</li>
                        <li><b>Record with customs.</b> Where available (for example China, the EU, the US), record registrations with customs authorities to enable border enforcement.</li>
                        <li><b>Own the domains and social handles.</b> Brand squatting is not limited to trademark registers; secure domain names, marketplace brand registries and social-media handles in parallel.</li>
                    </ol>

                    <h2 className={h2}>What to Do If Someone Has Already Registered Your Mark</h2>
                    <ol className={ol}>
                        <li><b>Verify the facts.</b> Identify the registrant, the date of filing, the goods and services and whether the mark is being used. Obtain a certified copy of the record if needed.</li>
                        <li><b>Check the deadlines.</b> Opposition and invalidation deadlines can be short, while non-use cancellation may require waiting until a five-year or three-year period has passed.</li>
                        <li><b>Assess your grounds.</b> Possible grounds include bad faith, prior unregistered rights with sufficient reputation, agent or distributor registration, well-known mark status, passing off and non-use.</li>
                        <li><b>Collect evidence.</b> Gather proof of earlier use and reputation in the country, proof of the registrant&apos;s knowledge of your mark (prior business dealings, copying of trade dress or logo) and evidence of a pattern of squatting.</li>
                        <li><b>Consider commercial options.</b> Negotiated purchase, licence-back or co-existence agreements can be faster and cheaper than litigation, although paying squatters can encourage future conduct.</li>
                        <li><b>Have a fallback brand.</b> If the dispute will take years, a local brand variation may allow market entry in the meantime.</li>
                    </ol>

                    <h2 className={h2}>Common Misconceptions</h2>
                    <div className="overflow-x-auto">
                        <table className={table}>
                            <thead>
                                <tr className={thead}>
                                    <th className={th}>Misconception</th>
                                    <th className={th}>Reality</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className={tdb}>&quot;A US registration protects us worldwide.&quot;</td>
                                    <td className={td}>Trademark rights are territorial. A US registration has no effect in other countries, except as a basis for a priority claim or a Madrid application.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>&quot;We are famous at home, so we are well known abroad.&quot;</td>
                                    <td className={td}>Many countries require evidence of reputation within their own territory. Foreign fame alone often does not suffice.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>&quot;A Madrid registration guarantees protection in all designated countries.&quot;</td>
                                    <td className={td}>Each office examines and can refuse the mark. A prior conflicting local right can block it.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>&quot;We can wait until we have sales to file.&quot;</td>
                                    <td className={td}>In first-to-file countries, waiting is the single largest risk. Filing costs are modest compared with the cost of recovering a hijacked mark.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>&quot;Use-based countries do not require registration.&quot;</td>
                                    <td className={td}>Registration still offers significant advantages: presumptions of validity and ownership, nationwide priority, easier enforcement and access to customs recordal.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>&quot;Once registered, the mark is safe.&quot;</td>
                                    <td className={td}>Registrations can be cancelled for non-use, abandonment, genericide or bad faith. Maintenance and genuine use are essential.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className={h2}>Final Thoughts</h2>
                    <p className={p}>
                        The divide between first-to-file and first-to-use systems is one of the most important structural features of international trademark law. For businesses, the practical lesson is simple: do not rely on use alone beyond use-based jurisdictions, and do not rely on registration alone in use-based ones. Combine early, well-planned filings in key markets with disciplined evidence of use, tight contracts with partners and active monitoring. Brand owners who treat trademark clearance and filing as part of market-entry planning, not as an afterthought, avoid the most expensive and avoidable disputes in global commerce.
                    </p>
                    <p className={p}>
                        At EffeMark, we help organizations combine careful searching, disciplined monitoring, and well-documented enforcement. Whether you need a{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://www.effemark.com/trademark-search-services">
                            comprehensive trademark search
                        </a>{" "}
                        before adopting a name or ongoing{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://www.effemark.com/trademark-monitoring">
                            trademark monitoring
                        </a>{" "}
                        to protect what you have built, our team is ready to support your brand at every stage.
                    </p>
                    <p className="text-[12px] sm:text-[13px] md:text-[14px] italic">
                        This article is provided for general informational purposes only and does not constitute legal advice. Rules, fees and deadlines change; confirm current requirements with the relevant patent or trademark office and qualified counsel before acting.
                    </p>
                </div>
            </section>
            <section className="w-full md:w-[35%] space-y-6 md:space-y-10">
                <section className="bg-[#202F5A] py-4 md:py-5 rounded-2xl">
                    <h4 className="text-white text-center text-lg sm:text-xl">
                        Recent Posts
                    </h4>
                    <ul className="p-3 sm:p-5 space-y-3 sm:space-y-5">
                        {articles
                            .slice(-5)
                            .reverse()
                            .map((article) => (
                                <Link href={`/articles/${article.slug}`} key={article.slug} className="p-3 sm:p-5 space-y-3 sm:space-y-5">
                                    <li className="cursor-pointer border-b-[1px] border-white p-1 rounded">
                                        <div className="flex items-center gap-2 sm:gap-3">
                                            <div className="flex-shrink-0">
                                                <Image
                                                    src={article.filepath}
                                                    alt="Blog Banner"
                                                    width={100}
                                                    height={100}
                                                    className="w-20 sm:w-24 md:w-28 h-auto"
                                                />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <h3 className="text-white text-[11px] sm:text-[12px] md:text-[13px] line-clamp-2">
                                                    {article.heading}
                                                </h3>
                                            </div>
                                        </div>
                                    </li>
                                </Link>
                            ))}
                    </ul>
                </section>
                <section className="flex items-center justify-center relative">
                    <Image
                        src={Question}
                        alt="Question Icon"
                        className="w-full h-auto max-w-[200px] sm:max-w-[250px] md:max-w-none"
                    />
                    <div className="flex flex-col items-center absolute top-[60%] left-0 right-0 bottom-0 inset-0 space-y-2">
                        <a
                            href="mailto:info@effemark.com"
                            className="flex items-center gap-2 text-[14px] sm:text-[16px] md:text-[18px] text-white break-all px-2 text-center"
                        >
                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                            <span className="break-all">info@effemark.com</span>
                        </a>
                        <a
                            href="tel:+13124285732"
                            className="flex items-center gap-2 text-[14px] sm:text-[16px] md:text-[18px] text-white"
                        >
                            <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                            <span>+1 (312) 428-5732</span>
                        </a>
                    </div>
                </section>
            </section>
        </main>
    );
};

export default page;