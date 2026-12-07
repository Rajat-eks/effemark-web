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
    title: "Can You Trademark a Name That Is Already Used by Another Business?",
    description:
        "Priority, likelihood of confusion and the realistic options when someone else already uses your name: how trademark rights arise, the DuPont test, common scenarios, risks, a clearance process and international notes.",
    keywords: [
        "Trademark Name Already Used",
        "Likelihood of Confusion",
        "Trademark Priority",
        "Concurrent Use Registration",
        "Trademark Clearance Search",
        "Coexistence Agreement",
    ],
};

const page: React.FC<PageProps> = (props) => {
    return (
        <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
            <section className="w-full md:w-[65%] space-y-5">
                <Image
                    src="/images/S2_Can You Trademark a Name That Is Already Used by Another Business.jpg"
                    alt="Can You Trademark a Name That Is Already Used by Another Business?"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                />
                <div className="flex flex-col ">
                    <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
                        Can You Trademark a Name That Is Already Used by Another Business?
                    </h1>

                    <span className="text-[12px] sm:text-[14px] text-blue-600">
                        Published on 12/07/2026
                    </span>
                </div>
                <div className="space-y-4 sm:space-y-5 text-justify">
                    <p className="text-justify text-[14px] sm:text-[15px] md:text-[16px]">
                        Choosing a business name that someone else already uses is one of the most common and most expensive branding mistakes. This guide from{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://effemark.com" target="_blank" rel="noopener noreferrer">
                            EffeMark
                        </a>{" "}
                        explains how priority and likelihood of confusion decide who owns a name, which scenarios allow coexistence, what risks you face if you proceed anyway, and how to run a practical clearance process, with notes on the EU, UK, India, and China.
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        The Short Answer
                    </h2>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Sometimes, yes. Often, no. And even when a registration is possible, it may not be safe. Trademark law does not give a monopoly over a word. It protects consumers from confusion about who is behind goods and services. Two businesses can therefore use the same or similar name if their goods, services, customers, and territories are different enough that buyers will not be misled. On the other hand, adopting a name that is confusingly similar to an existing mark in a related field can result in a refused application, an opposition, a cancellation, or an infringement suit and, in the worst case, forced rebranding.
                    </p>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        This article uses United States law as the main reference, with notes on other jurisdictions. The key question is never &quot;Does someone else use this name?&quot; but &quot;Who has priority, and would my use likely confuse consumers?&quot;
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        How Trademark Rights Arise
                    </h2>
                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Use Creates Rights (United States)
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        In the United States, rights come from use in commerce, not from registration. A business that uses a name as a mark gets common-law rights in the geographic area where it is known and in its natural zone of expansion. Federal registration on the Principal Register (Lanham Act, 15 U.S.C. § 1051 et seq.) adds nationwide priority as of the filing date (constructive use under § 1057(c)), a legal presumption of validity and ownership, and access to federal court remedies, but it does not wipe out earlier users&apos; rights.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Registration Creates Rights (First-to-File Systems)
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Most countries, including China, Japan, the member states of the EU (for EU trade marks), and India (with some protection for well-known and prior-used marks), follow a first-to-file approach, where the first applicant generally wins, though bad-faith filings can be challenged. In such systems an unregistered user abroad may have limited rights unless its mark is famous or the later filing was made in bad faith. This is why international brand owners often file early in key markets.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Intent-to-Use Applications
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        A U.S. applicant that has not yet used its mark can file an intent-to-use (ITU) application under § 1051(b). If the application matures to registration, the applicant&apos;s priority relates back to the filing date, subject to the rights of anyone who used the mark earlier. This is a useful way to reserve a name, but it will not overcome a prior user.
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        The Core Test: Likelihood of Confusion
                    </h2>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        The USPTO refuses registration under § 2(d) of the Lanham Act (15 U.S.C. § 1052(d)) if a mark so resembles a registered mark or a previously used mark as to be likely to cause confusion. In practice, examining attorneys cite only registered or pending marks, while owners of unregistered prior marks must object by opposition or cancellation. Courts and the Trademark Trial and Appeal Board (TTAB) apply a multi-factor test. The best known is the DuPont test (In re E. I. du Pont de Nemours &amp; Co., 476 F.2d 1357 (C.C.P.A. 1973)); federal circuits use their own variants, such as Polaroid in the Second Circuit or Sleekcraft in the Ninth.
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-[13px] sm:text-[14px] md:text-[15px]">
                            <thead>
                                <tr className="bg-[#202F5A] text-white">
                                    <th className="p-2 sm:p-3 border border-gray-300">Factor</th>
                                    <th className="p-2 sm:p-3 border border-gray-300">What It Asks</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Similarity of the marks</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Are the marks alike in appearance, sound, meaning, and overall commercial impression? Identical names are not always fatal, but they weigh heavily.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Relatedness of goods or services</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Would consumers think the goods or services come from the same source, or are they sold in similar channels? This is often the deciding factor.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Trade channels and customers</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Do they reach the same buyers through the same stores, platforms, or channels?</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Strength of the earlier mark</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Is the existing mark inherently distinctive (coined or arbitrary) or weak (descriptive or suggestive)? Famous marks get a wider zone of protection.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Buyer sophistication and price</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Careful purchasers of costly goods are less easily confused.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Actual confusion</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Evidence of mistaken inquiries, misdirected orders, or complaints is highly probative, although lack of it is less so.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Third-party use</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">If many unrelated businesses use similar marks in the field, each mark gets a narrower scope.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Intent</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Bad faith, or a copying motive, weighs against the later user.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        <b>How this works in practice:</b> &quot;Delta&quot; is used by an airline, a faucet company, and a dental plan, because the goods and services are distant. By contrast, two software companies selling accounting tools under near-identical names would face a strong conflict. A famous mark such as one for sportswear may block unrelated goods if consumers would still assume a link or if the owner proves dilution.
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        Scenarios: When Can You Use or Register a Name Another Business Already Uses?
                    </h2>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Different Industries and Unrelated Goods
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        If the other business operates in a clearly unrelated field, you may have a good chance of registration and safe use, provided the other mark is not famous. The strength of the argument depends on evidence: how far apart the markets are, whether consumers would plausibly assume a connection, and whether the goods might ever move into each other&apos;s fields.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        The Other User Is Local and Unregistered
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        A small prior user holds rights in its own area. If you are first to register federally, you may obtain a registration, but the earlier local user generally keeps the right to continue in its area of prior use (15 U.S.C. § 1115(b)(5), the &quot;limited area&quot; defense). Your nationwide rights will not extend into that area. The classic doctrines here are Hanover Star Milling Co. v. Metcalf and United Drug Co. v. Theodore Rectanus Co., and the &quot;Dawn Donut rule,&quot; under which a registrant generally cannot enjoin a remote user until there is a likelihood the registrant will enter that market.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        The Existing Registration Is Old, Weak, or Unused
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
                        <li><b>Abandonment:</b> a mark not used for three consecutive years with no intent to resume is presumed abandoned (15 U.S.C. § 1127). A petition to cancel may be filed on that ground at any time.</li>
                        <li><b>Non-use or fraud:</b> registrations obtained without use, or with false statements, can be attacked.</li>
                        <li><b>Genericness or mere descriptiveness:</b> a mark that has become the common name for the goods can be cancelled. A merely descriptive registration can be challenged within five years of registration; after that, it is more difficult.</li>
                        <li><b>Five-year window:</b> a petition to cancel on the ground of priority and likelihood of confusion generally must be filed within five years of registration (15 U.S.C. § 1064). Later, only specific grounds such as abandonment, genericness, or fraud remain.</li>
                        <li><b>Section 8 maintenance:</b> registrations lapse if the owner does not file declarations of use between years five and six and renewals at ten-year intervals. The USPTO database shows status, but always confirm actual use in the market.</li>
                    </ul>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        You Are the Senior User
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        If you used the name before the other business, you may oppose their application (within 30 days of publication, extendable) or petition to cancel their registration, within the time limits for the relevant ground. A senior user who has delayed for years may face laches or acquiescence defenses, so prompt action is important.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Consent and Coexistence Agreements
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Parties can agree to share a name by drawing lines: geographical limits, field of use, different logos or trade dress, and duties to avoid confusion and cooperate if it arises. Examining attorneys and the TTAB give considerable weight to detailed consent agreements that explain why confusion is unlikely and show that the parties, who know the market best, believe so. A simple &quot;naked&quot; consent that merely says the owner does not object receives less weight. (See, for example, In re Four Seasons Hotels Ltd., 987 F.2d 1565 (Fed. Cir. 1993).)
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Concurrent Use Registration
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Section 2(d) allows a concurrent use registration where two parties each use the mark lawfully in separate territories. The applicant must have begun use before the earliest filing date of the other party&apos;s application or registration. The TTAB then fixes the territories in a concurrent use proceeding. This is a specialized, relatively slow process, but it can legitimize regional coexistence.
                    </p>

                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">
                        Adding Distinguishing Elements
                    </h3>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        A modified name or combined mark (for example, adding a distinctive house mark or a different leading word) may avoid confusion if the added matter changes the overall impression. But simply adding a generic word, a geographic term, or &quot;Co.&quot; rarely helps. Where the shared element is the dominant portion of the mark, the examiner will likely still see a conflict.
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        Risks of Using a Name Someone Else Already Uses
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
                        <li><b>Refusal or opposition:</b> registration may be denied at examination or defeated by opposition (15 U.S.C. § 1063).</li>
                        <li><b>Infringement liability:</b> federal infringement and unfair-competition claims (15 U.S.C. §§ 1114 and 1125(a)) can lead to injunctions, profits, damages, and, in exceptional cases, attorney&apos;s fees.</li>
                        <li><b>Dilution:</b> owners of famous marks may stop uses that blur or tarnish the mark even without confusion (15 U.S.C. § 1125(c)).</li>
                        <li><b>Domain and social handles:</b> platforms and domain-dispute policies (such as the UDRP) provide fast takedown routes for infringers or bad-faith registrants.</li>
                        <li><b>Sunk costs:</b> signage, packaging, marketing, and goodwill built on a name that must later be abandoned are costly to replace.</li>
                        <li><b>Willfulness:</b> knowing about a prior mark and proceeding anyway may support enhanced remedies.</li>
                    </ul>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        A Practical Clearance Process
                    </h2>
                    <ol className="list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
                        <li><b>Run a knockout search</b> of the USPTO database (identical and similar marks, phonetic equivalents, translations, and variants), then state registers and business-name databases.</li>
                        <li><b>Search common law sources:</b> web search, app stores, social media, domain names, trade directories, industry publications, and marketplaces. Many conflicts come from unregistered users.</li>
                        <li><b>Check international markets</b> where you will operate (WIPO Global Brand Database, EUIPO TMview, and national registers).</li>
                        <li><b>Analyze each hit</b> by comparing marks, goods and services, channels, strength, and the other party&apos;s apparent geographic reach and date of first use.</li>
                        <li><b>Investigate the prior user</b> where risk is high: when it started use, where it sells, whether it still uses the name, and whether its registration is vulnerable.</li>
                        <li><b>Choose a path:</b> proceed, modify the name, seek consent, buy the mark (with an assignment that transfers the goodwill, since assignments &quot;in gross&quot; are invalid), challenge the registration, or pick a new name.</li>
                        <li><b>File early:</b> an application or ITU filing secures priority against later adopters while you work through the remaining issues.</li>
                        <li><b>Monitor:</b> use watch services to detect later conflicting filings and uses.</li>
                    </ol>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Professional full searches and an opinion from a trademark attorney are worth the cost for any name you plan to build a business on. A free search of the USPTO database alone cannot rule out unregistered common-law rights.
                    </p>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        Options if There Is a Conflict
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-[13px] sm:text-[14px] md:text-[15px]">
                            <thead>
                                <tr className="bg-[#202F5A] text-white">
                                    <th className="p-2 sm:p-3 border border-gray-300">Option</th>
                                    <th className="p-2 sm:p-3 border border-gray-300">When It Makes Sense</th>
                                    <th className="p-2 sm:p-3 border border-gray-300">Main Drawback</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Change the name</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Rights are clearly senior and goods are closely related</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Rebranding cost, loss of goodwill if already launched</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Seek consent or coexistence</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Parties operate in different markets or areas and are willing to cooperate</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Needs the other side&apos;s agreement and may require restrictions on expansion</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Buy or license the mark</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">The other owner has a mark of value but is not using it fully</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Price and the need for a proper assignment with goodwill or a quality-controlled license</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Cancel or oppose</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">The other mark is abandoned, void, or not yet registered and you are senior</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Cost, time, and uncertain outcome</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Narrow your goods or territory</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">You can accept a limited field</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Reduces long-term brand value</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Concurrent use registration</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Regional businesses with good-faith adoption</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Complex, restricts each party to its territory</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 border border-gray-300 font-bold">Proceed with differentiation</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Confusion appears unlikely after careful analysis</td>
                                    <td className="p-2 sm:p-3 border border-gray-300">Residual litigation risk; keep documents of the analysis</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        International Notes
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
                        <li><b>European Union:</b> an EU trade mark can be opposed by owners of earlier EU, national, or international marks on grounds of identity or similarity and likelihood of confusion, and bad-faith filings can be cancelled.</li>
                        <li><b>United Kingdom:</b> relative grounds under the Trade Marks Act 1994 allow earlier mark owners to oppose, and passing off protects unregistered goodwill.</li>
                        <li><b>India:</b> the Trade Marks Act, 1999 protects registered marks and recognizes passing off for prior unregistered users. Courts have granted strong relief to prior users and well-known marks.</li>
                        <li><b>China and others:</b> first-to-file systems create a risk of squatting. File early and consider Chinese-language versions of the name.</li>
                        <li><b>Madrid System:</b> an international registration lets you extend protection through one application, but it depends on a basic application for the first five years (&quot;central attack&quot;).</li>
                    </ul>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        Key Takeaways
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
                        <li>You can sometimes register a name already used by another business, but only if confusion is unlikely or you hold priority.</li>
                        <li>In the U.S., the first to use usually holds the stronger rights, while in many other countries the first to file does.</li>
                        <li>The most decisive factors are similarity of the marks and relatedness of the goods or services.</li>
                        <li>Consent agreements, concurrent use, abandonment challenges, and distinguishing modifications are real routes, but each depends on the facts.</li>
                        <li>Do a thorough clearance search before launching, file early, and keep records showing your dates of first use.</li>
                        <li>When the stakes are high, ask a qualified trademark attorney for an opinion specific to your situation.</li>
                    </ul>

                    <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
                        Final Thoughts
                    </h2>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        Another business already using your preferred name does not automatically end the conversation, but it does change the question from &quot;Is the name taken?&quot; to &quot;Who is senior, and how close are we?&quot; Answering that early, before you invest in signage, packaging, and marketing, is far cheaper than answering it in an opposition or a courtroom.
                    </p>
                    <p className="text-[14px] sm:text-[15px] md:text-[16px]">
                        At EffeMark, we help businesses identify conflicts, assess priority, and choose the safest path forward. Whether you need a{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://www.effemark.com/trademark-search-services">
                            comprehensive trademark search
                        </a>{" "}
                        before you commit to a name or ongoing{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://www.effemark.com/trademark-monitoring">
                            trademark monitoring
                        </a>{" "}
                        to catch later conflicting filings, our team is ready to support your brand at every stage.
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
