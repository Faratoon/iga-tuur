import { COUNTRIES, EU_UK } from '../data/meta'
import type { Broker, Profile } from './types'

// Letter bodies adapted from drumandbytes/eraser (MIT) CCPA / GDPR / generic templates.

export type Letter = { subject: string; body: string; kind: 'gdpr' | 'ccpa' | 'generic' }

function identity(p: Profile): string {
  const lines = [
    `- Full Name: ${p.fullName}`,
    p.aliases && `- Also Known As: ${p.aliases}`,
    p.emails && `- Email Address: ${p.emails}`,
    p.address && `- Address: ${p.address}`,
    p.city && `- City: ${p.city}`,
    p.state && `- State/Province: ${p.state}`,
    p.country && `- Country: ${COUNTRIES.find(c => c.code === p.country)?.en ?? p.country}`,
    p.phones && `- Phone: ${p.phones}`,
    p.dob && `- Date of Birth: ${p.dob}`,
  ]
  return lines.filter((l): l is string => Boolean(l)).join('\n')
}

function signature(p: Profile) {
  return `Sincerely,\n${p.fullName}\n${new Date().toISOString().slice(0, 10)}`
}

export function renderLetter(b: Broker, p: Profile): Letter {
  const who = `To Whom It May Concern at ${b.name},`
  const id = identity(p)
  const sig = signature(p)

  if (EU_UK[p.country] === true) {
    return {
      kind: 'gdpr',
      subject: `Right to erasure request (GDPR Art. 17) — ${b.name}`,
      body: `${who}

I am writing to exercise my right to erasure under Article 17 of the General Data Protection Regulation (GDPR). I request that you delete all personal data you hold about me.

PERSONAL IDENTIFICATION:
${id}

LEGAL BASIS:
Under Article 17 of the GDPR, I have the right to obtain the erasure of personal data concerning me without undue delay where:
- The personal data is no longer necessary for the purposes for which it was collected
- I withdraw my consent and there is no other legal ground for the processing
- I object to the processing and there are no overriding legitimate grounds
- The personal data has been unlawfully processed

REQUEST:
1. Delete all personal information you hold about me from your databases
2. Remove my information from any data broker networks or partner sharing arrangements
3. Confirm the deletion in writing within 30 days as required by GDPR

Please note that under Article 12 of the GDPR, you are required to respond to this request within one month. Failure to comply may result in a complaint to the relevant supervisory authority.

If you require any additional information to verify my identity or locate my records, please contact me at ${p.emails || '[my email]'}.

Thank you for your prompt attention to this matter.

${sig}`,
    }
  }

  if (p.country === 'US' && /^(ca|california)$/i.test(p.state.trim())) {
    return {
      kind: 'ccpa',
      subject: `Request to delete personal information (CCPA §1798.105) — ${b.name}`,
      body: `${who}

I am a California resident writing to exercise my rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA). I am requesting that you delete all personal information you have collected about me.

PERSONAL IDENTIFICATION:
${id}

LEGAL BASIS:
Under California Civil Code Section 1798.105, I have the right to request deletion of my personal information. This includes:
- Identifiers (name, address, email, phone number, IP address)
- Commercial information
- Internet or network activity information
- Geolocation data
- Inferences drawn from any of the above

REQUEST:
1. Delete all personal information you have collected about me
2. Direct any service providers to delete my personal information
3. Notify all third parties to whom you have sold or shared my personal information to delete it
4. Confirm completion of this request within 45 days as required by law

Please note that under CCPA Section 1798.105(c), you must respond to this request within 45 days. You may not discriminate against me for exercising these rights under Section 1798.125.

If you need to verify my identity, please contact me at ${p.emails || '[my email]'}. I am prepared to provide reasonable verification as required.

Thank you for your compliance with California privacy law.

${sig}`,
    }
  }

  return {
    kind: 'generic',
    subject: `Removal of personal information — ${b.name}`,
    body: `${who}

I am writing to request the removal of my personal information from your database and any associated services.

PERSONAL IDENTIFICATION:
${id}

REQUEST:
I formally request that you:

1. Remove all personal information associated with me from your databases
2. Cease any sale, sharing, or distribution of my personal information to third parties
3. Remove my information from any public-facing search results or people-search pages
4. Confirm the completion of this removal in writing

I am exercising my privacy rights under applicable data protection laws, which may include but are not limited to:
- General Data Protection Regulation (GDPR) - EU
- California Consumer Privacy Act (CCPA) / California Privacy Rights Act (CPRA) - California
- Virginia Consumer Data Protection Act (VCDPA) - Virginia
- Colorado Privacy Act (CPA) - Colorado
- Other applicable state and federal privacy laws

Please respond to this request within 30 days. If you require any additional information to verify my identity or process this request, please contact me at ${p.emails || '[my email]'}.

Thank you for your prompt attention to this matter.

${sig}`,
  }
}
