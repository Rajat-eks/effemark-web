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
    title: "Trademark Rights After Business Expansion: When Does a Local Brand Need International Protection?",
    description:
        "Trademark law is territorial. Learn what triggers the need for international protection, which tools exist (Paris priority, Madrid, regional and national filings) and how to sequence filings as your brand grows.",
    keywords: [
        "International Trademark Protection",
        "Trademark Territoriality",
        "First-to-File Trademark",
        "Madrid Protocol Filing",
        "Paris Convention Priority",
        "Trademark Squatting",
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
                    src="/images/S1_Trademark Rights After Business Expansion.jpg"
                    alt="Trademark Rights After Business Expansion: When Does a Local Brand Need International Protection?"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                />
                <div className="flex flex-col ">
                    <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
                        Trademark Rights After Business Expansion: When Does a Local Brand Need International Protection?
                    </h1>

                    <span className="text-[12px] sm:text-[14px] text-blue-600">
                        Published on 12/18/2026
                    </span>
                </div>
                <div className="space-y-4 sm:space-y-5 text-justify">
                    <p className={`text-justify ${p}`}>
                        A brand often grows faster than its legal protection. This guide from{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://effemark.com" target="_blank" rel="noopener noreferrer">
                            EffeMark
                        </a>{" "}
                        explains territoriality, first-to-file risk and the tools available for protecting a growing brand, so that expansion does not become the moment the brand is lost.
                    </p>

                    <h2 className={h2}>Introduction</h2>
                    <p className={p}>
                        A brand that begins in one town, state or country often grows faster than its legal protection. A bakery becomes a regional chain, a handmade product finds buyers on a marketplace in another continent, or a software service picks up users abroad within months of launch. At each step the owner assumes the brand is protected &quot;because we have been using it&quot;. That assumption is correct in some places, only partly correct in others and plainly wrong in many.
                    </p>
                    <p className={p}>
                        Trademark law is territorial. Rights are created and enforced country by country (or, in the case of the European Union, region by region), and the rules about how rights arise differ sharply. This article explains when a local brand needs international protection, what triggers the need, which tools exist and how to sequence filings so that expansion does not become the moment the brand is lost.
                    </p>

                    <h2 className={h2}>The Principle of Territoriality</h2>
                    <p className={p}>
                        A trademark right exists only within the territory of the legal system that grants it. A registration in India does not stop a third party from registering the same name in Brazil. Even common-law or unregistered rights are local: they extend to the places where the mark is used and known, not to the world.
                    </p>
                    <p className={p}>
                        The Paris Convention for the Protection of Industrial Property (1883) confirms the independence of national marks (Article 6(3)) and gives a limited set of international bridges, including the right of priority and protection of well-known marks. The TRIPS Agreement adds minimum standards, including protection of well-known marks (Article 16). These instruments do not create a single global right.
                    </p>
                    <p className={p}>
                        The principle was reinforced in the United States by the Supreme Court in <i>Abitron Austria GmbH v. Hetronic International, Inc.</i> (2023), which held that the Lanham Act&apos;s infringement provisions reach only use in commerce that occurs in the United States. A US owner generally cannot rely on US law to stop conduct that happens abroad. Brand owners need protection in each market where they trade or where infringement could cause harm.
                    </p>

                    <h2 className={h2}>First-to-Use vs First-to-File</h2>
                    <p className={p}>
                        Countries broadly follow two models, and many are a mixture:
                    </p>
                    <div className="overflow-x-auto">
                        <table className={table}>
                            <thead>
                                <tr className={thead}>
                                    <th className={th}>System</th>
                                    <th className={th}>How Rights Arise</th>
                                    <th className={th}>Examples and Consequences</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className={tdb}>Use-based (common law)</td>
                                    <td className={td}>Rights come from actual use in the marketplace; registration confirms and strengthens them.</td>
                                    <td className={td}>United States, United Kingdom (passing off), Canada, Australia, India (passing off). The earlier user may defeat a later registrant, but only in the area of reputation.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Registration-based (first-to-file)</td>
                                    <td className={td}>Rights primarily come from the registration date. Prior unregistered use may give little or no protection.</td>
                                    <td className={td}>China, much of the EU (EUTM and most national systems), Japan, many Latin American and Middle Eastern countries. A third party who files first can own the mark, even if you used it first elsewhere.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Hybrid</td>
                                    <td className={td}>Registration gives strong presumptions, but prior use can defeat or cancel it in certain conditions.</td>
                                    <td className={td}>Many jurisdictions recognize prior-user rights, well-known marks or bad-faith filing as exceptions.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className={p}>
                        In a first-to-file country, a local brand that expands without filing invites two risks: a competitor (or a former distributor) registers the mark first, and the original owner is then forced to negotiate, litigate or rebrand in that market. This pattern, known as trademark squatting or trade mark hijacking, is well documented in several large markets.
                    </p>

                    <h2 className={h2}>What Rights Does a Purely Local Brand Have?</h2>

                    <h3 className={h3}>Unregistered (Common-Law) Rights</h3>
                    <p className={p}>
                        In use-based systems, the owner of a local brand holds rights within the zone of actual use and reputation. In the United States, the classic rule (the Tea Rose-Rectanus doctrine) is that a good-faith remote junior user may acquire rights in its own area, and the senior user cannot expand into that area later. The owner of an unregistered mark therefore has a patchwork rather than a national right.
                    </p>
                    <p className={p}>
                        In India, the remedy of passing off protects goodwill under common law and is recognized in the Trade Marks Act, 1999 (including the saving of passing-off rights in Section 27 and the protection of prior users in Section 34), but proving reputation is evidence-intensive and local.
                    </p>

                    <h3 className={h3}>Registered Rights</h3>
                    <p className={p}>
                        A national registration normally gives nationwide rights in that country within the registered goods and services. In the United States, federal registration provides nationwide constructive use priority as of the filing date (Lanham Act section 7(c)), subject to prior users&apos; rights. Where the senior and junior users each have a defined territory, a concurrent use registration under section 2(d) may be issued.
                    </p>

                    <h3 className={h3}>Limits of Local Rights</h3>
                    <ul className={ul}>
                        <li>They do not stop a third party from registering the same mark abroad.</li>
                        <li>They are difficult to enforce against online sellers, because internet commerce blurs territorial lines, yet courts still look for targeting of the local market.</li>
                        <li>They may not be recognized by customs authorities, marketplaces or domain registries, which commonly require a registration.</li>
                        <li>They offer weaker remedies; statutory damages, presumptions of validity and customs recordal usually depend on registration.</li>
                    </ul>

                    <h2 className={h2}>Triggers: When a Local Brand Needs International Protection</h2>
                    <p className={p}>
                        There is no fixed size at which international protection becomes necessary. The decision is based on risk and plan. The following triggers, ideally considered before they occur, indicate that it is time to file abroad.
                    </p>
                    <ol className={ol}>
                        <li><b>Planned export or sales to buyers in another country.</b> Selling through a distributor, an importer, a retailer or a marketplace into a new country should be preceded by a clearance search and filing there.</li>
                        <li><b>Manufacturing abroad.</b> Even if goods are sold only at home, a contract manufacturer in a first-to-file country such as China could register your mark, then block exports or demand payment. Filing in the manufacturing country is a widely used protective step.</li>
                        <li><b>Online presence that attracts foreign customers.</b> Shipping to foreign addresses, accepting foreign currency, translating the site or advertising to foreign audiences suggests targeting and creates both infringement exposure and a reason to secure rights.</li>
                        <li><b>Licensing, franchising or joint ventures.</b> Licensing a mark one does not own in the territory is difficult, and investors and counterparties will ask for registrations in the relevant markets.</li>
                        <li><b>Investment or exit planning.</b> Due diligence will look at the geographic coverage of IP assets. Gaps lower valuation.</li>
                        <li><b>Evidence of copying or squatting.</b> Marks similar to yours appearing in foreign registries, domain names or marketplace listings are an immediate signal.</li>
                        <li><b>Moving into a new product category.</b> Expansion into goods or services not covered by existing registrations needs new filings, not only new territories.</li>
                        <li><b>Global digital products.</b> Apps, SaaS and streaming services are available worldwide from day one; the risk of foreign squatting arises at launch.</li>
                    </ol>

                    <h2 className={h2}>The International Toolkit</h2>

                    <h3 className={h3}>Right of Priority (Paris Convention, Article 4)</h3>
                    <p className={p}>
                        After filing the first application in a Paris Convention country, the owner has six months to file in other member countries and claim the first filing date as the priority date. Third-party filings or use made in the interim cannot defeat the later applications. Priority is a deadline-driven tool, so it is valuable to plan the international strategy before or immediately after the first filing.
                    </p>

                    <h3 className={h3}>The Madrid System</h3>
                    <p className={p}>
                        The Madrid Protocol, administered by WIPO, allows an applicant with a basic application or registration in a member office to obtain an international registration designating many countries through one application, in one language and with one fee structure. The designated offices examine the application under local law and may issue provisional refusals. Several points deserve attention:
                    </p>
                    <ul className={ul}>
                        <li><b>Dependency (central attack).</b> For five years from the international registration date, the international registration depends on the basic mark. If the basic mark is cancelled or refused, the international registration can fall for all designations, subject to the possibility of converting into national applications. A narrow or vulnerable home registration is therefore a weak foundation.</li>
                        <li><b>Basic mark scope.</b> The goods and services in the international registration cannot exceed those in the basic application or registration.</li>
                        <li><b>Designations.</b> Not all countries are members, and the coverage must be checked against target markets. India joined the Madrid Protocol in 2013, and many large markets are members, but it is necessary to verify the current membership list on WIPO&apos;s site.</li>
                        <li><b>Cost and flexibility.</b> Madrid is often cost-efficient for filing in many countries, but direct national filings may be preferable where only one or two countries matter, where local counsel is wanted, or where the owner wants independence from the home mark.</li>
                    </ul>

                    <h3 className={h3}>Regional Systems</h3>
                    <p className={p}>
                        The European Union Intellectual Property Office (EUIPO) grants an EU trade mark covering all member states through one filing. The effect is unitary: an obstacle in one member state (such as a prior right or a descriptive meaning in one language) can block the whole EU mark, which can be converted to national filings. Other regional offices include OAPI and ARIPO in Africa and the Benelux Office for Intellectual Property. Following Brexit, EU trade marks no longer cover the United Kingdom, so a separate UK filing is needed.
                    </p>

                    <h3 className={h3}>Direct National Filings</h3>
                    <p className={p}>
                        Direct filings give the owner control over the local specification and strategy and are the usual route for the markets of highest commercial or risk importance, such as China, where a Chinese-language mark strategy (transliteration and translation) is often critical, as consumers and squatters often use Chinese-character versions of foreign brands.
                    </p>

                    <h3 className={h3}>Well-Known Marks</h3>
                    <p className={p}>
                        Article 6bis of the Paris Convention and Article 16 of TRIPS require protection for well-known marks against conflicting marks even where the mark is not registered in the country, but the standard is demanding. Courts require evidence that the mark is well known among relevant consumers in that country, and many have declined to protect marks known only through international reputation without local recognition. Well-known status is a safety net, not a plan for a growing brand.
                    </p>

                    <h2 className={h2}>Selecting Priority Markets: A Risk-Based Approach</h2>
                    <div className="overflow-x-auto">
                        <table className={table}>
                            <thead>
                                <tr className={thead}>
                                    <th className={th}>Factor</th>
                                    <th className={th}>Questions to Ask</th>
                                    <th className={th}>Implication</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className={tdb}>Current or near-term sales</td>
                                    <td className={td}>Where are customers, distributors or marketplaces now? Where within 12-24 months?</td>
                                    <td className={td}>File first in those markets; they are where infringement and conflicts are most costly.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Manufacturing and sourcing</td>
                                    <td className={td}>Where are goods made, packaged or finished?</td>
                                    <td className={td}>Consider filing in the manufacturing country, particularly if first-to-file.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Counterfeit and squatting risk</td>
                                    <td className={td}>Are there known infringement hot-spots or high-risk registries?</td>
                                    <td className={td}>Prioritize filings and customs recordals in those countries.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Competitor presence</td>
                                    <td className={td}>Do competitors operate there under similar marks?</td>
                                    <td className={td}>A clearance search is essential before filing or entering.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Cost vs value</td>
                                    <td className={td}>What is the per-country cost, and what share of the revenue or valuation does the market represent?</td>
                                    <td className={td}>Use tiers: immediate, planned, watch-list.</td>
                                </tr>
                                <tr>
                                    <td className={tdb}>Language and script</td>
                                    <td className={td}>Does the mark have a meaning, a poor connotation or a need for local-language versions?</td>
                                    <td className={td}>File local-language versions and test them before launch.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className={h2}>Practical Steps for the Expanding Owner</h2>
                    <ol className={ol}>
                        <li><b>Secure the home base first.</b> Register in the home country and make sure the specification of goods and services is broad enough for planned products, but not so broad as to invite non-use challenges.</li>
                        <li><b>Conduct clearance searches</b> in target countries before significant investment. A search covers registers, pending applications, common-law uses, domain names and social media handles.</li>
                        <li><b>File early,</b> ideally within the six-month priority window. If the window has been missed, file as soon as possible; the date of filing still matters in first-to-file systems.</li>
                        <li><b>Choose the route:</b> Madrid, regional, or national filing, or a combination.</li>
                        <li><b>Control distributor and manufacturer relationships.</b> Include clauses that all registrations of the mark and similar marks belong to the owner, that the counterparty will not register the mark or a confusingly similar one, and that any such registrations will be assigned on request.</li>
                        <li><b>Register domain names and social handles</b> in key country-code domains and platforms.</li>
                        <li><b>Record the marks with customs authorities</b> where available and use platform brand-registry programs.</li>
                        <li><b>Use the marks consistently and keep evidence of use</b> (invoices, advertising, packaging) for each territory, because many jurisdictions can revoke a registration that has not been put to genuine use for a continuous period (five years in the EU, UK, US-style abandonment presumption of three years, and similar periods elsewhere).</li>
                        <li><b>Monitor registries and marketplaces</b> by watch services, and act quickly against conflicting filings: opposition periods are short (commonly 30 days to 3 months).</li>
                        <li><b>Maintain a docket</b> of renewals, declarations of use, priority deadlines and Madrid dependency dates.</li>
                    </ol>

                    <h2 className={h2}>Common Pitfalls</h2>
                    <ul className={ul}>
                        <li><b>Assuming domain name or company-name registration equals trademark protection.</b> These are separate systems with different purposes.</li>
                        <li><b>Waiting until a conflict appears.</b> Once a squatter files, costs increase, and in some jurisdictions the squatter may be able to enforce against the true owner.</li>
                        <li><b>Using a distributor&apos;s local filing as a stopgap.</b> If the distributor owns the registration, the brand owner depends on the distributor&apos;s cooperation.</li>
                        <li><b>Relying entirely on Madrid without considering dependency.</b> A challenge to a narrow or weak home registration can lead to loss of the international registration.</li>
                        <li><b>Overlooking translation and transliteration.</b> In markets with non-Latin scripts, local consumers may call the brand by a name the owner has never registered.</li>
                        <li><b>Filing a too-broad specification</b> and failing to use the mark on all goods, which exposes the registration to partial revocation and may be raised as bad faith in some systems.</li>
                        <li><b>Letting the priority period lapse.</b> The six months cannot be extended.</li>
                    </ul>

                    <h2 className={h2}>Case-Style Illustration</h2>
                    <p className={p}>
                        A skincare company in Delhi sells under the mark AARAV through its own website and local stores, and holds an Indian registration. A cross-border marketplace lists the products, and orders begin to arrive from the UAE, the UK and Germany. A Chinese manufacturer is approached for a cheaper line. At this point the owner has Indian rights only, and the common-law reputation abroad is thin. A sound plan would be:
                    </p>
                    <ol className={ol}>
                        <li>File in the UK and EU, and in the UAE, claiming priority if within six months of the Indian filing, or by Madrid designating those territories using the Indian registration as a basis (checking the dependency risk).</li>
                        <li>File directly in China in Latin script and in a considered Chinese transliteration before approaching the manufacturer.</li>
                        <li>Add contract clauses on IP ownership.</li>
                        <li>Record the marks with the marketplace&apos;s brand registry.</li>
                        <li>Set up watches in these registries.</li>
                    </ol>
                    <p className={p}>
                        This sequence is a risk-based illustration, not legal advice for any specific situation.
                    </p>

                    <h2 className={h2}>Final Thoughts</h2>
                    <p className={p}>
                        A local brand needs international protection when the brand begins to touch a foreign market in any meaningful way, including through supply chains, online sales and investment plans, and certainly before a third party can claim the name first. Because rights are territorial and many large markets follow first-to-file, the most economical time to file is before expansion, using the priority period, Madrid or regional systems and targeted national filings. A staged, risk-based programme, combined with contractual controls and diligent monitoring, converts a local reputation into assets that can be enforced where the business actually operates.
                    </p>
                    <p className={p}>
                        At EffeMark, we help organizations combine careful searching, disciplined monitoring, and well-documented enforcement. Whether you need a{" "}
                        <a className="text-blue-600 underline hover:no-underline" href="https://www.effemark.com/trademark-search-services">
                            comprehensive trademark search
                        </a>{" "}
                        before entering a new market or ongoing{" "}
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