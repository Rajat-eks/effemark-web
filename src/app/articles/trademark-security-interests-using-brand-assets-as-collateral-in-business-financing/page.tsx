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
  title: "Trademark Security Interests: Using Brand Assets as Collateral in Business Financing",
  description:
    "Trademark security interests let lenders take brand assets as collateral, but perfection, goodwill and enforcement need care. Learn how lenders and borrowers take, perfect and enforce security over trademarks.",
  keywords: [
    "Trademark Security Interests",
    "Trademark as Collateral",
    "Brand Assets Financing",
    "UCC-1 Trademark Perfection",
    "Intent-to-Use Application Security",
    "Trademark Foreclosure",
  ],
};

const pClass = "text-[14px] sm:text-[15px] md:text-[16px]";
const h2Class = "text-[20px] sm:text-[22px] md:text-[25px] font-bold";
const h3Class = "text-[18px] sm:text-[20px] md:text-[22px] font-bold";
const ulClass =
  "list-disc list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const olClass =
  "list-decimal list-inside space-y-2 text-[14px] sm:text-[15px] md:text-[16px]";
const linkClass = "text-blue-600 underline hover:no-underline";
const thClass = "border border-gray-300 bg-gray-100 px-3 py-2 text-left font-bold";
const tdClass = "border border-gray-300 px-3 py-2 align-top";

const cases = [
  {
    name: "In re Together Development Corp.",
    court: "Bankr. D. Mass., 1998",
    takeaway:
      "The Lanham Act's recording provision covers assignments, not security interests, so a UCC filing is what perfects a security interest in a trademark.",
  },
  {
    name: "Clorox Co. v. Chemical Bank",
    court: "TTAB, 1996",
    takeaway:
      "An assignment of an intent-to-use application made as part of a security arrangement voided the application.",
  },
  {
    name: "Mission Product Holdings v. Tempnology",
    court: "U.S. Supreme Court, 2019",
    takeaway:
      "When a debtor rejects a trademark licence in bankruptcy, the licensee's rights to use the mark survive, which can reduce the value of the collateral.",
  },
];

const covenants = [
  {
    covenant: "Maintenance",
    purpose:
      "Borrower must use the marks, pay renewal fees, file declarations of use and keep registrations in force. Failure to use a mark for three consecutive years is prima facie evidence of abandonment in the US.",
  },
  {
    covenant: "Quality control",
    purpose:
      "Borrower must maintain the quality of goods and services and any licensee must be subject to quality control. Without this, a licence may amount to a \u201cnaked licence\u201d and the mark may be weakened.",
  },
  {
    covenant: "Enforcement",
    purpose:
      "Borrower must police infringement. Lender may reserve the right to take over enforcement after default.",
  },
  {
    covenant: "Negative pledge and no disposal",
    purpose:
      "No transfer, licence (other than in the ordinary course) or competing lien without lender consent.",
  },
  {
    covenant: "Notices and reporting",
    purpose:
      "Notice of infringement claims, oppositions, cancellation actions, changes of name and new registrations.",
  },
  {
    covenant: "Further assurances",
    purpose:
      "Borrower must sign confirmatory documents for recording at trademark offices and update schedules.",
  },
];

const page: React.FC<PageProps> = () => {
  return (
    <main className="flex flex-col md:flex-row p-4 sm:p-6 md:p-14 gap-5">
      <section className="w-full md:w-[65%] space-y-5">
        <Image
          src="/images/S1_Trademark Security Interests.jpg"
          alt="Trademark security interests and brand assets as collateral"
          width={300}
          height={300}
          className="w-full h-auto"
        />
        <div className="flex flex-col ">
          <h1 className="text-[20px] sm:text-[25px] md:text-[30px] font-bold">
            Trademark Security Interests: Using Brand Assets as Collateral in
            Business Financing
          </h1>

          <span className="text-[12px] sm:text-[14px] text-blue-600">
            Published on 30/11/2026
          </span>
        </div>
        <div className="space-y-4 sm:space-y-5 text-justify">
          <p className="text-justify text-[14px] sm:text-[15px] md:text-[16px]">
            For many modern businesses, the most valuable assets are not
            factories or inventory but brands. A recognised name, logo or slogan
            can drive customer loyalty, justify premium pricing and generate
            licensing income. Understanding{" "}
            <strong>trademark security interests</strong> means understanding
            how lenders and borrowers take, perfect and enforce security over
            brands, and why a trademark is a more delicate form of collateral
            than a machine or a receivable.
          </p>

          <h2 className={h2Class}>
            The Problem: Valuable Brands, Delicate Collateral
          </h2>
          <p className={pClass}>
            Lenders increasingly accept trademarks as collateral, usually
            alongside other assets, and borrowers with limited physical property
            can use their brand to raise capital. But a trademark is not
            valuable on its own. It is valuable because it identifies the source
            of goods or services and carries goodwill. That fact shapes how a
            security interest must be structured, perfected and enforced.
          </p>
          <p className={pClass}>
            This article explains the main principles, mainly from the United
            States perspective, and notes some points for other jurisdictions.
          </p>

          <h2 className={h2Class}>Why Trademarks Work as Collateral</h2>
          <ul className={ulClass}>
            <li>
              <strong>They can be valuable:</strong> Established brands often
              account for a large share of enterprise value, especially in
              consumer goods, restaurants, fashion and technology.
            </li>
            <li>
              <strong>They produce cash flow:</strong> Licences, franchises and
              royalties give a revenue stream that supports repayment.
            </li>
            <li>
              <strong>They do not depreciate by use:</strong> Unlike equipment,
              a mark can last indefinitely if properly maintained and renewed.
            </li>
            <li>
              <strong>They complement other collateral:</strong> A lender with a
              blanket lien over all business assets will normally capture the
              brand as part of the package.
            </li>
          </ul>
          <p className={pClass}>
            The weaknesses are equally clear. Value depends on continued use and
            quality, can fall quickly if the business fails or its reputation
            suffers, and cannot easily be separated from the business that built
            the goodwill. A lender&apos;s ability to turn a mark into cash may
            therefore be much less than a valuation suggests.
          </p>

          <h2 className={h2Class}>
            Legal Foundations for Trademark Security Interests
          </h2>

          <h3 className={h3Class}>Trademarks as General Intangibles</h3>
          <p className={pClass}>
            In the United States, a security interest in personal property is
            governed by state law, in the form of Article 9 of the Uniform
            Commercial Code (UCC). Trademarks fall within the category of
            &quot;general intangibles.&quot; A lender creates, or
            &quot;attaches,&quot; a security interest through a written security
            agreement that describes the collateral, in which the debtor has
            rights and for which value has been given.
          </p>

          <h3 className={h3Class}>Where to Perfect: UCC Filing versus USPTO Recording</h3>
          <p className={pClass}>
            Perfection is what gives a lender priority over other creditors and
            over a bankruptcy trustee. For general intangibles, perfection is
            ordinarily achieved by filing a UCC-1 financing statement in the
            debtor&apos;s state of organisation (for a registered entity). The
            Lanham Act provides for recording assignments of trademarks with the
            United States Patent and Trademark Office (USPTO), and for this
            reason it is common to record security interests there too.
          </p>
          <p className={pClass}>
            The leading cases on this question held that the Lanham Act&apos;s
            recording provision applies to assignments, not to security
            interests, so a UCC filing is what perfects the interest (see, for
            example, <em>In re Together Development Corp.</em>, Bankr. D. Mass.
            1998). Even so, recording the security agreement at the USPTO is
            widely regarded as good practice. It puts later purchasers on
            notice, makes the title record complete and is inexpensive. The
            accepted approach is to do both.
          </p>
          <p className={pClass}>
            <strong>Practical point:</strong> a UCC-1 financing statement
            generally lapses after five years unless a continuation statement is
            filed within the six months before lapse. Diarise the date. Lenders
            also need to re-file if the debtor changes its name or moves to a
            different state of organisation.
          </p>

          <h3 className={h3Class}>Intent-to-Use Applications</h3>
          <p className={pClass}>
            The Lanham Act restricts the assignment of an application based on a
            bona fide intent to use a mark until the applicant files an
            allegation of use. An assignment is allowed only to a successor to
            the business or to the portion of the business to which the mark
            pertains. The reason is to prevent trafficking in marks that have
            not yet been used. A purported assignment in breach of this rule
            risks voiding the application or any resulting registration. In{" "}
            <em>Clorox Co. v. Chemical Bank</em> (TTAB 1996), an assignment made
            as part of a security arrangement was held to have voided the
            application.
          </p>
          <p className={pClass}>
            The lesson for lenders is to avoid taking an outright assignment of
            an intent-to-use application as security. Instead, a conventional
            grant of a security interest, without any transfer of title, is
            used, and the lender should be prepared for the possibility that
            enforcement against an unused mark is limited until use begins.
          </p>

          <h3 className={h3Class}>Assignment for Security versus Security Interest</h3>
          <p className={pClass}>
            Some older practice involved taking a formal assignment of the mark
            to the lender with a licence back to the borrower. This is now
            generally disfavoured. It risks being treated as an assignment in
            gross, may expose the lender to liability as owner of a mark whose
            quality it does not control, and creates complications on repayment.
            Modern practice favours a security interest that leaves title with
            the borrower until default.
          </p>

          <h2 className={h2Class}>Lessons from the Leading Cases</h2>
          <p className={pClass}>
            A small number of decisions continue to shape how trademark
            financings are structured and enforced:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px] sm:text-[14px] md:text-[15px]">
              <thead>
                <tr>
                  <th className={thClass}>Case</th>
                  <th className={thClass}>Court and year</th>
                  <th className={thClass}>Takeaway</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((c) => (
                  <tr key={c.name}>
                    <td className={`${tdClass} font-semibold`}>{c.name}</td>
                    <td className={tdClass}>{c.court}</td>
                    <td className={tdClass}>{c.takeaway}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2Class}>Structuring the Security Agreement</h2>

          <h3 className={h3Class}>Describing the Collateral</h3>
          <p className={pClass}>
            Precision matters. A well-drafted description normally covers the
            following:
          </p>
          <ul className={ulClass}>
            <li>
              All registered and applied-for marks, listed in a schedule with
              registration numbers, jurisdictions and classes.
            </li>
            <li>
              Unregistered (common law) marks, trade names, trade dress, logos,
              slogans and domain names, where relevant.
            </li>
            <li>
              The goodwill of the business connected with the use of, and
              symbolised by, the marks. This is essential. A mark without its
              goodwill is not meaningful collateral.
            </li>
            <li>
              Renewals, extensions and the right to sue for past, present and
              future infringement.
            </li>
            <li>
              Licence agreements, royalties and proceeds from sale, licensing or
              infringement claims.
            </li>
            <li>
              After-acquired marks, with a mechanism for updating the schedule
              as new filings are made.
            </li>
          </ul>

          <h3 className={h3Class}>Key Covenants</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px] sm:text-[14px] md:text-[15px]">
              <thead>
                <tr>
                  <th className={thClass}>Covenant</th>
                  <th className={thClass}>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {covenants.map((c) => (
                  <tr key={c.covenant}>
                    <td className={`${tdClass} font-semibold`}>{c.covenant}</td>
                    <td className={tdClass}>{c.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2Class}>Due Diligence Before Lending</h2>
          <p className={pClass}>
            A lender should investigate more than the existence of a
            registration. A sensible checklist includes:
          </p>
          <ol className={olClass}>
            <li>
              <strong>Chain of title:</strong> Confirm that the borrower is the
              registered owner and that all assignments are recorded.
            </li>
            <li>
              <strong>Registration status and scope:</strong> Check classes,
              goods and services covered, renewal dates and any pending
              maintenance filings.
            </li>
            <li>
              <strong>Existing liens:</strong> Search UCC records, the USPTO
              assignment database and, for non-US marks, relevant local
              registers.
            </li>
            <li>
              <strong>Validity risk:</strong> Look for descriptiveness,
              genericness, abandonment risk, pending oppositions or
              cancellations and third-party prior rights.
            </li>
            <li>
              <strong>Licences and co-existence agreements:</strong> Understand
              who else is using the mark and under what terms, since this
              affects quality control and enforcement.
            </li>
            <li>
              <strong>Geographic coverage:</strong> A US registration does not
              protect a brand in India, the EU or China. Value depends on the
              territories in which the borrower trades.
            </li>
            <li>
              <strong>Valuation:</strong> Use an independent appraisal where the
              loan depends heavily on the brand, considering the income approach
              (royalty relief or excess earnings), the market approach and the
              cost approach.
            </li>
          </ol>
          <p className={pClass}>
            Validity and existing-rights checks are the cheapest way to avoid
            lending against a weak or conflicted mark. EffeMark&apos;s{" "}
            <a
              href="https://www.effemark.com/trademark-search-services"
              className={linkClass}
            >
              trademark search services
            </a>{" "}
            help lenders and borrowers identify prior rights and conflicts
            before a facility is closed. To understand how clearance differs
            from ongoing surveillance, read{" "}
            <Link
              href="/articles/trademark-search-vs-monitoring-key-differences"
              className={linkClass}
            >
              trademark search vs monitoring: key differences
            </Link>
            .
          </p>

          <h2 className={h2Class}>Enforcement and Foreclosure</h2>
          <p className={pClass}>
            On default, a secured creditor&apos;s rights are governed by UCC
            Article 9. The lender can generally dispose of the collateral by
            public or private sale, provided every aspect of the disposition,
            including method, manner, time and terms, is commercially reasonable
            and the debtor receives proper notice. It can also propose to accept
            the collateral in satisfaction of the debt, subject to consent
            rules.
          </p>
          <p className={pClass}>
            In practice, trademarks are rarely sold alone. Because the mark and
            goodwill cannot be separated, buyers prefer to acquire the business,
            or at least the inventory, customer lists, recipes, formulas and
            know-how that allow them to continue offering goods of consistent
            quality. A lender that sells only the name risks selling an
            assignment in gross, which would weaken the mark and depress the
            price. A common approach is to enforce over the entire business
            assets or arrange a going-concern sale, with the brand sold together
            with the supporting assets.
          </p>
          <p className={pClass}>
            The lender must also think about its own conduct. If it takes
            control of the mark, it should ensure quality control is continued.
            If the mark is licensed, the lender should review licensees&apos;
            rights, since these often survive the lender&apos;s enforcement.
          </p>

          <h2 className={h2Class}>Insolvency Risks</h2>
          <ul className={ulClass}>
            <li>
              <strong>Unperfected interests lose:</strong> A lender that did not
              properly perfect may be avoided by a bankruptcy trustee and rank
              as an unsecured creditor.
            </li>
            <li>
              <strong>Automatic stay:</strong> Once a borrower files for
              bankruptcy in the US, enforcement against the collateral is
              automatically stayed and the lender must seek relief from the
              court.
            </li>
            <li>
              <strong>Licensee protection:</strong> In{" "}
              <em>Mission Product Holdings v. Tempnology</em> (U.S. 2019), the
              Court held that when a debtor rejects a trademark licence in
              bankruptcy, the licensee&apos;s rights to use the mark do not end,
              because rejection is a breach, not a rescission. For lenders, this
              means licensees&apos; rights can survive and reduce what the
              collateral is worth.
            </li>
            <li>
              <strong>Post-petition revenue:</strong> The extent to which the
              lender&apos;s lien reaches revenue earned after the filing depends
              on the specific provisions of the bankruptcy law and the drafting
              of the security agreement.
            </li>
          </ul>

          <h2 className={h2Class}>International Perspective</h2>
          <p className={pClass}>
            Trademarks are territorial rights, and security must be taken in
            each jurisdiction that matters. Requirements differ. Some countries
            require registration of the charge in the trademark register to be
            effective against third parties. In India, for instance, companies
            must register charges with the Registrar of Companies under the
            Companies Act, 2013, and the Trade Marks Act, 1999 has its own
            provisions on registering assignments and other documents affecting
            title.
          </p>
          <p className={pClass}>
            The Madrid System, under which an international registration covers
            multiple countries, also has a mechanism for recording restrictions
            on the holder&apos;s right of disposal, and the practical effect
            varies by designated country. Local counsel should always be
            engaged.
          </p>
          <p className={pClass}>
            Once security is in place, the collateral needs to be protected
            throughout the life of the loan. Platforms such as EffeMark offer{" "}
            <a
              href="https://www.effemark.com/trademark-monitoring"
              className={linkClass}
            >
              dedicated trademark monitoring services
            </a>{" "}
            that track new filings similar to the pledged marks, so conflicts
            and oppositions can be handled within the opposition window. For a
            deeper overview, see our guide on{" "}
            <Link
              href="/articles/what-is-trademark-watch-guide-effective-implementation"
              className={linkClass}
            >
              what trademark watch is and how to implement it
            </Link>
            .
          </p>

          <h2 className={h2Class}>Practical Checklist</h2>
          <h3 className={h3Class}>For Lenders</h3>
          <ul className={ulClass}>
            <li>
              File the UCC-1, record at the USPTO and record in each relevant
              foreign registry.
            </li>
            <li>
              Take security over the goodwill and related assets, not only the
              registrations.
            </li>
            <li>
              Require covenants on use, quality control and renewal, and monitor
              compliance.
            </li>
            <li>
              Avoid assignments of intent-to-use applications; consider
              conditions on use filing.
            </li>
            <li>
              Plan the exit: a going-concern sale usually yields more than a
              sale of the name alone.
            </li>
          </ul>

          <h3 className={h3Class}>For Borrowers</h3>
          <ul className={ulClass}>
            <li>
              Keep trademark records clean: owner names, assignments, renewal
              dates and licences.
            </li>
            <li>
              Register in all markets where you trade or plan to expand, since
              broader coverage supports a larger facility.
            </li>
            <li>
              Negotiate carve-outs for ordinary-course licensing and for release
              of the lien on repayment, with prompt filing of releases.
            </li>
            <li>
              Maintain quality control over licensees and document it.
            </li>
          </ul>

          <h2 className={h2Class}>Final Thoughts</h2>
          <p className={pClass}>
            <strong>Trademark security interests</strong> can be a sound basis
            for business financing, but only if the lender understands what it
            is really taking: a lien on goodwill that depends on continued use,
            consistent quality and a functioning business. Success depends on
            correct perfection (a UCC filing, backed by USPTO recording),
            careful treatment of intent-to-use applications, clear descriptions
            that include goodwill, effective covenants and a realistic
            enforcement plan.
          </p>
          <p className={pClass}>
            Borrowers who keep clean title and strong registrations can unlock
            the value of their brand without losing control of it. Start
            protecting your marks today at{" "}
            <a href="https://www.effemark.com/" className={linkClass}>
              EffeMark.com
            </a>
            .
          </p>
          <p className={pClass}>
            This article is general information for educational purposes and is
            not legal or financial advice. Security interest law varies by
            jurisdiction and case law develops. Take advice from a qualified
            lawyer in each relevant jurisdiction before entering into a
            financing.
          </p>
          <p className={pClass}>
            <b>Follow Us:</b>{" "}
            <a
              href="https://www.linkedin.com/company/effemark"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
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
