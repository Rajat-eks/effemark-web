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
    "How Parallel Imports Affect Trademark Rights and International Brand Distribution",
  description:
    "Parallel imports and grey-market goods raise complex questions of trademark exhaustion, material differences and distribution strategy. Learn how major jurisdictions treat them and how brand owners can respond.",
  keywords: [
    "Parallel Imports",
    "Grey Market Goods",
    "Trademark Exhaustion",
    "Material Differences",
    "International Brand Distribution",
  ],
};

const page: React.FC<PageProps> = (props) => {
  return (
    <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
      <section className="w-full md:w-[65%] space-y-5">
        <Image
          src="/images/S2_How Parallel Imports Affect Trademark Rights.jpg"
          alt="How Parallel Imports Affect Trademark Rights and International Brand Distribution"
          width={300}
          height={300}
          className="w-full h-auto"
        />
        <div className="flex flex-col ">
          <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
            How Parallel Imports Affect Trademark Rights and International Brand
            Distribution
          </h1>
          <span className="text-[12px] sm:text-[14px] text-blue-600">
            Published on 21/12/2026
          </span>
        </div>

        <div className="space-y-4 sm:space-y-5 text-justify">
          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Exhaustion, Material Differences and the Strategic Management of
            Grey-Market Goods
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            A parallel import is a genuine branded product that is manufactured
            and sold abroad with the trademark owner&apos;s consent and then
            imported into another country without the authorisation of the brand
            owner or its local distributor in that country. The goods are not
            counterfeit; they bear the real mark and were lawfully made. They are
            often called grey-market goods, a term that captures their ambiguous
            status between the authorised (white) and counterfeit (black)
            markets.
          </p>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            Parallel imports exist because brand owners price products
            differently in different markets, because currencies and costs move
            and because distribution rights are usually carved up by territory.
            Whenever the price gap between two countries is greater than the cost
            of shipping and compliance, an arbitrageur has an incentive to buy
            cheaply in one place and resell in another. The legal question is
            whether the trademark owner can use its trademark rights to stop that
            resale.
          </p>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The answer depends on the doctrine of exhaustion and on how each
            country applies it. This article explains the doctrine, compares the
            main regimes, examines the exceptions that give brand owners leverage
            and discusses the commercial consequences for international
            distribution.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Key Takeaways
          </h2>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              Trademark rights are territorial, but exhaustion decides whether a
              first lawful sale abroad ends the owner&apos;s control over resale
              at home.
            </li>
            <li>
              Regimes range from national (no exhaustion by foreign sale) to
              regional (EU/EEA) to international (a sale anywhere exhausts
              rights), with many jurisdictions applying a mixture.
            </li>
            <li>
              Even where parallel imports are generally lawful, brand owners can
              often block goods that are materially different, altered,
              repackaged in a harmful way or of impaired condition.
            </li>
            <li>
              Distribution contracts, competition law and customs enforcement
              shape what a brand owner can realistically do.
            </li>
          </ul>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Legal Foundations: Territoriality and Exhaustion
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            A trademark registration gives its owner exclusive rights only in the
            territory where it is registered. In theory, then, the owner of a
            French mark and the owner of the identical US mark could be treated
            as separate rights holders even if they are the same company.
            Exhaustion limits those rights: once the owner (or someone with its
            consent) has put a particular item on the market, the owner generally
            cannot use the mark to control its further commercial resale.
            Exhaustion serves the function of a trademark, which is to guarantee
            origin, and prevents the mark from being used as a tool of market
            partitioning.
          </p>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The TRIPS Agreement (Article 6) deliberately leaves each member free
            to choose its own exhaustion regime. That is why there is no single
            global answer.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            The Three Models of Exhaustion
          </h2>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              <strong>National exhaustion:</strong> Only a first sale within the
              country exhausts the right there. A foreign first sale does not, so
              the owner can block parallel imports.
            </li>
            <li>
              <strong>Regional exhaustion:</strong> A first sale anywhere within
              a defined region (for example the European Economic Area) exhausts
              rights throughout that region but not for goods first sold outside
              it.
            </li>
            <li>
              <strong>International exhaustion:</strong> A first sale anywhere in
              the world with the owner&apos;s consent exhausts the right
              everywhere.
            </li>
          </ul>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Comparison of Major Regimes
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px] sm:text-[14px] md:text-[15px]">
              <thead>
                <tr className="bg-[#202F5A] text-white">
                  <th className="border border-gray-300 p-2 sm:p-3">
                    Jurisdiction
                  </th>
                  <th className="border border-gray-300 p-2 sm:p-3">
                    General approach
                  </th>
                  <th className="border border-gray-300 p-2 sm:p-3">
                    Notable features and authorities
                  </th>
                </tr>
              </thead>
              <tbody className="align-top">
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3 font-bold">
                    United States
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Largely international exhaustion for genuine goods, subject
                    to a &ldquo;material differences&rdquo; exception
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Lanham Act infringement analysis asks whether goods are
                    genuine; courts have found infringement where goods are
                    materially different (for example Original Appalachian
                    Artworks v. Granada Electronics, 2d Cir. 1987). K Mart v.
                    Cartier (1988) addressed Customs regulations on gray-market
                    goods and the &ldquo;common control&rdquo; exception. The
                    Lever rule (19 CFR 133.23) lets a brand owner seek Customs
                    protection against physically and materially different
                    gray-market goods.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3 font-bold">
                    European Union / EEA
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Regional exhaustion
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Article 15 of the EU Trade Mark Regulation (2017/1001) and
                    the Trade Mark Directive. Silhouette v. Hartlauer (C-355/96)
                    ruled out international exhaustion. Consent must relate to
                    each individual item (Sebago, C-173/98) and consent can be
                    implied only where it is unequivocally demonstrated
                    (Davidoff and Levi Strauss, C-414/99 to C-416/99). The owner
                    may oppose further dealings for legitimate reasons such as
                    damage to the goods or repackaging that does not meet the
                    BMS v. Paranova conditions (C-427/93).
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3 font-bold">
                    United Kingdom
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    UK and EEA exhaustion for goods first placed on those
                    markets, with transitional rules after Brexit
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Goods put on the EEA market with consent before 1 January
                    2021 are treated as exhausted in the UK. The UK government
                    has reviewed whether to move to international exhaustion;
                    check the current position before advising.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3 font-bold">
                    India
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Generally accommodating of parallel imports, subject to
                    statutory limits
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Section 30(3) of the Trade Marks Act, 1999 recognises
                    exhaustion where goods were lawfully acquired. Section 30(4)
                    lets the owner object where there are legitimate reasons, in
                    particular where the condition of the goods has been changed
                    or impaired after being put on the market. Delhi High Court
                    decisions such as Kapil Wadhwa v. Samsung Electronics
                    address parallel imports and the effect of altered or
                    unwarranted goods.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3 font-bold">
                    Japan
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Parallel imports permitted if criteria are met
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    The Supreme Court&apos;s 2003 Fred Perry decision treats
                    parallel imports of genuine goods as non-infringing where the
                    mark was applied lawfully abroad by a related rights holder,
                    the foreign and domestic owners are the same or economically
                    linked and there is no substantial quality difference.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The table is a simplification. Statutes are amended, courts refine
            tests and regimes for particular goods (pharmaceuticals, luxury
            goods, software, books) differ. Always confirm the current law in
            each target market.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Exception #1: Material Differences
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            In the United States and in many other jurisdictions, a product that
            is materially different from the version the brand owner authorises
            for the local market is not a &ldquo;genuine&rdquo; product for
            trademark purposes. The reasoning is that consumers expect the mark
            to indicate a consistent product, and a different product sold under
            the same mark risks confusion about source and quality. Courts have
            found material differences in matters such as:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              Ingredients, formulation, composition or technical specifications
              (for example voltage, firmware, language settings).
            </li>
            <li>
              Packaging, labelling and instructions in a different language or
              lacking mandatory local information.
            </li>
            <li>
              Absence of local warranty or after-sales service, where the
              warranty is a significant selling point.
            </li>
            <li>Differences in quality control procedures or expiry dating.</li>
            <li>
              Product configuration, accessories, or the removal of serial codes.
            </li>
          </ul>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The threshold is not trivial: the difference must be one that
            consumers would likely consider relevant to a purchasing decision. In
            litigation, evidence such as consumer surveys, product comparison
            testing and complaint records is often decisive.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Exception #2: Altered or Impaired Condition
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The EU rule that an owner may oppose further commercialisation where
            there are legitimate reasons, and the parallel provision in India,
            allow action when the goods have been changed, damaged, poorly stored
            or tampered with. Removal or obliteration of batch codes and serial
            numbers is a common trigger because it frustrates traceability and
            recalls; courts in several countries have treated it as grounds for
            relief.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Exception #3: Repackaging and Relabelling
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            The BMS v. Paranova line of cases in the EU, developed originally for
            pharmaceuticals, allows an importer to repackage only where:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>Repackaging is necessary to market the goods.</li>
            <li>The original condition of the goods is not adversely affected.</li>
            <li>
              The new packaging identifies the repackager and the manufacturer.
            </li>
            <li>
              The presentation is not damaging to the reputation of the mark.
            </li>
            <li>The trademark owner is given advance notice.</li>
          </ul>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            Similar logic appears in other systems when relabelling is used to
            hide a product&apos;s origin or to give the false impression of a
            connection to the authorised network.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Exception #4: Goods Never Authorised for Sale
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            Exhaustion applies only to goods placed on the market by or with the
            consent of the owner. Overruns, factory seconds, goods made after a
            contract ended and goods stolen in transit may be genuine in physical
            terms yet were never put on the market with consent. Those are
            generally not protected by exhaustion.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Counterfeits and Passing Off
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            Parallel imports must not be confused with counterfeits. If the
            supply chain has been infiltrated by fakes, the grey-market channel
            provides easy cover, so the brand owner&apos;s case to act strongly
            increases. In many jurisdictions, importers who present parallel
            goods as if they were authorised, who use the owner&apos;s
            promotional material or who suggest an official affiliation may also
            face claims of passing off, misleading advertising or unfair
            competition even where the underlying trademark claim fails.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Commercial Impact on International Distribution
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            <strong>Price erosion and channel conflict.</strong> Parallel imports
            undercut authorised distributors who have invested in marketing,
            training and inventory. Over time, distributors may demand price
            protection or exit, and retailers may be reluctant to stock items
            that are widely available elsewhere at a discount. Brand owners must
            therefore decide how much price differentiation across markets they
            can sustain.
          </p>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            <strong>Consumer protection, warranty and brand equity.</strong>{" "}
            Consumers who buy grey-market goods may find they have no valid
            warranty, cannot obtain spare parts or receive safety recalls. The
            reputational cost frequently falls on the brand, not the importer.
            This is one reason brand owners emphasise authenticity programmes and
            authorised-retailer lists.
          </p>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            <strong>The competition-law perspective.</strong> Competition
            authorities, particularly in the EU, view parallel trade as an engine
            of market integration. Agreements that prevent distributors from
            exporting or making passive sales into other member states are
            treated as serious restrictions of competition, and the EU Vertical
            Block Exemption Regulation (2022/720) does not protect them. Brand
            owners who respond to parallel imports with contractual export bans
            can find themselves exposed to fines. Similar tension exists, to
            different degrees, in other jurisdictions, and trademark rights
            cannot be used to achieve outcomes that competition law forbids.
          </p>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Strategies for Brand Owners
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              <strong>Map the exposure.</strong> Identify where price gaps are
              largest, which SKUs flow across borders and where the goods are
              re-entering.
            </li>
            <li>
              <strong>Register and record rights.</strong> Keep trademark
              registrations current in every key market and, where available,
              record them with customs. Note that EU customs action under
              Regulation 608/2013 does not generally extend to genuine
              parallel-trade goods, whereas the US Lever-rule and Customs
              procedures can reach materially different goods.
            </li>
            <li>
              <strong>Differentiate products deliberately and truthfully.</strong>{" "}
              Regional variants with distinct packaging, language, formulations,
              local warranties and service entitlements create legitimate,
              documentable material differences. Differences must be real and
              relevant to consumers, not cosmetic devices created only to block
              imports.
            </li>
            <li>
              <strong>Use traceability.</strong> Unique serial numbers, batch
              codes and track-and-trace help identify the source of diversion and
              support legal claims that codes were removed.
            </li>
            <li>
              <strong>Manage the distribution contract.</strong> Include clear
              territorial responsibilities, audit rights and obligations to sell
              only to authorised customers, while staying within competition-law
              limits on export restrictions and resale price control.
            </li>
            <li>
              <strong>Monitor marketplaces.</strong> Track online platforms and
              importers; use platform brand-protection programmes for take-downs
              where claims of material difference or counterfeit risk can be
              substantiated.
            </li>
            <li>
              <strong>Enforce selectively and proportionately.</strong> Pursue
              the cases with the clearest legal basis, such as material
              differences, tampering and unauthorised goods, rather than blanket
              campaigns that risk adverse precedent or regulatory attention.
            </li>
            <li>
              <strong>Communicate with consumers.</strong> Explain the benefits
              of authorised purchase (warranty, authenticity, support) without
              making false claims that grey-market goods are fake.
            </li>
          </ol>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Guidance for Importers and Resellers
          </h2>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              Verify that the goods were put on the relevant market by or with
              the consent of the owner and keep the invoices and supply-chain
              records that prove it.
            </li>
            <li>
              Do not remove or alter codes, labels or packaging unless the law
              clearly permits it, and then follow the notice and disclosure
              conditions.
            </li>
            <li>
              Disclose that the goods are not sourced through the authorised
              local network and that the local manufacturer warranty may not
              apply.
            </li>
            <li>
              Avoid using the brand&apos;s official photos, slogans or
              &ldquo;authorised dealer&rdquo; wording in a way that suggests
              affiliation.
            </li>
            <li>
              Check product compliance with local regulation, for example
              electrical standards, language requirements, safety marking and
              import licences.
            </li>
            <li>
              Take local legal advice before importing, because the position can
              differ sharply between countries and by product category.
            </li>
          </ul>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Illustrative Scenarios
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px] sm:text-[14px] md:text-[15px]">
              <thead>
                <tr className="bg-[#202F5A] text-white">
                  <th className="border border-gray-300 p-2 sm:p-3">Scenario</th>
                  <th className="border border-gray-300 p-2 sm:p-3">
                    Likely analysis
                  </th>
                  <th className="border border-gray-300 p-2 sm:p-3">
                    Practical result
                  </th>
                </tr>
              </thead>
              <tbody className="align-top">
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Genuine perfume sold in Country A, imported into the EU,
                    identical packaging
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Goods first put on the market outside the EEA with the
                    owner&apos;s consent; EU regime is regional
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Owner can generally block the import because there is no
                    exhaustion for first sales outside the EEA
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Genuine sneakers sold in the EU, resold in another EU country
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Exhaustion applies within the EEA
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Owner cannot rely on its trademark to stop resale, unless
                    legitimate reasons exist
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    US-market electronics imported into the US from Asia with a
                    different model number, no US warranty
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Possible material differences, absence of warranty;
                    Lever-rule type protection may be available
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Owner may obtain relief or Customs action; importer may have
                    to relabel with disclosures or stop
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Imported cosmetics with batch codes ground off
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Tampering and impairment of traceability
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Strong grounds for injunction in many jurisdictions
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Parallel-imported smartphones in India, sold with a clear
                    statement that no local warranty applies
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Section 30(3) exhaustion considered; owner may rely on
                    section 30(4) only if legitimate reasons exist
                  </td>
                  <td className="border border-gray-300 p-2 sm:p-3">
                    Outcome depends on whether condition is impaired or consumers
                    are misled; case law is fact-sensitive
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Emerging Issues
          </h2>
          <ul className="list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]">
            <li>
              <strong>E-commerce and cross-border marketplaces:</strong>{" "}
              Consumers now buy directly from foreign sellers. Courts and customs
              authorities are still working out whether and where a sale into a
              country occurs for trademark purposes.
            </li>
            <li>
              <strong>Digital goods and software:</strong> Exhaustion for digital
              copies is treated differently from tangible goods and does not
              neatly follow the rules for trademarks.
            </li>
            <li>
              <strong>Sustainability and resale:</strong> Growth in second-hand
              and refurbished markets raises similar questions about alteration,
              refurbishment and the use of the mark to describe resold goods.
            </li>
            <li>
              <strong>Trade agreements:</strong> Free trade agreements sometimes
              include clauses on exhaustion and parallel imports and should be
              reviewed for the countries concerned.
            </li>
          </ul>

          <h2 className="text-[20px] sm:text-[22px] md:text-[25px] font-bold">
            Conclusion
          </h2>
          <p className="text-[14px] sm:text-[15px] md:text-[16px]">
            Parallel imports sit at the intersection of trademark law, contract
            law, competition law and commercial strategy. Exhaustion often
            favours the importer where goods are genuine, were lawfully marketed
            abroad and arrive unchanged. The brand owner&apos;s strongest tools
            are the exceptions: material differences, impaired condition,
            unauthorised repackaging and goods never placed on the market with
            consent. Winning in this area requires building real, defensible
            regional differences and a traceable supply chain, structuring
            distribution contracts within competition-law limits and enforcing
            selectively.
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