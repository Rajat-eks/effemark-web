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
  title:
    "Trademark Search for Similar Business Names: How to Evaluate Competing Brands",
  description:
    "A structured approach to trademark clearance searching and likelihood-of-confusion analysis: where to search, how to find similar names, and how to evaluate competing brands.",
  keywords: [
    "Trademark Search for Similar Business Names",
    "Trademark Clearance Search",
    "Likelihood of Confusion Analysis",
    "Evaluate Competing Brands",
  ],
};

const H2 = "text-[20px] sm:text-[22px] md:text-[25px] font-bold";
const H3 = "text-[16px] sm:text-[18px] md:text-[20px] font-bold";
const P = "text-[14px] sm:text-[15px] md:text-[16px]";
const UL = "list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const OL = "list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const TH = "border border-gray-300 bg-gray-100 px-3 py-2 text-left font-semibold";
const TD = "border border-gray-300 px-3 py-2 align-top";
const TABLE = "w-full border-collapse text-[12px] sm:text-[14px] text-left";

const page: React.FC<PageProps> = () => {
  return (
    <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
      <section className="w-full md:w-[65%] space-y-5">
        <Image
          src="/images/S2_Trademark Search for Similar Business Names.jpg"
          alt="Trademark Search for Similar Business Names: How to Evaluate Competing Brands"
          width={300}
          height={300}
          className="w-full h-auto"
        />
        <div className="flex flex-col ">
          <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
            Trademark Search for Similar Business Names: How to Evaluate
            Competing Brands
          </h1>

          <span className="text-[12px] sm:text-[14px] text-blue-600">
            Published on 08/12/2026
          </span>
        </div>
        <div className="space-y-4 sm:space-y-5 text-justify">
          <h2 className={H2}>Introduction</h2>
          <p className={P}>
            Choosing a business name is a commercial decision with legal
            consequences. A name that is distinctive and available can become a
            valuable asset; a name that is too close to an existing brand can
            lead to opposition proceedings, refused applications, cease-and-desist
            letters, litigation, forced rebranding and wasted marketing spend. A
            trademark search, also called a clearance search, is the process of
            finding existing marks that might conflict with a proposed name and
            then judging how serious each conflict is.
          </p>
          <p className={P}>
            This article explains where to search, how to search for similarity
            rather than just identical names, and how to evaluate the results
            using the frameworks courts and trademark offices apply. It focuses
            on principles common to the United States, India and many other
            systems, noting key differences.
          </p>
          <p className={P}>
            <strong>Note:</strong> This article provides general educational
            information and is not legal advice. Trademark law varies by
            jurisdiction and changes over time; case citations and rules should
            be verified against current sources, and matters of consequence
            should be reviewed by a qualified attorney or registered
            practitioner.
          </p>

          <h2 className={H2}>Core Concepts</h2>
          <h3 className={H3}>What Trademark Law Protects</h3>
          <p className={P}>
            A trademark identifies the source of goods or services. Protection
            arises from use in commerce, from registration, or both, depending
            on the country. The central question in most disputes is whether
            consumers are likely to be confused about source, sponsorship or
            affiliation. Confusion is assessed by looking at the marks and at
            the goods or services they are used for, not at the marks in
            isolation.
          </p>

          <h3 className={H3}>Registered Rights Versus Common-Law Rights</h3>
          <p className={P}>
            Registered marks appear in official databases. Unregistered marks
            can also be enforceable. In the United States, common-law rights
            arise through use and are generally limited to the geographic area
            of use. In India, the Trade Marks Act, 1999 recognizes the tort of
            passing off for unregistered marks, and a prior user can in some
            circumstances defeat or challenge a later registrant. Because
            unregistered rights do not show up in a registry, a proper clearance
            search must go beyond official records.
          </p>

          <h3 className={H3}>The Spectrum of Distinctiveness</h3>
          <p className={P}>
            Marks fall along a spectrum: generic (never protectable),
            descriptive (protectable only with acquired distinctiveness),
            suggestive, arbitrary and fanciful. Stronger marks receive broader
            protection. When evaluating a competitor&apos;s brand, determine
            where it sits on this spectrum; a mark built from common descriptive
            words may coexist with similar names, while a coined word will be
            guarded more broadly.
          </p>

          <h2 className={H2}>Planning the Search</h2>
          <h3 className={H3}>Define What You Are Clearing</h3>
          <ol className={OL}>
            <li>
              The exact name and its variants: spelling alternatives, spacing,
              hyphenation, plurals, abbreviations and foreign-language
              equivalents.
            </li>
            <li>
              The logo or stylization, if any; search design elements
              separately using design codes (for example, Vienna
              Classification).
            </li>
            <li>
              The goods and services, described broadly and specifically,
              because conflicts depend on relatedness.
            </li>
            <li>
              The territories in which you plan to operate now and over the
              next five years.
            </li>
            <li>
              Budget and risk tolerance. A local café has a different risk
              profile from a national software launch.
            </li>
          </ol>

          <h3 className={H3}>Classification of Goods and Services</h3>
          <p className={P}>
            Most systems use the Nice Classification, which sorts goods into
            classes 1 to 34 and services into classes 35 to 45. Class helps to
            organize searches but does not decide the outcome. Marks in
            different classes may still conflict where goods are related, such
            as clothing and fashion retail, or software and IT consulting.
            Conversely, identical marks in the same class might coexist if the
            products are plainly different and the marks are weak. Search the
            relevant class and the neighboring and commonly related classes.
          </p>

          <h2 className={H2}>Where to Search</h2>
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Source</th>
                  <th className={TH}>What it reveals</th>
                  <th className={TH}>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={TD}>USPTO Trademark Search system</td>
                  <td className={TD}>
                    Registered and pending U.S. federal marks, owner, goods,
                    status, prosecution history
                  </td>
                  <td className={TD}>
                    Replaced the older TESS tool; supports wildcard and
                    similar-sounding searches
                  </td>
                </tr>
                <tr>
                  <td className={TD}>
                    Indian Trade Marks Registry public search (IP India)
                  </td>
                  <td className={TD}>
                    Registered and pending Indian marks, class, status,
                    proprietor
                  </td>
                  <td className={TD}>
                    Includes wordmark search by phonetic and prefix-based
                    options; check opposition and renewal status
                  </td>
                </tr>
                <tr>
                  <td className={TD}>WIPO Global Brand Database</td>
                  <td className={TD}>
                    International registrations and records from many national
                    offices
                  </td>
                  <td className={TD}>
                    Useful starting point for multi-country screening
                  </td>
                </tr>
                <tr>
                  <td className={TD}>EUIPO eSearch plus; TMview</td>
                  <td className={TD}>EU trademarks and many national registers</td>
                  <td className={TD}>
                    TMview aggregates data from numerous offices
                  </td>
                </tr>
                <tr>
                  <td className={TD}>State and provincial trademark registers</td>
                  <td className={TD}>
                    Regional registrations (U.S. states, for example)
                  </td>
                  <td className={TD}>
                    Often missed; significant for local businesses
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Company and business-name registries</td>
                  <td className={TD}>
                    Registered company names, LLPs, assumed names
                  </td>
                  <td className={TD}>
                    Company registration does not give trademark rights, but
                    flags active businesses
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Domain name records and registrars</td>
                  <td className={TD}>Active websites and parked names</td>
                  <td className={TD}>
                    Check .com, country-code and new TLD variants
                  </td>
                </tr>
                <tr>
                  <td className={TD}>App stores and marketplaces</td>
                  <td className={TD}>
                    Apps, products and sellers using similar names
                  </td>
                  <td className={TD}>Common sources of unregistered use</td>
                </tr>
                <tr>
                  <td className={TD}>Social media platforms</td>
                  <td className={TD}>Handles and brand pages</td>
                  <td className={TD}>Evidence of use and consumer exposure</td>
                </tr>
                <tr>
                  <td className={TD}>General web search and trade directories</td>
                  <td className={TD}>
                    Unregistered or niche users, reviews, news
                  </td>
                  <td className={TD}>Check images and multiple languages</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={H2}>Searching for Similarity, Not Just Identity</h2>
          <p className={P}>
            An identical-name search is only a knockout screen. Confusion can
            arise from marks that differ in letters but resemble one another in
            sound, appearance or meaning. A thorough search strategy therefore
            tests each dimension.
          </p>

          <h3 className={H3}>Visual Similarity</h3>
          <ul className={UL}>
            <li>Letter substitutions and omissions (for example, &quot;Zenith&quot; and &quot;Zenyth&quot;).</li>
            <li>
              Added or dropped prefixes and suffixes (&quot;Pro,&quot; &quot;Plus,&quot;
              &quot;Tech,&quot; &quot;Group,&quot; &quot;Labs&quot;).
            </li>
            <li>Compound words versus two-word versions (&quot;BlueSky&quot; and &quot;Blue Sky&quot;).</li>
            <li>Singular and plural forms and common abbreviations.</li>
            <li>
              Stylized or non-Latin script: marks in Devanagari, Chinese
              characters and other scripts may be similar to Latin-script marks
              through transliteration.
            </li>
          </ul>

          <h3 className={H3}>Phonetic Similarity</h3>
          <ul className={UL}>
            <li>
              Homophones and near homophones (&quot;Kwik&quot; and &quot;Quick,&quot; &quot;Nite&quot;
              and &quot;Night&quot;).
            </li>
            <li>Different spellings of the same sounds (&quot;Phoenix&quot; and &quot;Fenix&quot;).</li>
            <li>
              Pronunciation differences across languages and accents; test how
              the name sounds when spoken by Hindi, English and
              regional-language speakers, for example.
            </li>
            <li>
              Stress and rhythm: marks with the same syllable pattern may be
              remembered similarly.
            </li>
          </ul>

          <h3 className={H3}>Conceptual Similarity</h3>
          <ul className={UL}>
            <li>
              Synonyms and translations (&quot;Sun&quot; and &quot;Surya,&quot; &quot;Eagle&quot; and
              &quot;Garuda,&quot; depending on market).
            </li>
            <li>
              Marks that evoke the same image or idea, for example a lion-themed
              or tiger-themed mark in the same product category.
            </li>
            <li>
              Foreign-word equivalents under doctrines such as the doctrine of
              foreign equivalents (U.S.), which may be applied to commonly
              understood foreign terms.
            </li>
          </ul>

          <h3 className={H3}>Search Techniques</h3>
          <ol className={OL}>
            <li>
              Begin with exact and wildcard searches (for example, a stem plus
              asterisk).
            </li>
            <li>
              Apply phonetic search tools and manual variants to catch spelling
              differences.
            </li>
            <li>
              Search each component word separately, because a dominant word may
              be what the owner protects.
            </li>
            <li>Search synonyms, translations and transliterations.</li>
            <li>
              Run the same queries across all relevant classes and related
              classes.
            </li>
            <li>
              Search &quot;dead&quot; or abandoned records, to understand past conflicts
              and possible revival.
            </li>
            <li>Repeat searches for each country in the launch plan.</li>
          </ol>

          <h2 className={H2}>
            Evaluating Competing Brands: The Likelihood-of-Confusion Analysis
          </h2>
          <p className={P}>
            After collecting potentially conflicting marks, filter and rank them
            using the factors courts and offices apply. Different jurisdictions
            use different lists, but the underlying considerations overlap
            substantially.
          </p>

          <h3 className={H3}>Frameworks You Will Encounter</h3>
          <ul className={UL}>
            <li>
              <strong>United States – USPTO:</strong> the DuPont factors from
              In re E. I. du Pont de Nemours &amp; Co. (C.C.P.A. 1973),
              including similarity of the marks, relatedness of goods, trade
              channels, purchaser care, strength and fame, and the number of
              similar marks in use.
            </li>
            <li>
              <strong>United States – courts:</strong> each federal circuit has
              its own multi-factor test, such as Polaroid (Second Circuit) and
              Sleekcraft (Ninth Circuit), which add factors like evidence of
              actual confusion and the defendant&apos;s intent.
            </li>
            <li>
              <strong>India:</strong> Section 11 of the Trade Marks Act, 1999
              sets out relative grounds for refusal based on identical or
              similar marks and goods, and Section 29 addresses infringement.
              Courts look at overall similarity, phonetic and visual
              resemblance and the class of consumers; the Supreme Court&apos;s
              decision in Cadila Health Care v. Cadila Pharmaceuticals (2001) is
              frequently cited for factors in assessing deceptive similarity,
              particularly where consumers may be less discerning or products
              are medicinal.
            </li>
            <li>
              <strong>European Union:</strong> the global-appreciation approach
              assesses visual, aural and conceptual similarity together, along
              with the relatedness of goods and the distinctiveness of the
              earlier mark.
            </li>
          </ul>

          <h3 className={H3}>Factor-by-Factor Evaluation</h3>
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Factor</th>
                  <th className={TH}>Questions to ask</th>
                  <th className={TH}>Higher conflict risk when…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={TD}>Similarity of marks</td>
                  <td className={TD}>
                    Do they look, sound or mean the same? What is the dominant
                    element? What is the overall commercial impression?
                  </td>
                  <td className={TD}>
                    The dominant elements are shared, or sounds and meaning
                    coincide even if spelling differs
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Relatedness of goods/services</td>
                  <td className={TD}>
                    Would consumers expect both from one source? Do they
                    complement or compete?
                  </td>
                  <td className={TD}>
                    The goods are identical, closely related, or typically sold
                    under a single brand
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Trade channels and customers</td>
                  <td className={TD}>
                    Same retail environments, platforms, regions and customer
                    types?
                  </td>
                  <td className={TD}>
                    Both sold on the same marketplace to the same audience
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Strength of the earlier mark</td>
                  <td className={TD}>
                    Is it coined, arbitrary, famous or merely descriptive? Is it
                    widely used?
                  </td>
                  <td className={TD}>
                    The mark is distinctive, long-used or well known
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Crowded field</td>
                  <td className={TD}>
                    How many similar marks coexist for related goods?
                  </td>
                  <td className={TD}>
                    Few similar marks exist, so the earlier mark stands out
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Purchaser sophistication</td>
                  <td className={TD}>
                    Are buyers careful professionals, or impulse buyers of
                    low-cost goods?
                  </td>
                  <td className={TD}>Inexpensive, quickly purchased goods</td>
                </tr>
                <tr>
                  <td className={TD}>Actual confusion</td>
                  <td className={TD}>
                    Misdirected inquiries, mistaken reviews, social media
                    mix-ups?
                  </td>
                  <td className={TD}>Documented instances exist</td>
                </tr>
                <tr>
                  <td className={TD}>Intent</td>
                  <td className={TD}>
                    Was the name adopted to trade on goodwill?
                  </td>
                  <td className={TD}>
                    Evidence suggests imitation or bad faith
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Expansion likelihood</td>
                  <td className={TD}>
                    Is either owner likely to move into the other&apos;s field?
                  </td>
                  <td className={TD}>Natural zone of expansion overlaps</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className={H3}>Practical Tips on Dominance and Descriptive Elements</h3>
          <ul className={UL}>
            <li>
              Marks are compared as wholes, but consumers tend to remember the
              first part, and the distinctive component carries more weight than
              a descriptive one.
            </li>
            <li>
              Adding a generic or descriptive word (&quot;Solutions,&quot; &quot;Foods,&quot;
              &quot;Industries&quot;) to another&apos;s mark rarely avoids confusion.
            </li>
            <li>
              Adding a house mark does not always cure similarity and in some
              cases may aggravate it.
            </li>
            <li>
              Shared common words, such as &quot;Star,&quot; &quot;Global&quot; or &quot;Smart,&quot;
              often result in narrow protection, so check what else the owner
              has adopted.
            </li>
          </ul>

          <h2 className={H2}>Investigating the Competing Owner</h2>
          <p className={P}>
            A registry record is a starting point. To judge the real threat from
            a conflicting mark, gather more information:
          </p>
          <ul className={UL}>
            <li>
              <strong>Status:</strong> registered, pending, opposed, abandoned,
              expired, or subject to cancellation? Check renewal dates and any
              non-use vulnerability. Many systems allow cancellation of marks
              not used for a specified period (for example, five years in India
              under Section 47, and three years of non-use giving rise to a
              presumption of abandonment in the U.S.).
            </li>
            <li>
              <strong>Scope of goods and services:</strong> read the exact
              specification. A mark registered only for &quot;organic tea&quot; may not
              conflict with &quot;consulting services.&quot;
            </li>
            <li>
              <strong>Actual use:</strong> visit the website, review
              marketplaces, social channels and press; assess the size and reach
              of the business.
            </li>
            <li>
              <strong>Enforcement history:</strong> check litigation databases,
              opposition records and UDRP domain decisions for evidence that the
              owner polices its mark.
            </li>
            <li>
              <strong>Prosecution history:</strong> a filing history may reveal
              arguments or disclaimers that narrow the scope of the owner&apos;s
              claim to distinctiveness.
            </li>
            <li>
              <strong>Ownership and licensing:</strong> related companies,
              assignments and coexistence agreements.
            </li>
          </ul>

          <h2 className={H2}>Scoring and Decision-Making</h2>
          <p className={P}>
            A simple scoring matrix converts qualitative judgments into a
            repeatable decision aid. It is not a substitute for legal advice but
            helps teams compare candidate names consistently.
          </p>
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Risk level</th>
                  <th className={TH}>Typical profile</th>
                  <th className={TH}>Suggested action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={TD}>Low</td>
                  <td className={TD}>
                    Different sound, appearance and meaning; unrelated goods;
                    weak or descriptive earlier mark; crowded field
                  </td>
                  <td className={TD}>Proceed; file application; monitor</td>
                </tr>
                <tr>
                  <td className={TD}>Moderate</td>
                  <td className={TD}>
                    Some overlap in sound or meaning; related goods; earlier
                    mark moderately distinctive
                  </td>
                  <td className={TD}>
                    Seek attorney opinion; consider modifying the name,
                    narrowing goods, or adding distinctive elements
                  </td>
                </tr>
                <tr>
                  <td className={TD}>High</td>
                  <td className={TD}>
                    Similar marks for identical or closely related goods;
                    earlier mark strong or famous
                  </td>
                  <td className={TD}>
                    Choose a different name, or seek consent, a coexistence
                    agreement or acquisition of the earlier mark
                  </td>
                </tr>
                <tr>
                  <td className={TD}>Severe</td>
                  <td className={TD}>
                    Identical or near-identical marks, same market, evidence of
                    enforcement
                  </td>
                  <td className={TD}>Abandon the name; do not launch</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={H2}>Worked Example</h2>
          <p className={P}>
            Suppose a start-up in Gurugram wants to launch a meal-planning app
            under the name &quot;NutriNest.&quot; A clearance search surfaces the
            following:
          </p>
          <ul className={UL}>
            <li>
              A registered Indian mark &quot;NUTRINEST&quot; for dietary supplements
              (Class 5), owned by a pharmaceutical firm. Same string, related
              health field. <strong>High concern</strong>, since supplements and
              nutrition apps may be perceived as connected.
            </li>
            <li>
              A pending mark &quot;NUTRI NEXT&quot; for software (Class 9). Different
              final word, but similar prefix and rhythm and the same class as
              the app. <strong>Moderate concern.</strong>
            </li>
            <li>
              A U.S. registration &quot;NESTLY&quot; for meal kits (Class 29/30).
              Different structure; weaker conflict, but potentially relevant if
              the start-up expands to the U.S.
            </li>
            <li>
              Unregistered use of &quot;Nutri Nest&quot; by a small local dietitian.
              Common-law and passing-off risk; investigate length and scope of
              use.
            </li>
          </ul>
          <p className={P}>
            The overall result is an elevated risk requiring either a name
            change or a legal strategy such as seeking consent. The team should
            also review the &quot;Nutri&quot; prefix, which is widely used in this field
            and therefore a weak element, so a more distinctive second element
            would help.
          </p>

          <h2 className={H2}>Common Mistakes to Avoid</h2>
          <ul className={UL}>
            <li>Relying only on an exact-match search in a single database.</li>
            <li>Ignoring phonetic and conceptual similarity.</li>
            <li>Searching only the intended class and neglecting related classes.</li>
            <li>
              Assuming that a company-name registration or domain purchase gives
              trademark rights.
            </li>
            <li>Forgetting to search foreign-language meanings before launch.</li>
            <li>
              Not checking whether the preferred name is already taken on key
              social platforms and app stores.
            </li>
            <li>
              Treating the absence of results as proof of clearance; searches
              are snapshots and can miss unregistered users and recent filings.
            </li>
            <li>
              Overlooking pending applications that will take priority from
              their filing dates.
            </li>
          </ul>

          <h2 className={H2}>After the Search</h2>
          <ol className={OL}>
            <li>
              Document the search strategy, results and reasoning. Records can
              demonstrate good-faith adoption if a dispute later arises.
            </li>
            <li>
              If risk is acceptable, file applications promptly in key
              territories. In many jurisdictions priority depends on filing date
              or first use, so delay increases risk. The Paris Convention gives
              a six-month priority period for subsequent filings in member
              countries.
            </li>
            <li>
              Consider the Madrid System for international registrations once a
              base application or registration is in place.
            </li>
            <li>
              Set up a watch service to detect new filings and uses of similar
              marks.
            </li>
            <li>
              If conflict exists, evaluate options: rebranding, narrowing the
              specification, adding a distinguishing element, negotiating a
              coexistence or consent agreement, purchasing the earlier mark, or,
              where the earlier mark is vulnerable (for example, for non-use), a
              cancellation action.
            </li>
            <li>
              Revisit clearance before expanding into new product lines or
              countries.
            </li>
          </ol>

          <h2 className={H2}>Conclusion</h2>
          <p className={P}>
            Evaluating competing brands requires combining a broad, multi-source
            search with a disciplined analysis of how consumers would perceive
            the marks. Look beyond exact matches to sound, appearance and
            meaning; compare goods and channels; weigh the strength of the
            earlier mark and the crowding of the field; and investigate how
            actively it is used and defended. A documented, repeatable process
            reduces the risk of costly surprises and positions the business to
            build a protectable brand.
          </p>
          <p className={P}>
            For names of real commercial importance, professional searches and
            an attorney&apos;s opinion remain the prudent final step. At{" "}
            <a
              className="text-blue-600 underline hover:no-underline"
              href="https://effemark.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              EffeMark
            </a>
            , we help businesses clear names and logos before launch with
            professional{" "}
            <a
              className="text-blue-600 underline hover:no-underline"
              href="https://www.effemark.com/trademark-search-services"
              target="_blank"
              rel="noopener noreferrer"
            >
              trademark search
            </a>{" "}
            services that support confident market entry.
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