// Content for the Direction B preview (/preview/design-b/). The text is in src/content-data/design-b-*.json.
// Placeholders are filled from the existing data, never typed: {foundedYear}, {years} and {yearsInWords} from the
// founding year, {examDate}, {applicationFee} and {session} from the admissions entry, {year} from the build date.
import shell from '../content-data/design-b-shell.json';
import home from '../content-data/design-b-home.json';
import admissions from '../content-data/design-b-admissions.json';
import { fill } from './admissions';
import { fillSchool } from './school';
import { site } from './site';

const year = String(new Date().getFullYear());
const f = <T,>(value: T): T => fillSchool(fill(value));
const sessionShort = (s: string) => s.replace(/^(\d{4})\/\d{2}(\d{2})$/, '$1/$2');

// {session} reads "2027/28" in the design while the admissions entry stores "2027/2028".
const withSession = <T,>(value: T): T => JSON.parse(JSON.stringify(value).replaceAll('{session}', sessionShort(fill('{session}'))));

export const dbShell = (() => {
  const s = f(withSession(shell));
  return { ...s, footer: { ...s.footer, legal: { ...s.footer.legal, copyright: s.footer.legal.copyright.replace('{year}', year) } } };
})();
export const dbHome = f(withSession(home));
export const dbAdmissions = f(withSession(admissions));
/** Contact details come from the one place they are stored (site.json). */
export const dbContact = {
  address: site.footer.findUs.address,
  directionsHref: site.footer.findUs.directionsHref,
  hours: site.footer.hours,
  phone: site.footer.contact.phone,
  phoneHref: site.footer.contact.phoneHref,
  email: site.footer.contact.email,
  emailHref: site.footer.contact.emailHref,
};
export const dbForms = site.forms;
