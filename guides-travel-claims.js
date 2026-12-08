// Claims articles.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const TRAVEL_CLAIMS_GUIDES = [
  {
    id: 'claims-gather-evidence',
    title: 'Before you file a claim: gather the evidence first',
    summary: 'A step-by-step method for collecting photos, receipts, reports, and records before you contact an insurer, so your claim is faster and harder to dispute.',
    category: 'claims',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why evidence decides most claims',
        paragraphs: [
          'Most claims are settled on documents, not on promises. An adjuster needs to confirm what happened, when it happened, what was damaged or lost, and how much it cost. The clearer your evidence, the less time the insurer spends asking follow-up questions, and the less room there is for a low offer or a denial.',
          'Start collecting as soon as it is safe to do so. Memories fade, damaged items get thrown away, and records can be overwritten. A few minutes of documentation at the scene can save weeks of back-and-forth later.',
        ],
      },
      {
        heading: 'Document the scene and the damage',
        paragraphs: [
          'Take photos and short videos from several angles, including wide shots that show the setting and close-ups of specific damage. Include serial numbers, labels, and any markers that identify the item. Do not repair or throw away damaged property until the insurer has seen it or has confirmed in writing that you may proceed.',
          'If you are dealing with water damage, keep the affected materials and note the source and time you noticed it. For vehicle damage, photograph the odometer, the registration, and any warning lights on the dashboard.',
        ],
      },
      {
        heading: 'Collect official reports and receipts',
        paragraphs: [
          'Obtain a police report for theft, serious accidents, or vandalism, and keep the reference number. Request medical reports and treatment notes for injuries, and ask providers to itemise bills. For belongings, gather purchase receipts, bank or card statements, warranty papers, and any appraisals.',
          'If you do not have a receipt, look for other proof: an online order confirmation, a photo of the item in your home, a manual, or a statement from a seller. Write a list of the items with estimated age and value. Be honest about estimates, because inflated claims are often rejected.',
        ],
      },
      {
        heading: 'Build a simple claim folder',
        paragraphs: [
          'Create one folder, either digital or paper. Inside, keep a summary sheet with the date, the event, the policy number, the claim reference, and the contact person. Add a second sheet listing each item or expense, its date, cost, and proof. Store the original files, not only screenshots.',
          'Keep a log of every call and email. Note the date, the person you spoke to, and what they said. Follow each call with a short written summary, so the record is clear if a dispute arises later.',
        ],
      },
      {
        heading: 'Know your policy before you submit',
        paragraphs: [
          'Read the policy’s definitions of covered events, the excess or deductible, limits for specific items, and the deadline for notifying the insurer. Many claims are delayed or reduced because the policyholder missed a notice period. If you are unsure whether something is covered, ask before you submit the claim.',
          'Submit the claim as soon as you have the key evidence. You do not need every document to start, but you should not wait months. Early notice protects your rights and gives the insurer a chance to help you.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I repair the damage before the insurer inspects it?',
        a: 'Make only emergency repairs that prevent further damage, and keep the receipts. Check with the insurer before doing anything more, so you do not lose cover.',
      },
      {
        q: 'What if I cannot find the original receipt?',
        a: 'Use other proof, such as bank statements, order confirmations, photos, or a written statement. Explain the gap honestly in your claim.',
      },
      {
        q: 'How long should I keep claim records?',
        a: 'Keep them until the claim is closed and for a reasonable period afterward, since disputes can arise later. Check the retention advice for your country.',
      },
      {
        q: 'Should I accept the first offer?',
        a: 'Not without checking. Compare it with your evidence and the policy terms. You can ask the insurer to explain the calculation and submit additional documents.',
      },
    ],
  },
  {
    id: 'review-hospital-bill-errors',
    title: 'Hospital bills: how to check for errors before you pay',
    summary: 'How to request an itemised bill, spot common billing mistakes, and dispute charges with the hospital and your insurer before you pay.',
    category: 'claims',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why bills contain mistakes',
        paragraphs: [
          'Hospital bills are long, technical, and built from many systems: admission, lab work, pharmacy, imaging, surgery, and staff time. Errors are common. Duplicate charges, services that were never performed, wrong quantities, and charges for the wrong patient can all appear. Checking the bill is not an accusation. It is a normal part of managing care costs.',
          'The earlier you check, the easier corrections are. Many providers will fix obvious errors quickly if you ask clearly and provide evidence.',
        ],
      },
      {
        heading: 'Ask for an itemised bill',
        paragraphs: [
          'A summary bill shows totals only. Request an itemised statement that lists each service, medication, supply, date, and code. Ask for it in writing if you can. Check that the admission and discharge dates are correct, and that the services match what you actually received.',
          'If you received care from several doctors, you may get separate bills. Compare them with the hospital bill so that a single procedure is not charged twice.',
        ],
      },
      {
        heading: 'Compare the bill with your records',
        paragraphs: [
          'Use your discharge summary, appointment notes, medication list, and any insurer explanation of benefits. Look for items you do not recognise, services you did not receive, medicines you were not given, and room charges that do not match your stay. Pay attention to duplicate lines on the same day.',
          'Also check whether the insurer has already processed the bill. The explanation of benefits should match the provider’s charges, the amount the insurer covered, and what you owe. If the numbers do not reconcile, ask both parties to explain.',
        ],
      },
      {
        heading: 'Dispute errors in writing',
        paragraphs: [
          'Contact the billing department first and explain the specific line you believe is wrong. Include the date, the item, and the amount. Send a written dispute with copies of supporting documents, and keep a copy for your records. Ask for a corrected itemised bill once the review is complete.',
          'If the provider does not respond, contact your insurer and ask them to review the claim. Many countries also have patient advocates, billing ombudsmen, or consumer agencies that can help if the matter is not resolved.',
        ],
      },
      {
        heading: 'Pay what is correct, and set up a plan if needed',
        paragraphs: [
          'You can pay the undisputed portion while the dispute is open, if the provider allows it, so that your account stays in good standing. Ask in writing for a hold on collections while the review is underway. If the total is large, ask about instalments or hardship assistance.',
          'Once the bill is settled, keep the final statement and any correspondence. If a collection notice later appears for an amount you already resolved, you will have the proof you need to correct your credit record.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I ask for an itemised bill after I have paid?',
        a: 'Yes. You can usually request one at any time. It helps if you find a problem later, and it is useful for insurance and tax records.',
      },
      {
        q: 'What is a common mistake on hospital bills?',
        a: 'Duplicate charges for the same test or supply, and services listed on a date you were not in the hospital, are among the most common issues.',
      },
      {
        q: 'Will disputing a bill affect my care?',
        a: 'It should not. Providers generally cannot refuse necessary treatment because of a billing dispute, though rules vary by country. Ask the provider to confirm this in writing if you are worried.',
      },
      {
        q: 'Do I need a lawyer to dispute a bill?',
        a: 'Often not for simple errors. For large amounts, repeated refusals, or legal collection action, seek advice from a consumer or patient rights organisation or a qualified professional.',
      },
    ],
  },
  // @@more
];
