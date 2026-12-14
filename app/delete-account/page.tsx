export const metadata = {
  title: "Delete Your Account | Strames Mobility LLP",
  description:
    "Instructions for requesting deletion of your Strames Mobility account and associated personal data.",
};

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-[#071b38] px-6 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/5 px-6 py-10 shadow-2xl sm:px-12 sm:py-12">
        <a href="/" className="text-sm font-semibold text-yellow-400 hover:text-yellow-300">
          ← Back to Strames Mobility LLP
        </a>

        <p className="mt-10 text-sm font-bold tracking-[0.25em] text-yellow-400">
          STRAMES MOBILITY LLP
        </p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
          Account and Data Deletion
        </h1>
        <p className="mt-6 leading-8 text-slate-300">
          Strames Mobility app users can request deletion of their account and
          associated personal data without uninstalling the app. You do not
          need to sign in to submit a deletion request.
        </p>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">How to request deletion</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-300">
            <li>
              Email <a className="text-yellow-400 underline" href="mailto:info@stramesmobility.com">info@stramesmobility.com</a>.
            </li>
            <li>
              Use the subject line <strong className="text-white">Strames Mobility Account Deletion Request</strong>.
            </li>
            <li>
              Include the mobile number registered with your Strames Mobility
              account, including the country code. You may also include your
              registered email address, if applicable.
            </li>
            <li>
              We will contact you if additional information is needed to verify
              that you own the account.
            </li>
            <li>
              After verification, we will process the request and send
              confirmation to you by email.
            </li>
          </ol>

          <a
            href="mailto:info@stramesmobility.com?subject=Strames%20Mobility%20Account%20Deletion%20Request&body=Please%20delete%20my%20Strames%20Mobility%20account.%0A%0ARegistered%20mobile%20number%20(with%20country%20code):%20%0ARegistered%20email%20(if%20applicable):%20"
            className="mt-8 inline-flex rounded-lg bg-yellow-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-yellow-300"
          >
            Request Account Deletion
          </a>
        </section>

        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-2xl font-bold">Data that will be deleted</h2>
          <p className="mt-3 leading-7 text-slate-300">
            Once the request is verified and processed, we will delete or
            anonymise the account authentication details and personal profile
            information associated with the account, to the extent that the
            information is not required to be retained by law.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold">Data that may be retained</h2>
          <p className="mt-3 leading-7 text-slate-300">
            Certain booking, payment, invoice, transaction, dispute or
            regulatory records may need to be retained for legal, tax,
            accounting, fraud-prevention or compliance purposes. Such records
            will be retained only for the period required for the applicable
            purpose or by applicable law, and will be deleted or anonymised
            when retention is no longer necessary.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold">Need help?</h2>
          <p className="mt-3 leading-7 text-slate-300">
            For questions about account or personal data deletion, contact
            Strames Mobility LLP at{" "}
            <a
              href="mailto:info@stramesmobility.com"
              className="text-yellow-400 underline"
            >
              info@stramesmobility.com
            </a>.
          </p>
        </section>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} Strames Mobility LLP. All rights reserved.
        </div>
      </div>
    </main>
  );
}
