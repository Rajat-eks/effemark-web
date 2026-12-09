import Image from "next/image";
import React from "react";
import Question from "@/components/assets/img/question.svg";
import { Mail, Phone } from "lucide-react";
import { articles } from "../page";
import Link from "next/link";

export const metadata = {
  title:
    "How to Assess Trademark Risk Before Investing in Brand Identity and Packaging",
  description:
    "A practical framework for clearing a name, logo and trade dress before the money is spent on brand identity and packaging.",
  keywords: [
    "Trademark Risk Assessment",
    "Trademark Clearance Search",
    "Trade Dress and Packaging",
  ],
};

const pClass = "text-[14px] sm:text-[15px] md:text-[16px]";
const ulClass =
  "list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const olClass =
  "list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const h2Class = "text-[20px] sm:text-[22px] md:text-[25px] font-bold";
const h3Class = "text-[17px] sm:text-[18px] md:text-[20px] font-bold";
const tableWrap = "overflow-x-auto";
const tableClass =
  "w-full border-collapse text-left text-[13px] sm:text-[14px] md:text-[15px]";
const thClass = "border border-gray-300 bg-gray-100 p-2 font-bold";
const tdClass = "border border-gray-300 p-2 align-top";

const page: React.FC = () => {
  return (
    <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
      <section className="w-full md:w-[65%] space-y-5">
        <Image
          src="/images/S2_How to Assess Trademark Risk Before Investing in Brand.jpg"
          alt="Trademark Risk Assessment"
          width={300}
          height={300}
          className="w-full h-auto"
        />
        <div className="flex flex-col">
          <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
            How to Assess Trademark Risk Before Investing in Brand Identity and
            Packaging
          </h1>
          <span className="text-[12px] sm:text-[14px] text-blue-600">
            Published on 09/12/2026
          </span>
        </div>

        <div className="space-y-4 sm:space-y-5 text-justify">
          <p className={pClass}>
            <i>
              A practical framework for clearing a name, logo and trade dress
              before the money is spent.
            </i>
          </p>

          <h2 className={h2Class}>
            Why Should Trademark Risk Be Assessed First?
          </h2>
          <p className={pClass}>
            Brand identity and packaging are among the most expensive and least
            reversible investments a consumer-facing business makes. Naming
            consultants, logo design, packaging design, tooling and printing,
            photography, website build-out, domain registration, inventory and
            launch marketing all assume that the name and look can be used. If a
            trademark owner objects after launch, the business may face a
            cease-and-desist letter, an opposition or cancellation proceeding,
            an injunction, marketplace takedowns, or a forced rebrand, along
            with the cost of destroyed inventory and lost goodwill.
          </p>
          <p className={pClass}>
            The cost of checking beforehand is small compared with the cost of
            changing afterwards. A structured risk assessment turns a gut
            feeling (&quot;nobody else seems to use this name&quot;) into a
            documented decision with known residual risk.
          </p>
          <p className={pClass}>
            <b>Note:</b> This article is general information, not legal advice.
            Trademark law varies by country and a clearance opinion for a
            specific brand should come from a qualified trademark attorney.
          </p>

          <h2 className={h2Class}>The Core Legal Questions</h2>
          <p className={pClass}>
            Every trademark risk assessment boils down to three questions.
          </p>
          <ol className={olClass}>
            <li>
              <b>Is the mark protectable?</b> Is it distinctive enough that it
              can function as a brand and be registered?
            </li>
            <li>
              <b>Is it available?</b> Does anyone else have prior rights that
              would block or limit your use?
            </li>
            <li>
              <b>Can it be defended?</b> If a third party copies it, can you
              stop them, and is the scope of protection worth what you are
              spending?
            </li>
          </ol>

          <h2 className={h2Class}>Step One: Assess Inherent Strength</h2>
          <p className={pClass}>
            Courts and trademark offices classify marks on a spectrum of
            distinctiveness. The further toward the generic end, the weaker the
            mark and the harder it is to register or enforce.
          </p>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Category</th>
                  <th className={thClass}>Description</th>
                  <th className={thClass}>Risk implication</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Fanciful</b>
                  </td>
                  <td className={tdClass}>
                    Invented words (e.g., KODAK, XEROX)
                  </td>
                  <td className={tdClass}>
                    Strongest protection; clearance is usually easier because
                    few others use similar terms
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Arbitrary</b>
                  </td>
                  <td className={tdClass}>
                    Real words unrelated to the goods (e.g., APPLE for
                    computers)
                  </td>
                  <td className={tdClass}>
                    Strong protection; check use in the same field
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Suggestive</b>
                  </td>
                  <td className={tdClass}>
                    Hints at a quality without describing it (e.g., COPPERTONE
                    for suntan lotion)
                  </td>
                  <td className={tdClass}>
                    Protectable without proof of acquired distinctiveness, but
                    narrower and more likely to coexist with similar marks
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Descriptive</b>
                  </td>
                  <td className={tdClass}>
                    Describes a feature, quality, or purpose
                  </td>
                  <td className={tdClass}>
                    Not registrable on the Principal Register in the US without
                    acquired distinctiveness (secondary meaning); weak and
                    easily confused with competitors&apos; descriptions
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Generic</b>
                  </td>
                  <td className={tdClass}>The common name of the product</td>
                  <td className={tdClass}>
                    Cannot be a trademark; avoid entirely
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={pClass}>
            Many businesses choose descriptive names because they are easy to
            market, then discover they cannot stop competitors from using
            similar words. If you are spending heavily on brand identity, favor
            fanciful, arbitrary, or suggestive names.
          </p>
          <h3 className={h3Class}>Other absolute grounds to screen</h3>
          <ul className={ulClass}>
            <li>
              Names that are merely a surname or geographic descriptor in the
              relevant field (for example, US Lanham Act &sect; 2(e)).
            </li>
            <li>
              Marks that are deceptive or misleading about the origin, quality,
              or composition of goods.
            </li>
            <li>
              Marks containing flags, government insignia, or protected
              emblems, or names and likenesses of living persons without
              consent.
            </li>
            <li>
              Offensive or scandalous matter, which has narrowed in the US
              after the Supreme Court&apos;s decisions in{" "}
              <i>Matal v. Tam</i> (2017) and <i>Iancu v. Brunetti</i> (2019)
              but remains a ground in other jurisdictions.
            </li>
            <li>
              Functional features, particularly relevant to packaging shapes
              and product configurations (see the packaging section below).
            </li>
          </ul>

          <h2 className={h2Class}>Step Two: Run a Layered Clearance Search</h2>
          <p className={pClass}>
            Availability is where most expensive failures originate. A proper
            search goes well beyond typing the name into a search engine.
          </p>

          <h3 className={h3Class}>Knockout search</h3>
          <p className={pClass}>
            A quick, inexpensive first pass to eliminate obvious conflicts
            before investing in a full search. Check:
          </p>
          <ul className={ulClass}>
            <li>
              Official trademark databases in your target markets: the USPTO
              trademark search system, EUIPO&apos;s TMview, WIPO&apos;s Global
              Brand Database and, for India, the Indian Trade Marks Registry
              public search.
            </li>
            <li>
              Business and company registries, domain names (including common
              variants), app stores and major social media handles.
            </li>
            <li>
              Marketplaces and retail sites such as Amazon and Flipkart for
              unregistered sellers using the same or similar names.
            </li>
          </ul>

          <h3 className={h3Class}>Full search</h3>
          <p className={pClass}>
            If the name survives the knockout search, commission a
            comprehensive search covering federal and state or regional
            registrations, pending applications, common-law (unregistered)
            uses, trade directories and phonetic, visual and translated
            equivalents. Unregistered rights matter: in the US and India alike,
            a prior user can hold enforceable rights (common-law rights,
            passing off) without any registration.
          </p>

          <h3 className={h3Class}>What to search for</h3>
          <ul className={ulClass}>
            <li>
              <b>Identical marks</b> in the same or related goods and services.
            </li>
            <li>
              <b>Similar-sounding marks:</b> phonetic equivalents, alternate
              spellings and added or removed letters.
            </li>
            <li>
              <b>Similar-looking marks:</b> particularly important for logos,
              where shape, color and layout may be compared.
            </li>
            <li>
              <b>Similar meaning:</b> translations and synonyms, including in
              major foreign languages of your target markets.
            </li>
            <li>
              <b>Composite marks:</b> names that incorporate a well-known
              element of another brand.
            </li>
          </ul>

          <h3 className={h3Class}>Search for the packaging and logo as well</h3>
          <p className={pClass}>
            Design elements deserve their own search. Visual search tools and
            design-code searches (the Vienna Classification used by many
            offices) can reveal logos with similar imagery. Reviewing the shelf
            in physical or online retail is equally important for packaging
            colors, shapes and layouts.
          </p>

          <h2 className={h2Class}>
            Step Three: Analyze Likelihood of Confusion
          </h2>
          <p className={pClass}>
            Finding a similar mark does not necessarily mean a problem. The
            legal test is whether consumers are likely to be confused about the
            source of the goods. In the US, courts and the USPTO apply
            multi-factor tests; the USPTO uses the{" "}
            <i>In re E. I. du Pont de Nemours &amp; Co.</i> factors and federal
            circuits apply their own variants. The principal factors are:
          </p>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Factor</th>
                  <th className={thClass}>What to ask</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Similarity of the marks</b>
                  </td>
                  <td className={tdClass}>
                    Compare overall sight, sound, meaning and commercial
                    impression, not just individual letters.
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Relatedness of goods and services</b>
                  </td>
                  <td className={tdClass}>
                    Would consumers expect these goods to come from the same
                    source? Related goods can trigger conflict even if not
                    identical.
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Trade channels and customers</b>
                  </td>
                  <td className={tdClass}>
                    Do they sell in the same stores, websites, or to the same
                    buyers?
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Strength of the earlier mark</b>
                  </td>
                  <td className={tdClass}>
                    Is it famous or widely used? Crowded fields mean weaker
                    protection for each mark.
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Purchaser care</b>
                  </td>
                  <td className={tdClass}>
                    Are buyers careful (expensive, regulated items) or
                    impulsive (low-cost consumables)?
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Actual confusion</b>
                  </td>
                  <td className={tdClass}>
                    Is there evidence of real mix-ups?
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Intent</b>
                  </td>
                  <td className={tdClass}>
                    Was the other party&apos;s adoption in bad faith? What is
                    your own intent?
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={pClass}>
            Under the Indian Trade Marks Act, 1999, the relevant provisions
            (such as Section 11 on relative grounds and Section 29 on
            infringement) turn on a similar assessment of identical or
            deceptively similar marks and related goods, with an additional rule
            for well-known marks. Other jurisdictions apply comparable
            standards, although detail differs.
          </p>
          <h3 className={h3Class}>Dilution and famous marks</h3>
          <p className={pClass}>
            Strong, famous brands may be able to block use on unrelated goods
            through dilution doctrines (in the US, the Federal Trademark
            Dilution Act) or well-known mark protections (recognized under the
            Paris Convention and the TRIPS Agreement and in the laws of many
            countries). If your chosen name resembles a household brand, assume
            heightened risk even outside their product field.
          </p>

          <h2 className={h2Class}>Step Four: Score and Document the Risk</h2>
          <p className={pClass}>
            A scoring grid lets business stakeholders see the risk and decide
            consciously. The following illustrative matrix combines legal
            likelihood with commercial impact.
          </p>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Risk level</th>
                  <th className={thClass}>Typical findings</th>
                  <th className={thClass}>Recommended action</th>
                  <th className={thClass}>Commercial note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Low</b>
                  </td>
                  <td className={tdClass}>
                    No identical or similar marks in related classes; mark is
                    inherently distinctive
                  </td>
                  <td className={tdClass}>Proceed; file applications promptly</td>
                  <td className={tdClass}>Invest in full brand system</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Moderate</b>
                  </td>
                  <td className={tdClass}>
                    Similar marks in adjacent fields or weak, crowded field
                  </td>
                  <td className={tdClass}>
                    Obtain attorney opinion; consider modifications; consider
                    coexistence agreement
                  </td>
                  <td className={tdClass}>
                    Stage spending; avoid irreversible packaging runs until
                    resolved
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>High</b>
                  </td>
                  <td className={tdClass}>
                    Similar mark owned by a party in the same field, or famous
                    mark involved
                  </td>
                  <td className={tdClass}>
                    Choose a different name, or seek assignment or license
                    before investing
                  </td>
                  <td className={tdClass}>
                    Rebranding is likely cheaper than litigation
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Blocking</b>
                  </td>
                  <td className={tdClass}>
                    Identical or near-identical mark for identical goods
                  </td>
                  <td className={tdClass}>Do not proceed</td>
                  <td className={tdClass}>Choose an alternative</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={pClass}>
            Record the search reports, the analysis and the decision. If a
            dispute later arises, a documented good-faith clearance process can
            help on questions of willfulness and, in some jurisdictions, on
            remedies.
          </p>

          <h2 className={h2Class}>
            Packaging and Trade Dress: Special Considerations
          </h2>
          <p className={pClass}>
            Packaging may include trademarks (names, logos, slogans) and trade
            dress (the overall look and feel: shape, color, layout, graphics).
            Specific risks apply:
          </p>
          <ul className={ulClass}>
            <li>
              <b>Packaging vs. product design:</b> Product packaging can be
              inherently distinctive, but the US Supreme Court has held that
              product design (the shape of the product itself) requires
              secondary meaning to be protected (
              <i>Wal-Mart Stores v. Samara Brothers</i>, 2000). The line
              between packaging and product design can be contested.
            </li>
            <li>
              <b>Functionality:</b> Features that are essential to use or
              purpose, or that affect cost or quality, cannot be protected as
              trade dress (<i>TrafFix Devices v. Marketing Displays</i>, 2001).
              A bottle shape that is merely practical may not qualify.
            </li>
            <li>
              <b>Color:</b> Single colors can be protected only with proof of
              acquired distinctiveness in most contexts, and color depletion
              and shade confusion are common issues.
            </li>
            <li>
              <b>Copycat risk in both directions:</b> Many categories (such as
              pharmaceuticals, snacks and beverages) have long-established
              visual conventions. Staying too close to a market leader&apos;s
              look raises infringement risk, and staying too generic leaves you
              with little protection.
            </li>
            <li>
              <b>Regulatory content:</b> Labeling laws (for example, FSSAI
              rules in India or FDA rules in the US) can shape what must appear
              on packaging and may interact with trademark placement.
            </li>
            <li>
              <b>Design protection:</b> Design patents and registered designs
              may be a better fit for ornamental shapes than trademark law and
              can be filed early to protect new bottle, container, or product
              designs.
            </li>
          </ul>
          <p className={pClass}>
            Before final artwork is approved, compare the packaging side by side
            with the three or four closest competitors in the target channel and
            ask outside counsel to review any element that echoes a
            competitor&apos;s distinctive features.
          </p>

          <h2 className={h2Class}>Geographic Scope and Timing</h2>
          <h3 className={h3Class}>Trademark rights are territorial</h3>
          <p className={pClass}>
            Rights generally exist country by country. A name cleared in India
            is not automatically cleared in the US, the EU, or the Middle East.
            List the countries where you plan to sell, manufacture, or source in
            the next three to five years and run searches in each priority
            market. Manufacturing countries matter as well: customs seizures can
            occur at the border.
          </p>
          <h3 className={h3Class}>Filing strategy</h3>
          <ul className={ulClass}>
            <li>
              <b>File early:</b> In most jurisdictions, rights depend on the
              first to file or first to use. In the US, an intent-to-use
              application (Section 1(b)) can establish a priority date before
              launch.
            </li>
            <li>
              <b>Use international routes:</b> The Madrid System allows a
              single international application designating multiple countries
              (India and the US are both members). The Paris Convention gives a
              six-month priority window for filing abroad after the first
              filing.
            </li>
            <li>
              <b>Cover the right classes:</b> Register in each class of goods
              or services (Nice Classification) that you actually use or plan
              to use, not only the primary one.
            </li>
            <li>
              <b>Watch for bad-faith filers:</b> Squatters in some
              jurisdictions register popular foreign brands in advance.
              First-to-file systems make early filing especially important.
            </li>
          </ul>
          <h3 className={h3Class}>Monitor opposition windows</h3>
          <p className={pClass}>
            After publication, trademark applications are typically open to
            opposition for a limited period (30 days in the US, extendable; four
            months in India; three months in the EU). Third parties can raise
            conflicts in this window, so budget time for opposition risk before
            treating the brand as locked in.
          </p>

          <h2 className={h2Class}>Other Assets to Clear Alongside the Mark</h2>
          <ul className={ulClass}>
            <li>
              <b>Domain names and social handles:</b> Consistency across
              platforms matters for marketing and protects against
              impersonation.
            </li>
            <li>
              <b>Company name registration:</b> A company name registered with
              the Registrar of Companies does not create trademark rights and
              can itself be challenged.
            </li>
            <li>
              <b>Copyright in logos and imagery:</b> Make sure designers assign
              copyright in writing and that stock images, fonts and
              illustrations are licensed for commercial use and trademark use.
            </li>
            <li>
              <b>Slogans and taglines:</b> These require a separate search.
            </li>
            <li>
              <b>Trademark in other languages:</b> Transliteration and meaning
              in local languages can cause conflicts or embarrassing
              connotations.
            </li>
          </ul>

          <h2 className={h2Class}>Contracts With Agencies and Designers</h2>
          <p className={pClass}>Protect the investment contractually:</p>
          <ul className={ulClass}>
            <li>
              Require written assignment of all IP in the final logo, name and
              packaging artwork.
            </li>
            <li>
              Obtain warranties of originality and non-infringement, with
              indemnity where possible.
            </li>
            <li>
              Clarify that the agency&apos;s search, if any, is not a legal
              clearance and that responsibility for legal clearance rests with
              the client&apos;s counsel.
            </li>
            <li>
              Require the delivery of source files and a record of all fonts and
              third-party assets used.
            </li>
          </ul>

          <h2 className={h2Class}>A Step-by-Step Workflow</h2>
          <ol className={olClass}>
            <li>
              <b>Define the brand architecture:</b> master brand, sub-brands,
              product names, taglines, logo and packaging elements to be
              protected.
            </li>
            <li>
              <b>List the goods and services,</b> with Nice classes and target
              countries.
            </li>
            <li>
              <b>Screen candidate names</b> for distinctiveness and absolute
              grounds.
            </li>
            <li>
              <b>Run knockout searches</b> on the shortlist (registers,
              domains, social, marketplaces).
            </li>
            <li>
              <b>Commission full searches</b> on the top one or two names in
              priority markets.
            </li>
            <li>
              <b>Obtain an attorney&apos;s</b> likelihood-of-confusion analysis
              and risk rating.
            </li>
            <li>
              <b>Check packaging and logos</b> against competitors&apos; trade
              dress; review functionality.
            </li>
            <li>
              <b>File trademark</b> (and, where relevant, design) applications
              before public launch.
            </li>
            <li>
              <b>Secure domains and social handles.</b>
            </li>
            <li>
              <b>Stage spending:</b> finalize identity design after the legal
              green light and approve the packaging print run after filing.
            </li>
            <li>
              <b>Set up ongoing watch services</b> and a plan to enforce the
              brand.
            </li>
          </ol>

          <h2 className={h2Class}>Red Flags That Should Stop the Project</h2>
          <ul className={ulClass}>
            <li>
              An identical or very similar mark registered for identical or
              closely related goods.
            </li>
            <li>
              A known competitor or large brand with a similar name, sound, or
              look.
            </li>
            <li>A name that is generic or highly descriptive for the goods.</li>
            <li>
              Evidence that the name is already used by an unregistered seller
              with a growing reputation.
            </li>
            <li>
              Packaging that closely follows a market leader&apos;s distinctive
              scheme.
            </li>
            <li>
              A designer unwilling to assign rights or warrant originality.
            </li>
          </ul>

          <h2 className={h2Class}>Conclusion</h2>
          <p className={pClass}>
            Trademark risk is manageable when it is addressed before the money
            is committed. Choose a distinctive name, search in layers, analyze
            confusion properly instead of relying on identical-match results,
            treat packaging as a separate legal question, file before launch and
            document the decision. Where risk remains moderate, stage the
            investment so that a change of course is affordable. The most
            expensive brand is the one that has to be replaced after launch.
          </p>

          <p className={pClass}>
            Contact Us:{" "}
            <a
              href="https://www.effemark.com/contact-us"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600"
            >
              https://www.effemark.com/contact-us
            </a>
          </p>
          <p className={pClass}>
            Follow Us:{" "}
            <a
              href="https://www.linkedin.com/company/effemark"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600"
            >
              LinkedIn
            </a>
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
                <Link
                  href={`/articles/${article.slug}`}
                  key={article.slug}
                  className="p-3 sm:p-5 space-y-3 sm:space-y-5"
                >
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