import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { adsmeroLegalDate } from "../adsmero-legal-date";

export const metadata: Metadata = {
  title: { absolute: "Adsmero Privacy Policy | ZKOKATECH" },
  description:
    "How Adsmero, a Google Ads reporting workspace by ZKOKATECH LLC, accesses, uses, stores, shares and deletes data, including data received from Google APIs.",
  alternates: { canonical: "https://zkokatech.com/adsmero-privacy" },
};

// Keep this policy in step with the Adsmero application (requested OAuth
// scopes, Google Ads fields read, stored tables, cookies, retention, providers)
// and with the Adsmero repository's docs/PRIVACY_OPERATIONS.md (deletion
// requests, backups). Google's OAuth verification checks it against the app.
export default function AdsmeroPrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Adsmero · Privacy"
      title="Adsmero Privacy Policy"
      updated={adsmeroLegalDate}
      intro={
        <p>
          This policy explains how ZKOKATECH LLC (&ldquo;ZKOKATECH&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information in{" "}
          <strong>Adsmero</strong>, our web application for reporting on Google
          Ads campaigns and exporting those reports to Google Sheets. It covers
          the Adsmero application only; our other products have their own
          policies.
        </p>
      }
      related={[
        { href: "/adsmero", label: "About Adsmero" },
        { href: "/adsmero-terms", label: "Terms of service" },
      ]}
    >
      <h2>1. Who we are</h2>
      <p>
        Adsmero is built and operated by ZKOKATECH LLC, a software company based
        in New Mexico, United States. You can reach us about this policy or your
        data at{" "}
        <a href="mailto:contact@adsmero.com">contact@adsmero.com</a>.
      </p>
      <p>
        Adsmero is a private business tool. It is used by ZKOKATECH and the
        businesses it works with. There is no public sign-up: user accounts are
        created by invitation.
      </p>

      <h2>2. Information we collect</h2>
      <h3>Your Adsmero account</h3>
      <ul>
        <li>Your email address and, if you add one, your display name.</li>
        <li>
          Your password, which is handled by our authentication provider
          (Supabase Auth). Adsmero&rsquo;s own code does not store it. You can
          also sign in with a one-time code or link sent to your email address.
        </li>
        <li>
          The workspaces you belong to, your role in each (owner, editor or
          viewer) and
          whether your account is active.
        </li>
      </ul>

      <h3>Data we receive from Google Ads</h3>
      <p>
        Google Ads is the only advertising platform Adsmero offers to
        customers. Microsoft Advertising is not offered: only one
        Microsoft Advertising account is connected, for internal testing. It
        belongs to a person at ZKOKATECH, not to a customer, and we
        will update this policy before offering it. When a workspace owner
        connects Google Ads, Google asks them to grant Adsmero these
        permissions:
      </p>
      <ul>
        <li>
          <code>openid</code> and <code>email</code>: your Google account&rsquo;s
          identifier and email address. We store them to show which Google
          account a connection uses.
        </li>
        <li>
          <code>https://www.googleapis.com/auth/adwords</code> (Google Ads): used
          to list the Google Ads accounts you can access and to read their
          reporting data.
        </li>
      </ul>
      <p>With that permission, Adsmero reads only:</p>
      <ul>
        <li>
          the list of Google Ads accounts the Google account can access, with
          each account&rsquo;s ID, name, currency, time zone, status and
          manager (MCC) relationship;
        </li>
        <li>
          for accounts that a workspace owner includes in Adsmero: campaign IDs,
          names and
          statuses, and daily impressions, clicks, cost, conversions and all
          conversions per campaign.
        </li>
      </ul>
      <p>
        The Google Ads connection is used only for Google Ads reporting.
        Through it, Adsmero does not request other Google Ads data, such as
        ads, keywords, audiences or billing information, and it does not use it
        to access any other Google service. The optional Google Sheets
        connection, described below, is a separate authorization with its own
        permission.
      </p>
      <p>
        Google also issues access and refresh tokens so that Adsmero can import
        data. A workspace owner or editor can start an import at any time.
        Automatic daily imports run only for accounts where a workspace owner
        has switched them on and ZKOKATECH has authorized the workspace. We
        store these tokens encrypted, as described in section 6.
      </p>

      <h3>Google Sheets export (optional)</h3>
      <p>
        Workspace owners and editors can export reports to Google Sheets with
        their own Google account. This connection is separate from the Google
        Ads
        connection, belongs to that user only, and is not used by other members
        of a workspace. When you connect it, Google asks you to grant:
      </p>
      <ul>
        <li>
          <code>openid</code> and <code>email</code>: your Google account&rsquo;s
          identifier and email address, to show which Google account receives
          your exports.
        </li>
        <li>
          <code>https://www.googleapis.com/auth/drive.file</code>: under
          Google&rsquo;s rules, this permission covers only the specific Google
          Drive files that are created with Adsmero or that you choose to open
          with Adsmero, not the rest of your Drive. Adsmero offers no way to
          open existing files: it uses the permission only to create a new
          spreadsheet in your Google Drive when you choose &ldquo;Export to
          Google Sheets&rdquo;, and to write the report into that spreadsheet.
        </li>
      </ul>
      <p>
        Adsmero does not read, list, share or delete files in your Drive, and it
        does not read the spreadsheets back after writing them. For this
        connection we store your Google account identifier, its email address
        (when Google reports it as verified), the permissions you granted and
        encrypted access and refresh tokens. For each export we keep a record of
        the workspace, the date range and filters used, the spreadsheet&rsquo;s
        ID and link, the number of rows and cells, its status, any error message
        and when it ran. The report data itself is not kept in Adsmero a second
        time. To limit how often exports can be started, Adsmero also records
        when you start or retry an export.
      </p>

      <h3>Activity in Adsmero</h3>
      <ul>
        <li>
          The history of data imports: which accounts and dates were imported,
          who requested them or whether they ran automatically, how many rows
          were imported and any error
          messages.
        </li>
        <li>
          A log of actions in each workspace (for example creating a workspace,
          adding or removing members, changing roles, connecting or
          disconnecting Google Ads,
          including or excluding accounts, requesting imports, switching
          automatic imports on or off, and exporting reports to Google Sheets),
          with who did it and when. An export entry also records its date range
          and the number of rows and cells. Connecting and disconnecting your
          Google Sheets account is recorded separately for security and is not
          shown to workspace members.
        </li>
      </ul>

      <h3>Technical information</h3>
      <ul>
        <li>
          Access to the Adsmero application is protected by Cloudflare Access.
          Before Adsmero opens, Cloudflare asks you to confirm your email address
          with a one-time code that Cloudflare sends to it, sets an
          authentication cookie (<code>CF_Authorization</code>) for that
          session, and records the sign-in for security.
        </li>
        <li>
          Your browser stores your Adsmero sign-in session and your light/dark
          display preference. While you connect Google Ads or Google Sheets,
          Adsmero sets one short-lived cookie (<code>zk_oauth_binding</code> or{" "}
          <code>zk_sheets_binding</code>, about 10 minutes) to confirm that the
          authorization finishes in the browser that started it. These cookies
          are strictly necessary for signing in and connecting accounts;
          Adsmero does not use cookies for analytics or advertising.
        </li>
        <li>
          Our hosting and database providers process connection information,
          such as IP addresses and request details, to deliver and protect the
          service. Adsmero&rsquo;s own logs record events, counts and error
          codes; access tokens and other credentials are removed from them.
        </li>
        <li>
          Adsmero does not use analytics, advertising or tracking tools.
        </li>
      </ul>

      <h2>3. How we use information</h2>
      <ul>
        <li>to sign you in and keep each workspace private to its members;</li>
        <li>
          to import, store and show the advertising reports of your workspace,
          including automatic daily imports where they are switched on, and to
          let you export them as CSV files;
        </li>
        <li>
          to create a Google Sheets spreadsheet in your Google Drive when you ask
          for one;
        </li>
        <li>
          to send sign-in and invitation emails, as described in section 5;
        </li>
        <li>
          to keep Adsmero secure, prevent misuse, and investigate errors.
        </li>
      </ul>
      <p>
        Adsmero uses Google Ads data to read and report only. It never creates
        or changes campaigns, budgets, bids or any other settings in your
        advertising accounts.
      </p>

      <h2>4. Google API Services User Data Policy</h2>
      <p>
        Adsmero&rsquo;s use and transfer to any other app of information
        received from Google APIs will adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. The use of information
        received from Google Workspace APIs (Google Drive and Google Sheets)
        will adhere to the{" "}
        <a
          href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy"
          target="_blank"
          rel="noreferrer"
        >
          Google Workspace User Data and Developer Policy
        </a>
        , including the Limited Use requirements. In particular:
      </p>
      <ul>
        <li>
          we use Google user data only to provide and improve the Adsmero
          features you use;
        </li>
        <li>
          we do not sell it. We do not use or transfer it for advertising
          (including retargeting and personalized or interest-based ads) or for
          credit or lending decisions, and we do not transfer it to advertising
          platforms, data brokers or information resellers;
        </li>
        <li>
          we do not use Google user data, including data from Google Workspace
          APIs, to develop, improve or train any artificial-intelligence or
          machine-learning model, including generalized or non-personalized
          models;
        </li>
        <li>
          we do not send customers&rsquo; Google user data to external
          artificial-intelligence services. This includes screenshots, logs and
          any other customer information shared with us or handled while we
          develop, test or support Adsmero;
        </li>
        <li>
          with Google Drive access, Adsmero only creates spreadsheets and writes
          your reports into them; it does not receive the content of your Google
          Drive;
        </li>
        <li>
          Google Ads reporting data is shown only to the members of the
          workspace it belongs to, as part of Adsmero&rsquo;s reports. ZKOKATECH
          adds members at the request of the business the
          workspace belongs to; this can include ZKOKATECH staff when that
          business has asked for them to work on its advertising, and they then
          see what any member with their role sees;
        </li>
        <li>
          apart from that, people at ZKOKATECH do not read Google user data
          unless you have agreed that we may look at specific data (for example
          to help with a problem), it is needed for security (such as
          investigating abuse), or the law requires it.
        </li>
      </ul>
      <p>
        These rules apply to everyone who works on Adsmero for ZKOKATECH,
        including employees and contractors.
      </p>

      <h2>5. How information is shared</h2>
      <p>
        We share Google user data only in the ways listed here, and only as far
        as the Limited Use requirements in section 4 allow: to provide the
        Adsmero features you use, for security, to comply with the law, or in a
        business transfer to which you have explicitly consented.
      </p>
      <ul>
        <li>
          <strong>Within your workspace.</strong> Members of a workspace can see
          its Google Ads connections (including the email address of the Google
          account used), its advertising accounts, reports, import history and
          activity log. Your Google Sheets connection and your list of exports
          are visible only to you.
        </li>
        <li>
          <strong>Service providers</strong> that run Adsmero for us, under their
          own terms: <strong>Supabase</strong> (database and sign-in;
          Adsmero&rsquo;s database is hosted in the European Union, AWS region
          eu-west-1, Ireland) and{" "}
          <strong>Cloudflare</strong> (hosting, network delivery and Cloudflare
          Access sign-in protection, including its one-time code emails).
          Cloudflare handles requests in its global network, so information may
          be processed in the United States and other countries.
        </li>
        <li>
          <strong>Emails sent by Adsmero.</strong> Today, Supabase sends our
          sign-in and invitation emails and processes the recipient&rsquo;s
          email address and the content of the email to do so. We plan to send
          these emails from our own domain through another provider,{" "}
          <strong>Resend</strong>. Resend is not in use at the date of this
          policy and receives no information from Adsmero. We will update this
          policy before Resend delivers any of these emails.
        </li>
        <li>
          <strong>Our mailboxes.</strong> When you email{" "}
          <a href="mailto:contact@adsmero.com">contact@adsmero.com</a>,{" "}
          <strong>Zoho</strong> (Zoho Mail) receives and stores your message,
          including your email address and any attachments, and our replies.
          When you email our company address{" "}
          <a href="mailto:contact@zkokatech.com">contact@zkokatech.com</a>,
          Cloudflare forwards the message to a Gmail mailbox provided by
          Google.
        </li>
        <li>
          <strong>Google</strong>, as the source of Google Ads data, for
          authorization, and as the provider of Google Sheets and Google Drive
          when you export.
        </li>
        <li>
          <strong>Your Google Drive, when you export.</strong> Owners and
          editors of a workspace can export its reports to their own Google
          Drive. An export sends that report to Google, which stores it
          as a spreadsheet under the exporting person&rsquo;s Google account.
          Who can then see that spreadsheet depends on its sharing settings in
          Google Drive, which that person controls; Adsmero does not share it.
          The workspace activity log shows who exported which date range.
        </li>
        <li>
          <strong>Business transfers.</strong> If ZKOKATECH is involved in a
          merger, acquisition or sale of assets, information may be transferred
          as part of that transaction and remains subject to this policy. We
          will transfer Google user data in such a transaction only after asking
          for and receiving your explicit consent.
        </li>
        <li>
          <strong>When required by law</strong>, or to protect the rights,
          safety and security of our users, ZKOKATECH or others.
        </li>
      </ul>
      <p>We do not sell personal information or advertising data.</p>

      <h2>6. How information is protected</h2>
      <ul>
        <li>Data travels over encrypted HTTPS connections.</li>
        <li>
          Google access and refresh tokens (for Google Ads and for Google Sheets)
          are encrypted with AES-256-GCM before they are stored. The encryption
          keys are kept as server secrets, separate from the database, and
          tokens are never sent to your browser.
        </li>
        <li>
          Supabase, which hosts the database, states that it encrypts customer
          data at rest with AES-256 and in transit.
        </li>
        <li>
          Database access rules limit each workspace&rsquo;s data to its own
          members, and your Google Sheets connection and export history to you.
          Only invited users can sign in.
        </li>
        <li>
          Adsmero&rsquo;s server only allows requests to Google that list
          accounts or read reports, and blocks requests that would change an
          advertising account. For Google Sheets it only allows creating a
          spreadsheet and writing into the spreadsheets it created; spreadsheet
          content is written as plain values, never as formulas.
        </li>
        <li>
          The backups of the Adsmero database that we make ourselves are
          encrypted with AES-256 and not used for normal processing. We keep
          them on devices controlled by ZKOKATECH, not with a cloud storage
          provider. They are separate from any backups that Supabase makes as
          part of its hosting service (see section 7).
        </li>
      </ul>
      <p>
        No system is completely secure, and we cannot guarantee the security of
        information. If you believe your account has been misused, contact us
        right away.
      </p>

      <h2>7. Retention and deletion</h2>
      <p>
        We keep account, workspace and imported reporting data, import history
        and the activity log for as long as the workspace is in use, or until
        deletion is requested as described below. When a business stops using
        Adsmero, we offer it a copy of its data and delete the workspace, with
        its imported reports, within 30 days of the agreed end date. Other
        information is kept for shorter periods:
      </p>
      <ul>
        <li>
          Google Ads and Google Sheets tokens are kept until the connection is
          disconnected in Adsmero (see below), or until the account or workspace
          is deleted.
        </li>
        <li>
          Records of authorization attempts and export attempts are used only
          for security and to limit how often actions can be repeated. Older
          records are cleared automatically the next time the same feature is
          used, and all of them are deleted with your account.
        </li>
        <li>
          Server and sign-in logs are kept by our providers for a limited time
          under their own practices.
        </li>
      </ul>

      <h3>Messages you send us</h3>
      <p>
        We keep messages to our mailboxes, with our replies, for up to 24 months
        after the last message of the conversation, so that we can answer
        follow-up questions and show how a request was handled. Then we delete
        them. Attachments and details from your advertising accounts are deleted
        earlier, once your question is answered. There are three exceptions:
      </p>
      <ul>
        <li>
          We keep a message longer if the law requires it, for example for
          contracts and invoices, or if we need it to establish, exercise or
          defend legal claims.
        </li>
        <li>
          We keep a short record of a deletion request for three years after it
          is completed, to show that we carried it out.
        </li>
        <li>
          After we delete a message, our mail providers may hold a copy for a
          limited time under their own practices.
        </li>
      </ul>
      <p>
        You can ask us to delete your messages earlier. We do so unless one of
        these reasons applies.
      </p>

      <h3>Backups</h3>
      <p>Two kinds of database backup can exist, and they are kept separately:</p>
      <ul>
        <li>
          <strong>Backups we make ourselves</strong>, for example before an
          update of Adsmero. We delete them no later than 90 days after the day
          they are made.
        </li>
        <li>
          <strong>Backups Supabase makes</strong> as part of its hosting
          service, if they are included in the Supabase plan we use. Supabase
          stores them and deletes them on its own schedule. Under the periods
          Supabase publishes, that is after 7 to 30 days, depending on the
          plan.
        </li>
      </ul>
      <p>
        If we ever need to restore a backup of either kind, we re-apply every
        deletion request we have completed before Adsmero is used again, so
        deleted information is not brought back.
      </p>

      <h3>Disconnecting and removing access</h3>
      <ul>
        <li>
          <strong>Disconnecting Google Ads in Adsmero</strong> (workspace owners)
          deletes the stored tokens and cancels pending imports, and asks Google
          to revoke Adsmero&rsquo;s access. The tokens are deleted even if Google
          cannot be reached. Adsmero may not ask Google to revoke when the same
          Google account is still used by another Adsmero connection (Google Ads
          in another workspace, or a Google Sheets export connection), because
          Google would end that access too, or when Adsmero cannot confirm that
          it is not. In those cases Adsmero tells you, and you can remove the
          permission yourself in your Google Account (below). Reporting data that
          was already imported, and the list of accounts, stay in the workspace.
        </li>
        <li>
          <strong>Disconnecting Google Sheets in Adsmero</strong> (Settings
          &rarr; Google Sheets) immediately deletes your Google Sheets
          connection: its stored tokens and the Google account details listed in
          section 2. Adsmero can then no longer create spreadsheets for you.
          Adsmero does not ask Google to revoke your permission at that point:
          Google removes all of Adsmero&rsquo;s permissions for a Google account
          at once, which would also disconnect Google Ads if it uses the same
          Google account. To remove the permission at Google as well, use your
          Google Account (below).
        </li>
        <li>
          <strong>Spreadsheets you exported</strong> are stored in your Google
          Drive and stay there until you delete them in Google Drive. If an export
          is interrupted, an empty spreadsheet whose name ends in
          &ldquo;(exporting&hellip;)&rdquo; may remain in your Drive; Adsmero
          tells
          you when this may have happened, and you can delete it. Adsmero keeps
          your Google Sheets connection until you disconnect it, and its record
          of each export while your Adsmero account and that workspace exist.
        </li>
        <li>
          <strong>You can also remove Adsmero&rsquo;s access</strong> from your
          Google Account at{" "}
          <a
            href="https://myaccount.google.com/connections"
            target="_blank"
            rel="noreferrer"
          >
            myaccount.google.com/connections
          </a>
          . Adsmero can then no longer import data or create spreadsheets with
          that Google account. This removes Adsmero&rsquo;s Google Ads and Google
          Sheets access for that Google account together.
        </li>
        <li>
          <strong>Workspace owners can remove editors and viewers</strong>, which
          ends their access to that workspace. To remove an owner, contact us.
        </li>
      </ul>

      <h3>Deletion requests</h3>
      <p>
        Adsmero does not yet offer self-service deletion of user accounts,
        workspaces or imported data. To request deletion (including your Google
        Sheets connection and export history), email{" "}
        <a href="mailto:contact@adsmero.com">contact@adsmero.com</a> and
        tell us what you want deleted.
      </p>
      <ul>
        <li>
          We confirm the request with the email address of your Adsmero account
          before acting on it; we do not ask for identity documents. A request
          to delete a whole workspace must come from one of its owners.
        </li>
        <li>
          We aim to complete deletion within 30 days of receiving your request,
          and in any case within the time required by applicable law. Under the
          GDPR, for example, that is one month from receipt, which the law
          allows to be extended by up to two further months for complex or
          numerous requests; if that applies, we will tell you within the first
          month.
        </li>
        <li>
          When we are done, we tell you what we deleted and anything we had to
          keep and why, for example where the law requires us to keep
          information or to establish, exercise or defend legal claims.
        </li>
        <li>
          Data that belongs to a workspace, such as imported reports and the
          workspace&rsquo;s activity log, is the organization&rsquo;s data. If you
          ask us to delete your account, that data stays with the workspace
          without your account details, unless a workspace owner asks us to
          delete it. If you connected Google Ads for a workspace, the Google
          account shown on that connection is removed once a workspace owner
          has disconnected it in Adsmero.
        </li>
        <li>
          Deleted information may remain in backups until they are deleted as
          described under &ldquo;Backups&rdquo; above (ours after no more than
          90 days, Supabase&rsquo;s on its own schedule), and in our
          providers&rsquo; logs under their own practices.
        </li>
      </ul>

      <h2>8. Your choices and rights</h2>
      <p>
        You can change your display name and password in Adsmero&rsquo;s
        settings. Depending on where you live, you may have rights to access,
        correct, delete or receive a copy of your personal information, or to
        object to or restrict how it is used, and to complain to your local data
        protection authority. To make a request, write to{" "}
        <a href="mailto:contact@adsmero.com">contact@adsmero.com</a>. If
        your account was created by your organization, we may refer your
        request to that organization&rsquo;s workspace owner.
      </p>

      <h2>9. Children</h2>
      <p>
        Adsmero is a business tool and is not intended for children. We do not
        knowingly collect information from children.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We will update the date at the top of this page when this policy
        changes. Before we use Google user data in a new way or for a new
        purpose, we will update this policy, tell Adsmero users and ask for
        their consent.
      </p>

      <h2>11. Contact</h2>
      <p>
        ZKOKATECH LLC, New Mexico, United States
        <br />
        <a href="mailto:contact@adsmero.com">contact@adsmero.com</a>
      </p>
    </LegalDocument>
  );
}
