// Health insurance articles.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const HEALTH_GUIDES = [
  {
    id: 'health-premium-vs-out-of-pocket',
    title: 'Health plans: balance the monthly premium against out-of-pocket costs',
    summary: 'How to compare health plans by total expected yearly cost, not just the premium, using deductibles, coinsurance, and the out-of-pocket maximum.',
    category: 'health',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'The premium is only the entry fee',
        paragraphs: [
          'A health plan’s premium is the amount you pay to keep coverage active, usually every month. It is easy to compare, which is why many people choose the cheapest premium. But the premium is only one part of what you will spend. When you use care, deductibles, copayments, and coinsurance decide how much you pay on top.',
          'A low-premium plan with a high deductible can cost more than a higher-premium plan if you need regular care. A plan with a high premium and low cost-sharing can be a better deal for families or people with ongoing treatment. The right choice depends on how much care you expect to use.',
        ],
      },
      {
        heading: 'Learn the cost-sharing terms',
        paragraphs: [
          'The deductible is the amount you pay for covered services before the insurer starts sharing costs, though some services may be covered before the deductible is met. A copayment is a fixed fee for a specific service, such as a doctor visit or prescription. Coinsurance is a percentage you pay after the deductible, for example 20 percent of a hospital bill.',
          'The out-of-pocket maximum is the most you will pay for covered care in a plan year. Once you reach it, the insurer covers the rest of covered costs. This figure is one of the most important numbers in the plan, because it caps your worst case.',
        ],
      },
      {
        heading: 'Estimate your yearly cost for two scenarios',
        paragraphs: [
          'Compare plans using two scenarios. In a light-use year, assume a few routine visits and prescriptions. In a heavy-use year, assume a hospital stay or a major treatment. For each plan, add the premiums for twelve months to the cost-sharing you would pay in each scenario.',
          'Suppose Plan A has a monthly premium of 150 and an out-of-pocket maximum of 4,000, while Plan B has a premium of 400 and a maximum of 1,500. In a light year, Plan A might cost around 2,000 total, and Plan B around 4,800. In a heavy year, Plan A might reach 5,800, while Plan B reaches 6,300. The cheaper premium is not always the lower total, and the answer changes with your health needs.',
        ],
      },
      {
        heading: 'Check the network and prescriptions',
        paragraphs: [
          'Lower-cost plans often use narrower networks. Confirm that your preferred doctors, hospitals, and clinics are in network before you enrol. Ask about referral rules and whether specialists require approval.',
          'Look up your regular medications on the plan’s formulary, which lists covered drugs and their tiers. A medicine that moves to a higher tier can add significant cost, even under an otherwise good plan. Ask the provider to check your exact prescriptions, not just general coverage.',
        ],
      },
      {
        heading: 'Use a simple decision process',
        paragraphs: [
          'Start with your budget for the year, including premiums and a realistic cost-sharing amount. Remove plans that exceed the budget in a heavy-use year, because surprises are the most harmful. Then compare networks and medication coverage among the remaining options.',
          'If you have a health savings account or similar tax-advantaged option available where you live, factor in how it changes the true cost. Write down your choice and the reasons, so next year’s review starts from a clear baseline.',
        ],
      },
    ],
    faq: [
      {
        q: 'Should I always choose the plan with the lowest premium?',
        a: 'Not always. Estimate total yearly cost under light and heavy use. The lowest premium can produce the highest total if your care needs are regular.',
      },
      {
        q: 'What is the difference between a copay and coinsurance?',
        a: 'A copay is a fixed fee for a service. Coinsurance is a percentage of the cost. Plans often use both for different services.',
      },
      {
        q: 'Does the out-of-pocket maximum include premiums?',
        a: 'Usually not. The maximum applies to covered care cost-sharing. Premiums are a separate yearly cost you should add to your total.',
      },
      {
        q: 'When can I change my plan?',
        a: 'Rules vary by country and employer. Many systems allow changes during a set enrolment window, and some allow changes after a major life event. Check the rules before you need to switch.',
      },
    ],
  },
  {
    id: 'dental-vision-insurance-break-even',
    title: 'Dental and vision insurance: when it actually pays off',
    summary: 'A break-even method for deciding whether dental or vision cover is worth its premium, with worked examples and a checklist of hidden limits.',
    category: 'health',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why these plans confuse people',
        paragraphs: [
          'Dental and vision plans are often sold as cheap add-ons, but their structure is different from major medical insurance. Many pay a fixed amount for routine care, cap total benefits each year, and apply waiting periods to major procedures. The headline value can look generous while the net value for a typical year is modest.',
          'The best way to judge them is with a break-even calculation. Estimate what you would spend out of pocket without the plan, then compare that with the total premium and expected cost-sharing with the plan.',
        ],
      },
      {
        heading: 'Calculate your break-even point',
        paragraphs: [
          'Start with the annual premium. Add any deductible you would pay before benefits begin. Then estimate the share of costs you would pay after the plan starts covering care. This gives your expected yearly cost with insurance.',
          'Now estimate your cost without insurance for the same services. Routine cleanings, exams, and basic vision tests are often low cost, but fillings, crowns, glasses, and contact lenses can add up. If your expected cost without insurance is lower than the plan’s yearly cost, you are paying for protection you do not need.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Suppose a dental plan costs 360 per year, has a 50 deductible, and pays 80 percent of basic work up to a 1,000 annual maximum. Your routine cleaning and two checkups cost 240 without insurance. Under the plan, you would pay the premium plus your share, which may end up above 240 once you include the premium. In that case, the plan is only worthwhile if you expect a major procedure that exceeds the premium.',
          'If you plan a crown costing 1,200, the plan might pay up to the maximum, leaving you with a significant saving. The question is whether you are likely to need that treatment within the coverage period, and whether waiting periods apply.',
        ],
      },
      {
        heading: 'Watch for hidden limits',
        paragraphs: [
          'Check waiting periods for major services, annual maximums, frequency limits for cleanings and eye exams, and whether there is a network requirement. Some plans reduce payments for out-of-network providers, which can erase the value of the coverage if your dentist or optometrist is not in the network.',
          'Vision plans often cover a set allowance for frames or contact lenses, not the full price. Compare the allowance with the real price of the items you want. Ask whether unused benefits roll over. Read the plan summary and the exclusions list before you buy.',
        ],
      },
      {
        heading: 'Decide with clear rules',
        paragraphs: [
          'Choose coverage if your expected costs are clearly above the premium, or if you have a known need, such as ongoing orthodontic treatment or a prescription that requires regular lenses. Skip it if your routine costs are low and no major work is planned, and set aside the premium in a savings fund instead.',
          'Review the choice each year. Your needs change with age, dental work, and eyesight. A plan that made sense last year may not make sense this year.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is dental insurance worth it for healthy people with no fillings?',
        a: 'Often not, unless the plan is very cheap or you expect major work. Routine care may cost less than the premium. Run the break-even calculation first.',
      },
      {
        q: 'What is an annual maximum?',
        a: 'It is the most the plan will pay in a year. Once you reach it, you pay the full cost of further care until the next plan year.',
      },
      {
        q: 'Do vision plans cover eye exams and glasses?',
        a: 'Many do, but benefits vary. Check whether exams, frames, lenses, and contact lenses are covered and how often you can use each benefit.',
      },
      {
        q: 'Should I buy coverage during a waiting period?',
        a: 'Be cautious. Waiting periods exist to prevent people from buying cover only after a costly treatment is needed. Ask whether treatment already planned would be excluded.',
      },
    ],
  },
  {
    id: 'pet-insurance-waiting-periods-limits',
    title: 'Pet insurance: waiting periods, annual limits, and real costs',
    summary: 'What pet insurance really covers, how waiting periods and annual limits change the value, and how to compare premiums with typical vet bills.',
    category: 'health',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What pet insurance is designed to do',
        paragraphs: [
          'Pet insurance helps pay for unexpected veterinary care, such as accidents, infections, and some illnesses. It does not usually cover routine care like vaccinations or flea treatment unless you buy a separate wellness add-on. The value of the policy depends on how expensive emergency care is where you live and how likely your pet is to need it.',
          'Most people think of pet insurance as protection against a large bill, not as a way to save money on every visit. Treat it as one part of a plan that also includes an emergency savings buffer.',
        ],
      },
      {
        heading: 'Understand waiting periods',
        paragraphs: [
          'Most policies have a waiting period before accident coverage starts, and a longer one before illness coverage starts. Waiting periods exist so that owners cannot buy a policy only after a known problem appears. During this time, a condition that begins may not be covered at all.',
          'If you are adopting or buying a young pet, enrol early so that waiting periods pass before a problem appears. Ask how the policy defines a pre-existing condition and whether conditions that recur or flare up later are excluded.',
        ],
      },
      {
        heading: 'Compare annual limits and reimbursement',
        paragraphs: [
          'Policies differ in how they pay. Some have an annual limit, which is the maximum paid per year, while others offer unlimited payouts per condition. Some reimburse a percentage of the bill, commonly 70 to 90 percent, after a deductible. Others pay a fixed schedule amount for procedures.',
          'A low premium with a low annual limit may leave you exposed to a serious surgery or long-term treatment. Calculate the worst realistic case for your pet’s breed and age, then check whether the policy’s limit covers it with room to spare.',
        ],
      },
      {
        heading: 'Compare premiums with typical costs',
        paragraphs: [
          'Premiums often rise with age, and some insurers raise rates each year. Ask whether the policy is lifetime cover with stable premiums, or whether it resets at each renewal. Add up the premium for several years and compare it with a realistic number of claims.',
          'Suppose a policy costs 40 per month and you expect one moderate claim every few years. A single emergency visit with imaging and treatment might cost several hundred. Whether the policy pays off depends on your costs, your savings, and your comfort with risk. Some owners prefer to self-insure by saving a fixed monthly amount into a dedicated fund.',
        ],
      },
      {
        heading: 'Read the exclusions before you enrol',
        paragraphs: [
          'Check exclusions for hereditary conditions, breed-specific problems, dental disease, behavioural treatment, and pre-existing issues. Some policies exclude entire body systems after a claim. Read the policy document, not just the sales summary, and ask the insurer to explain any term you do not understand.',
          'Keep veterinary records up to date and keep receipts. Claims are often delayed or declined because records are incomplete. Submit claims promptly, following the insurer’s steps.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does pet insurance cover vaccinations?',
        a: 'Usually not in the basic policy. Wellness plans can be added separately. Compare their cost with what you would pay yourself.',
      },
      {
        q: 'Is it better to buy pet insurance when the pet is young?',
        a: 'Often yes. Premiums are usually lower, and waiting periods pass before an issue develops. Lifetime cover may become more expensive with age.',
      },
      {
        q: 'What is a pre-existing condition for a pet?',
        a: 'It is a condition that appeared or showed symptoms before the policy started or before the waiting period ended. Definitions vary, so read the policy wording.',
      },
      {
        q: 'Can I self-insure instead?',
        a: 'Yes, if you save a fixed amount each month and can cover a major bill when it arrives. Many owners combine a modest savings fund with a policy for catastrophic cover.',
      },
    ],
  },
  {
    id: 'pre-existing-conditions-disclosure',
    title: 'Pre-existing conditions: how to disclose them without losing cover',
    summary: 'A clear guide to disclosure on insurance applications, the difference between honest answers and mistakes, and how to protect yourself from future claim disputes.',
    category: 'health',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What insurers mean by a pre-existing condition',
        paragraphs: [
          'A pre-existing condition is a health problem you had before the policy started, or before a specific coverage date. Insurers use the term in different ways. Some exclude any condition you have been diagnosed with or treated for. Others exclude only conditions that cause symptoms in a set look-back period.',
          'Because the definition varies, do not guess. Read the policy’s definition and the questions on the application. The exact wording controls what happens later.',
        ],
      },
      {
        heading: 'Why disclosure matters',
        paragraphs: [
          'Insurance relies on honest information. If you leave out a relevant condition, an insurer may later refuse a claim or cancel the policy, especially if the omitted condition is connected to the claim. In many systems, there is a legal duty to disclose material facts. Failing to do so can be treated as misrepresentation.',
          'Honest disclosure does not always mean higher premiums or exclusion. Some insurers will cover a condition with a surcharge, a limited benefit, or a waiting period. Others may decline the application entirely, in which case you can ask about alternatives.',
        ],
      },
      {
        heading: 'Prepare before you apply',
        paragraphs: [
          'Gather your medical history: diagnoses, dates, medications, specialist visits, and test results for the last several years. Keep a copy of prescriptions and discharge summaries. If you are unsure about a diagnosis, ask your doctor to confirm it in writing before you apply.',
          'Write a short list of every condition and treatment, even minor ones you think are unimportant. Insurers often ask broad questions, and a clear list helps you answer accurately without rushing.',
        ],
      },
      {
        heading: 'Answer honestly and keep proof',
        paragraphs: [
          'When a question is unclear, ask the insurer or broker to explain it before you answer. Do not guess at dates or symptoms. If you are not sure whether something counts, disclose it with a brief note. Clarity protects you more than silence.',
          'Save a copy of the completed application and any correspondence. If the insurer adds an exclusion, ask for it in writing, and check whether you can appeal or change the terms.',
        ],
      },
      {
        heading: 'If a claim is questioned',
        paragraphs: [
          'When an insurer questions a claim, ask for the specific reason in writing. Compare it against your application and the policy wording. Provide medical records that show the timeline. Many disputes are resolved by clarifying dates and symptoms rather than through formal action.',
          'If the dispute is not resolved, most markets offer an internal complaints process and an independent ombudsman or regulator. Keep your records organised, and consider professional advice for large claims.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I have to disclose a condition that is well controlled?',
        a: 'Often yes, if the application asks about it. Well-controlled conditions may still be relevant. Disclose and let the insurer decide the terms.',
      },
      {
        q: 'What if I forgot to mention a condition?',
        a: 'Contact the insurer as soon as you remember, explain the situation, and ask how to correct the record. Early correction is much better than waiting for a claim.',
      },
      {
        q: 'Can an insurer refuse to cover me at all?',
        a: 'Yes, in some cases. Rules differ by country and by product. Ask about alternatives, such as a policy with a limited scope or a different provider.',
      },
      {
        q: 'Should I hire a broker?',
        a: 'A broker can help compare options and explain disclosure questions, but check how they are paid and whether they act for you or for the insurer.',
      },
    ],
  },
  // @@more
];
