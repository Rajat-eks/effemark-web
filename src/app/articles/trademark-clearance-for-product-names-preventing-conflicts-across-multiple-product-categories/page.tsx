import Image from "next/image";
import React from "react";
import Question from "@/components/assets/img/question.svg";
import { Mail, Phone } from "lucide-react";
import { articles } from "../page";
import Link from "next/link";

export const metadata = {
  title:
    "Trademark Clearance for Product Names: Preventing Conflicts Across Multiple Product Categories",
  description:
    "A structured approach to searching, assessing and managing risk before a new product name reaches the market across multiple product categories.",
  keywords: [
    "Trademark Clearance",
    "Product Name Trademark Search",
    "Likelihood of Confusion",
    "Multi-Class Trademark Filing",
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
          src="/images/S3_Trademark Clearance for Product Names.jpg"
          alt="Trademark Clearance for Product Names"
          width={300}
          height={300}
          className="w-full h-auto"
        />
        <div className="flex flex-col">
          <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
            Trademark Clearance for Product Names: Preventing Conflicts Across
            Multiple Product Categories
          </h1>
          <span className="text-[12px] sm:text-[14px] text-blue-600">
            Published on 10/12/2026
          </span>
        </div>

        <div className="space-y-4 sm:space-y-5 text-justify">
          <p className={pClass}>
            <i>
              A structured approach to searching, assessing and managing risk
              before a new name reaches the market.
            </i>
          </p>

          <h2 className={h2Class}>Why Does Clearance Matter?</h2>
          <p className={pClass}>
            A product name is one of the most valuable assets a business
            creates and one of the easiest to lose. A name that conflicts with
            an earlier mark can lead to a refused application, an opposition, a
            cease-and-desist letter, an injunction, a forced rebrand and, in
            worse cases, an award of the infringer&apos;s profits or damages.
            The cost of rebranding after launch (packaging, regulatory filings,
            domain names, marketing, retailer listings) dwarfs the cost of a
            thorough clearance search before launch.
          </p>
          <p className={pClass}>
            The challenge multiplies when a name will be used across several
            product categories, such as a brand extended from hardware to
            software, accessories, subscription services and apparel. Trademark
            rights are not confined to the class under which a mark is
            registered. A conflict can arise in any category where consumers
            might think the goods or services come from the same source. This
            article describes a practical process for clearing product names
            across multiple categories and jurisdictions.
          </p>
          <p className={pClass}>
            <b>Note:</b> This article is general information, not legal advice.
            Trademark law varies by country and a clearance opinion for a
            specific name should come from a qualified trademark attorney.
          </p>

          <h2 className={h2Class}>Legal Foundations of Conflict</h2>

          <h3 className={h3Class}>Likelihood of confusion</h3>
          <p className={pClass}>
            The central question in most jurisdictions is whether consumers are
            likely to be confused about the source or affiliation of goods or
            services. In the United States, the Trademark Office refuses
            registration under Section 2(d) of the Lanham Act (15 U.S.C.
            &sect; 1052(d)) when a mark so resembles a registered or previously
            used mark that confusion is likely. Examiners and the Trademark
            Trial and Appeal Board apply the factors from{" "}
            <i>In re E. I. du Pont de Nemours &amp; Co.</i>, 476 F.2d 1357
            (C.C.P.A. 1973), among them:
          </p>
          <ul className={ulClass}>
            <li>
              The similarity of the marks in appearance, sound, meaning and
              commercial impression.
            </li>
            <li>The relatedness of the goods or services.</li>
            <li>The similarity of trade channels and purchasers.</li>
            <li>
              The conditions of sale (impulse purchase versus careful
              purchase).
            </li>
            <li>The strength of the earlier mark.</li>
            <li>The existence of third-party use of similar marks.</li>
          </ul>
          <p className={pClass}>
            In the European Union, Article 8(1)(b) of the EU Trade Mark
            Regulation (Regulation (EU) 2017/1001) uses a comparable global
            appreciation test, assessing identity or similarity of the marks and
            of the goods or services. Many other jurisdictions, including
            India, follow similar principles.
          </p>

          <h3 className={h3Class}>
            Classes are an administrative tool, not a boundary
          </h3>
          <p className={pClass}>
            Goods and services are grouped under the Nice Classification, which
            has 45 classes (34 for goods and 11 for services). Classification is
            administrative: it determines fees and search categories, but it
            does not decide whether goods are related. The USPTO states plainly
            that goods in different classes can be related for confusion
            purposes. Examples frequently seen include clothing and restaurant
            services, or software and the hardware with which it is used. The
            EU and many other offices take the same view. Clearance should
            therefore never be confined to the classes in which the client
            intends to file.
          </p>

          <h3 className={h3Class}>Beyond confusion: dilution and bad faith</h3>
          <ul className={ulClass}>
            <li>
              <b>Dilution:</b> Famous marks may be protected against blurring or
              tarnishment even for unrelated goods (15 U.S.C. &sect; 1125(c) in
              the US; Article 8(5) EUTMR in the EU, which protects marks with a
              reputation).
            </li>
            <li>
              <b>Bad-faith filings:</b> Several jurisdictions, including China
              and the EU, allow challenges to applications filed in bad faith,
              such as those that copy a foreign brand not yet registered
              locally.
            </li>
            <li>
              <b>Unregistered rights:</b> Common-law use in the US, passing off
              in the UK, India and other common-law countries and well-known
              marks in many jurisdictions can defeat a later adopter even where
              the register is clear.
            </li>
          </ul>

          <h2 className={h2Class}>
            Mapping the Product Landscape Before Searching
          </h2>
          <p className={pClass}>
            Clearance begins with a clear brief. Ask the business for the
            following information and keep it in a clearance file.
          </p>
          <ul className={ulClass}>
            <li>
              The proposed name, its stylisation (word only, logo, colour),
              pronunciation and meaning and any variants (abbreviations,
              spelling variants, plural forms).
            </li>
            <li>
              Every product and service category in which the name will be used
              now, planned within three to five years and plausible licensing or
              merchandise extensions.
            </li>
            <li>
              The territories of launch and of manufacture and the languages of
              those markets.
            </li>
            <li>
              Whether the name will be used alone or with a house mark, a model
              number or a descriptor.
            </li>
            <li>
              Target customers, price points and sales channels (retail, online
              marketplaces, B2B, app stores, healthcare channels).
            </li>
            <li>
              Any known competitors, earlier names considered and any existing
              uses of similar names the business is aware of.
            </li>
          </ul>
          <p className={pClass}>
            This brief controls the scope of searching. A name for a consumer
            electronics product, for example, must be searched not only in Class
            9 (devices and software) but also in neighbouring classes that
            consumers associate with the same brand owners.
          </p>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Primary category of the new name</th>
                  <th className={thClass}>
                    Commonly related categories to include
                  </th>
                  <th className={thClass}>Reason</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Consumer electronics and devices (Class 9)</b>
                  </td>
                  <td className={tdClass}>
                    Software as a service (42), telecom and streaming (38),
                    retail services (35), electrical accessories,
                    education/training (41)
                  </td>
                  <td className={tdClass}>
                    Brands in tech frequently expand into services and
                    ecosystems
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Software and apps (Classes 9, 42)</b>
                  </td>
                  <td className={tdClass}>
                    Business consulting and IT (35, 42, 45), downloadable
                    content (9, 41), data storage and platforms
                  </td>
                  <td className={tdClass}>
                    Software names often overlap with service marks
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Cosmetics and personal care (Class 3)</b>
                  </td>
                  <td className={tdClass}>
                    Pharmaceuticals and dermatology (5), hair and beauty salons
                    (44), clothing (25), fragrances, health supplements (5)
                  </td>
                  <td className={tdClass}>
                    Beauty brands extend into wellness and apparel
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Food and beverages (Classes 29, 30, 32, 33)</b>
                  </td>
                  <td className={tdClass}>
                    Restaurant and catering (43), supplements (5), retail
                    grocery (35), kitchenware (21)
                  </td>
                  <td className={tdClass}>
                    Food products and restaurants are routinely found related
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Apparel and footwear (Classes 18, 25)</b>
                  </td>
                  <td className={tdClass}>
                    Retail (35), accessories, sporting goods (28), cosmetics
                    (3), eyewear (9), jewellery (14)
                  </td>
                  <td className={tdClass}>Fashion brands license widely</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Pharmaceuticals and health (Class 5)</b>
                  </td>
                  <td className={tdClass}>
                    Medical devices (10), supplements (5), healthcare services
                    (44), cosmetics (3), veterinary products (5)
                  </td>
                  <td className={tdClass}>
                    Regulatory confusion risks, including medication errors
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Vehicles and parts (Classes 7, 12)</b>
                  </td>
                  <td className={tdClass}>
                    Accessories (9, 18, 25), motor services (37), financing and
                    insurance (36), toys and models (28)
                  </td>
                  <td className={tdClass}>
                    Merchandising and ancillary services
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={pClass}>
            <b>Note:</b> The table is an illustrative starting point only.
            Whether two categories are &ldquo;related&rdquo; is a fact question
            in each case, answered by evidence about how goods are marketed,
            sold and perceived.
          </p>

          <h2 className={h2Class}>A Step-by-Step Clearance Process</h2>

          <h3 className={h3Class}>Step 1: Screening (knock-out) search</h3>
          <p className={pClass}>
            Before investing in a full search, run a quick screen for identical
            and near-identical marks. Search the registers of the main target
            markets: the USPTO trademark database, EUIPO eSearch plus and TMview
            (which aggregates many national and regional offices), the WIPO
            Global Brand Database (including Madrid registrations) and the
            relevant national offices such as the Indian Trade Marks Registry,
            the UKIPO and CNIPA. Also search the open web, domain registrations,
            major social media platforms and app stores. A direct hit in the
            same or a closely related field is generally enough to reject a name
            or at least to ask the business for alternatives.
          </p>

          <h3 className={h3Class}>Step 2: Define the search strategy</h3>
          <p className={pClass}>
            A good search covers more than exact matches. Search for:
          </p>
          <ul className={ulClass}>
            <li>
              <b>Phonetic equivalents:</b> for example, &ldquo;Kwik&rdquo; for
              &ldquo;Quick&rdquo;, &ldquo;Nu&rdquo; for &ldquo;New&rdquo;,
              silent letters and homophones.
            </li>
            <li>
              <b>Visual similarity:</b> added or dropped letters, letter
              substitutions, hyphenation, spacing, plurals and compound words.
            </li>
            <li>
              <b>Conceptual equivalents:</b> marks with the same meaning,
              including translations. The doctrine of foreign equivalents in the
              US and similar approaches elsewhere can treat a foreign word and
              its translation as equivalent, particularly for widely spoken
              languages.
            </li>
            <li>
              <b>Prefixes, suffixes and shared elements</b> that may be dominant
              (for example, a coined root with &ldquo;-ex&rdquo;,
              &ldquo;-ify&rdquo; or &ldquo;-ly&rdquo;).
            </li>
            <li>
              <b>Design elements</b> where the name will be used in a logo or
              stylised form: vowel-heavy words, figurative elements and
              distinctive colours.
            </li>
          </ul>

          <h3 className={h3Class}>Step 3: Commission the full search</h3>
          <p className={pClass}>
            A full search normally combines several sources.
          </p>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Source</th>
                  <th className={thClass}>What it reveals</th>
                  <th className={thClass}>Limitations</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Trademark registers and pending applications</b>
                  </td>
                  <td className={tdClass}>
                    Registered marks, applications, owners, goods/services,
                    status, dates
                  </td>
                  <td className={tdClass}>
                    Coverage varies; recent filings lag; pending applications
                    may not be visible immediately
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>State, provincial and regional registers</b>
                  </td>
                  <td className={tdClass}>
                    Local registrations, such as US state marks
                  </td>
                  <td className={tdClass}>Fragmented and inconsistent</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>
                      Common-law sources (business directories, company names,
                      web, marketplaces, social media, app stores, trade
                      publications)
                    </b>
                  </td>
                  <td className={tdClass}>
                    Unregistered use that can support earlier rights
                  </td>
                  <td className={tdClass}>
                    Hard to measure geographic scope and priority
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Domain names and handles</b>
                  </td>
                  <td className={tdClass}>
                    Brand squatting, competing uses, business relationships
                  </td>
                  <td className={tdClass}>
                    Registration alone is not use in commerce
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Industry-specific databases</b>
                  </td>
                  <td className={tdClass}>
                    Pharmaceutical names, INN/USAN lists, regulatory filings,
                    standards bodies
                  </td>
                  <td className={tdClass}>
                    Specialised access; regulators have their own naming rules
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Litigation and opposition records</b>
                  </td>
                  <td className={tdClass}>
                    Aggressive enforcers, earlier disputes over similar names
                  </td>
                  <td className={tdClass}>Records may be incomplete</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className={h3Class}>Step 4: Review and filter results</h3>
          <p className={pClass}>
            Search reports usually contain hundreds of results. Sort them into
            four groups: identical marks; highly similar marks in the same or
            closely related goods; similar marks in more distant goods; and
            irrelevant hits. Pay particular attention to owners with a pattern
            of extending their brands across categories and to marks that appear
            to be well known.
          </p>

          <h3 className={h3Class}>
            Step 5: Analyse each conflict across categories
          </h3>
          <p className={pClass}>
            For each potentially conflicting mark, assess the following:
          </p>
          <ol className={olClass}>
            <li>
              <b>Mark comparison:</b> look, sound, meaning and overall
              impression. A single dominant element may carry the comparison.
            </li>
            <li>
              <b>Goods and services comparison:</b> whether they are
              complementary (used together), competitive, sold through the same
              channels, or commonly offered by one company under one brand.
            </li>
            <li>
              <b>Strength of the earlier mark:</b> coined or arbitrary marks
              receive broad protection; descriptive or crowded-field marks
              receive narrow protection. Look for third-party marks that share
              the same element and coexist peacefully.
            </li>
            <li>
              <b>Consumer care:</b> expensive, regulated or professional
              purchases reduce the risk; low-cost impulse items increase it.
            </li>
            <li>
              <b>Evidence of actual confusion,</b> if any and the owner&apos;s
              enforcement history.
            </li>
            <li>
              <b>Geography and timing:</b> whether the earlier mark is in use or
              merely registered and whether it can be challenged for non-use
              (for example, after five years in the EU, or three years in the
              US as presumptive abandonment).
            </li>
          </ol>

          <h3 className={h3Class}>
            Step 6: Assess linguistic and cultural risk
          </h3>
          <p className={pClass}>
            A name that is safe in English can be offensive, descriptive or
            already registered in another language. Have native speakers or
            linguists check pronunciation, meanings, slang and homophones for
            each target market. In some markets, transliteration into local
            scripts (for example, Chinese characters) is critical, because
            consumers often adopt an informal local name that a squatter may
            register first. Plan to clear and register local-language versions
            as well.
          </p>

          <h3 className={h3Class}>Step 7: Check inherent registrability</h3>
          <p className={pClass}>
            Clearance covers more than conflict with others. A name that is
            descriptive, generic, deceptive or merely laudatory of the goods may
            be refused under absolute grounds (for example, 15 U.S.C.
            &sect; 1052(e) in the US or Article 7(1) EUTMR). A name that is
            descriptive of one product in the line, even if arbitrary for
            others, may only be registrable for part of the range. Weak names
            are also hard to enforce against copycats.
          </p>

          <h3 className={h3Class}>
            Step 8: Assign a risk rating and make a recommendation
          </h3>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Risk level</th>
                  <th className={thClass}>Typical indicators</th>
                  <th className={thClass}>Typical recommendation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    <b>Low</b>
                  </td>
                  <td className={tdClass}>
                    No identical or similar marks in related fields; only
                    distant, crowded-field hits
                  </td>
                  <td className={tdClass}>
                    Proceed; file applications; set up monitoring
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Medium</b>
                  </td>
                  <td className={tdClass}>
                    Similar marks in related but not identical goods; owner has
                    narrow rights or likely non-use
                  </td>
                  <td className={tdClass}>
                    Proceed with precautions: narrower identification of goods,
                    coexistence discussions, consent, or minor modifications
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>High</b>
                  </td>
                  <td className={tdClass}>
                    Similar mark on identical or closely related goods; strong
                    or famous owner
                  </td>
                  <td className={tdClass}>
                    Avoid, modify the name substantially, or seek
                    assignment/licence
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    <b>Blocked in specific regions or categories</b>
                  </td>
                  <td className={tdClass}>
                    Conflict is limited to certain countries or classes
                  </td>
                  <td className={tdClass}>
                    Consider regional name variants, staged launch, or
                    carve-outs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={h2Class}>Special Issues in Multi-Category Naming</h2>

          <h3 className={h3Class}>
            Brand architecture: house mark, family mark and model names
          </h3>
          <p className={pClass}>
            Decide early how the name will be used. A house mark (for example, a
            corporate brand) applied to many products needs broad clearance, but
            each product name beneath it also needs clearance. Model numbers and
            alphanumeric names are often considered weaker and may be treated as
            descriptive, yet conflicts do arise, particularly in vehicles,
            electronics and pharmaceuticals. A family of marks that share a
            common element (like a recurring prefix) can strengthen protection,
            but only if the common element is clearly distinctive and used
            consistently.
          </p>

          <h3 className={h3Class}>Regulated products</h3>
          <p className={pClass}>
            In pharmaceuticals, medical devices and some foods, regulators
            review names to reduce the risk of medication errors or misleading
            claims. A trademark that is clear in the trademark register may
            still be rejected by a drug regulator for sound-alike or look-alike
            risk, or because it implies efficacy. Clearance for these products
            should include regulatory name review and consultation of
            non-proprietary name lists.
          </p>

          <h3 className={h3Class}>Software, apps and digital goods</h3>
          <p className={pClass}>
            Software names can conflict with marks for services, hardware,
            entertainment and online platforms. App store listings, open-source
            project names, GitHub repositories and package registries often
            establish early use. Check these sources even if no registrations
            appear.
          </p>

          <h3 className={h3Class}>
            Online marketplaces and keyword advertising
          </h3>
          <p className={pClass}>
            Even a cleared name may attract disputes on e-commerce platforms,
            where brand registries remove listings upon complaint. Registering
            the mark and enrolling it in marketplace brand-protection programmes
            early reduces the risk of hijacking.
          </p>

          <h3 className={h3Class}>Coexistence, consent and co-branding</h3>
          <p className={pClass}>
            When a conflict exists but is manageable, a coexistence agreement
            can divide fields of use, territories or presentation (for example,
            different logos and colours). Authorities give varying weight to
            such agreements: some offices accept consent as strong evidence,
            while others treat it sceptically unless it is detailed and
            explains why confusion is unlikely.
          </p>

          <h2 className={h2Class}>Filing Strategy After Clearance</h2>
          <ul className={ulClass}>
            <li>
              <b>Identify goods and services precisely and broadly enough.</b>{" "}
              Draft the identification to cover the planned range of products,
              while remaining truthful. In the US, an application based on a
              bona fide intent to use (Section 1(b)) allows filing before
              launch; an application must reflect a real intention to use the
              mark on each listed item.
            </li>
            <li>
              <b>File in all relevant classes.</b> Multi-class applications are
              available in the US and most other offices, but separate
              applications can isolate risk: an objection in one class will not
              delay the others.
            </li>
            <li>
              <b>Use the Madrid System (through WIPO)</b> for efficient
              international filing based on a home application or registration,
              remembering the five-year dependency on the basic mark
              (&ldquo;central attack&rdquo;). Consider direct national filings
              in key markets such as China or India where local strategy
              matters.
            </li>
            <li>
              <b>Use priority rights.</b> A first filing in a Paris Convention
              country gives six months to file elsewhere with the same priority
              date.
            </li>
            <li>
              <b>Secure defensive registrations.</b> Consider registering likely
              variants, translations and domain names.
            </li>
            <li>
              <b>Keep evidence of use.</b> Dated specimens, sales records and
              advertising for each category support maintenance, enforcement
              and defence against non-use claims.
            </li>
          </ul>

          <h2 className={h2Class}>Monitoring and Maintenance</h2>
          <p className={pClass}>
            Clearance is a snapshot. Between the search date and registration,
            new applications may be filed and after launch competitors may adopt
            similar names. Set up a watching service for new filings in the
            target classes and territories, monitor opposition periods (30 days
            in the US after publication; three months in the EU) and calendar
            renewal deadlines. Respond promptly to infringements: delay can
            allow weakening of the mark through acquiescence or third-party
            dilution of its distinctiveness.
          </p>

          <h2 className={h2Class}>Common Mistakes</h2>
          <ul className={ulClass}>
            <li>
              Searching only the exact name and ignoring phonetic and visual
              variants.
            </li>
            <li>
              Limiting the search to the classes the business plans to file in.
            </li>
            <li>
              Relying on a quick online search or domain availability as proof
              of clearance.
            </li>
            <li>Ignoring unregistered rights and local common-law users.</li>
            <li>
              Skipping translation and cultural checks for export markets.
            </li>
            <li>
              Treating a search report as a legal opinion: the report lists
              data, but the conflict analysis requires judgement.
            </li>
            <li>
              Launching before filing, which risks losing priority to a squatter
              in first-to-file jurisdictions.
            </li>
            <li>
              Failing to update clearance when the product line expands into new
              categories.
            </li>
          </ul>

          <h2 className={h2Class}>Clearance Checklist</h2>
          <div className={tableWrap}>
            <table className={tableClass}>
              <thead>
                <tr>
                  <th className={thClass}>Task</th>
                  <th className={thClass}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>
                    Gather business brief: name variants, categories (current
                    and planned), territories, languages
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Run knock-out search across USPTO, EUIPO/TMview, WIPO and
                    key national registers
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Search web, domains, social media, app stores and
                    marketplaces
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Order full search covering phonetic, visual and conceptual
                    variants and related classes
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Analyse conflicts class by class and country by country
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Check linguistic, cultural and regulatory issues
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Assess distinctiveness and descriptiveness for each product
                    in the range
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Deliver written risk rating with recommended action
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    File applications (priority/ITU/Madrid as appropriate)
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Establish monitoring and evidence-of-use records
                  </td>
                  <td className={tdClass}>&#9744;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={h2Class}>Conclusion</h2>
          <p className={pClass}>
            Effective clearance of a product name across several categories
            requires looking at the name the way consumers and opposing owners
            will. That means searching beyond identical marks and beyond the
            intended classes, weighing conflicts in terms of consumer perception
            rather than administrative classification and recording a reasoned
            risk assessment that the business can act on. Combined with a
            deliberate filing strategy and ongoing monitoring, this approach
            reduces the likelihood of expensive disputes and gives a new product
            name the best chance of becoming an enforceable, long-lived asset.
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