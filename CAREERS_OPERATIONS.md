# Careers portal operations

The public Careers directory and its role detail pages are generated from one data source: `src/careers.ts`. Each role has a slug, title, department, description, responsibilities, requirements and learning focus. Shared engagement terms are held in the `common` object and copied into every role. The directory count, search keywords, route list, per-role metadata and static HTML are generated from this data.

## Add or edit a role

Edit the relevant role object in `src/careers.ts`. Keep the slug URL-safe and stable after publication. Use one of the six department names in `careersDepartments`. Keep the role description, responsibilities, requirements and learning focus factual and entry-level where appropriate. The current shared settings intentionally say remote, hours to be agreed, three months proposed, compensation under review with no paid compensation promised, no published deadline, openings unspecified, and applications currently accepted. Change those terms only after company approval.

The detail page and directory application links are generated from the title and slug. Applications remain email-only to `hello@harborlinesystems.ltd`; the prefilled draft includes the role title and applicant fields. Applicants must attach their CV manually. The site does not collect or store applicant data, CVs or application messages.

## Close or reopen a role

To close a vacancy, remove its object from the `jobs` array in `src/careers.ts`, then rebuild and verify the site. The route list, directory count, metadata and generated page set are derived from the active array. Keep a copy in the company's private recruiting records if the description may be reused. To reopen it, restore the object with current, approved terms and re-run all checks.

Do not mark a position closed by changing only its display text while leaving it in the active list. The current array represents roles open for applications.

## Verify changes

From the project root, run:

```sh
npm ci
npm run typecheck
npm run build
npm run verify:seo
```

The site uses static Vite pages and no recruitment backend. Do not add an upload control or fake submit action. If a real application form is ever proposed, first identify and verify the submission endpoint, data handling, consent, retention, spam controls and privacy wording.

## JobPosting schema

`JobPosting` JSON-LD is intentionally not emitted. Before enabling it, confirm an accurate posting date and applicant-location eligibility for every vacancy. A remote work arrangement does not prove worldwide eligibility or a Nigeria-only applicant pool. Confirm any expiry date, compensation, working hours, duration and availability as well. Continue to provide ordinary crawlable job pages while schema facts remain unconfirmed.
