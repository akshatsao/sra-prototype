<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture

- All site content — company details, navigation, categories, the product
  catalogue and page copy — lives in `src/config/site.ts`; components and
  routes consume that config and never hardcode content. Why: the client
  updates one typed file to refresh the whole site.
- No backend: quotation enquiries are simulated on the client. Form success
  messages must never claim an enquiry was emailed, stored or delivered — they
  direct buyers to the phone line. Why: quote-first site, no configured backend.
- Product listing details the client has not verified are kept in the catalogue
  with a `needsVerification` flag and rendered as a pending-verification note,
  never as fact. Why: prevents fabricated specs on the live site.
