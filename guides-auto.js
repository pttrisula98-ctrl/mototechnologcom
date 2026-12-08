// Auto insurance articles.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const AUTO_GUIDES = [
  {
    id: 'auto-premium-savings',
    title: 'Lower car insurance premiums without dropping essential coverage',
    summary: 'A practical, step-by-step method to reduce car insurance costs while keeping the protection you actually need, with comparison tips and common traps.',
    category: 'auto',
    minutes: 10,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Start by understanding what you are paying for',
        paragraphs: [
          'A car insurance premium is built from several parts: the coverage types you choose, the limits on each, the deductible you accept, and a set of risk factors about you and your vehicle. Before you change anything, open your current policy and list each coverage line with its limit and deductible. Many people cannot describe their own policy, which makes it hard to know what to cut.',
          'Divide coverage into two groups. Liability cover protects other people if you cause an accident, and in most places it is legally required. Physical damage cover, such as collision and comprehensive, pays for repairs to your own vehicle. The right cuts are different for each group, and dropping liability to save money is one of the most dangerous mistakes a driver can make.',
        ],
      },
      {
        heading: 'Raise the deductible carefully',
        paragraphs: [
          'The deductible is the amount you pay before the insurer contributes to a physical damage claim. Raising it from a low figure to a higher one usually lowers the premium. The saving depends on the insurer and your driving record, but the principle is simple: you accept more of the small costs in exchange for lower regular payments.',
          'Only raise the deductible to an amount you could pay tomorrow without borrowing. Put the difference between the old and new deductible into a savings fund. If you have to claim, the fund covers the gap, and if you never claim, you keep the savings.',
        ],
      },
      {
        heading: 'Review the vehicle and the coverage for its value',
        paragraphs: [
          'Collision and comprehensive cover are most valuable when the car is worth more than the cost of insuring it. For an older car with a low market value, the premium for physical damage may exceed what the insurer would pay after the deductible. Check the vehicle’s current value, then compare the annual premium for physical damage cover with that value.',
          'If the car is worth less than the yearly cost of cover, consider dropping the physical damage element and keeping liability. Make the decision based on your savings: can you replace the vehicle if it is written off? If not, keep cover even when it feels expensive.',
        ],
      },
      {
        heading: 'Use discounts you may not know about',
        paragraphs: [
          'Ask every insurer for a full list of discounts. Common examples include a safe driving record, a claim-free history, bundling home and auto policies, having an anti-theft device, completing a defensive driving course, or driving fewer annual miles. Some discounts require proof, so keep documents ready.',
          'Ask whether your occupation, memberships, or employer have partner rates. Check whether you qualify for a low-mileage option if you work from home or drive rarely. Each discount is small on its own, but together they can change the final number meaningfully.',
        ],
      },
      {
        heading: 'Compare the market the right way',
        paragraphs: [
          'Get quotes from at least three insurers using the same coverage limits and deductible. If the quotes differ, check that the policies cover the same things. A cheaper quote with lower liability limits or a higher excess is not a like-for-like saving.',
          'Shop around every year or after a major change, such as moving to a new postcode, adding a young driver, or buying a different vehicle. Do not switch the day before the current policy expires without confirming that the new one is active. A gap in cover can be expensive and can affect future premiums.',
        ],
      },
      {
        heading: 'Protect your rating over time',
        paragraphs: [
          'Your premium often depends on your claims history and driving record. Small claims can increase premiums for several years, so consider whether a minor repair is worth reporting, particularly if the repair cost is close to your deductible. Paying a small repair yourself is sometimes cheaper over the long run.',
          'Keep your vehicle maintained, avoid traffic violations, and update the insurer if your details change. Misstated information, such as an incorrect address or annual mileage, can lead to a rejected claim, which is a much bigger problem than a slightly higher premium.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it safe to drop collision cover on an old car?',
        a: 'It can be, if the car’s value is low and you can afford to replace it. Keep liability cover in all cases, because it protects other people and is often required by law.',
      },
      {
        q: 'Will shopping around affect my no-claims discount?',
        a: 'Comparing quotes does not usually affect your record. Switching insurers may or may not carry over discounts, so confirm the terms before you change.',
      },
      {
        q: 'Do I have to tell my insurer about a change in mileage?',
        a: 'Yes, if your policy depends on annual mileage. Declare changes promptly, because undisclosed differences can affect claims and renewal terms.',
      },
      {
        q: 'Is the cheapest policy always the best value?',
        a: 'No. Compare coverage limits, deductibles, exclusions, and claims service. A slightly higher premium with better cover and a reliable claims process can be the better value.',
      },
    ],
  },
];
