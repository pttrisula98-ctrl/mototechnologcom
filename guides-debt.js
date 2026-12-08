// Debt and borrowing articles.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const DEBT_GUIDES = [
  {
    id: 'debt-snowball-vs-avalanche',
    title: 'Debt snowball vs debt avalanche: which payoff method fits you',
    summary: 'Compare the two most common debt payoff methods with a worked example, and learn how to choose the one you will actually stick with.',
    category: 'debt',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Two methods, one goal',
        paragraphs: [
          'Both debt snowball and debt avalanche follow the same structure. You pay the minimum on every debt, then send all extra money to one target debt until it is gone. When that debt is cleared, you roll its payment into the next target. The difference is how the target is chosen.',
          'The snowball method targets the smallest balance first, regardless of interest rate. The avalanche method targets the highest interest rate first. Mathematically, the avalanche usually costs less in total interest. Psychologically, the snowball often keeps people motivated because they finish debts sooner.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Imagine three debts: a credit card with a balance of 1,200 at 24 percent, a personal loan of 4,000 at 11 percent, and a store card of 600 at 29 percent. Minimum payments total 200 per month, and you can afford 300 extra, for 500 in total.',
          'With the snowball, you would clear the 600 store card first, then the 1,200 card, then the loan. With the avalanche, you would clear the 600 store card first because it has the highest rate, then the 1,200 card at 24 percent, then the loan. In this example the two orders are similar, which is common. The bigger difference appears when a small debt has a low rate and a large debt has a high rate.',
        ],
      },
      {
        heading: 'When the avalanche wins',
        paragraphs: [
          'If you have a high-rate debt that is large, the avalanche can save a meaningful amount. Interest that compounds on a big balance adds up quickly. If you are disciplined and the savings are significant, this method is efficient.',
          'Run the numbers with a simple calculator or spreadsheet. Estimate total interest under both methods. If the difference is small, choose the method that keeps you going. If the difference is large, the avalanche may be worth the slower early wins.',
        ],
      },
      {
        heading: 'When the snowball wins',
        paragraphs: [
          'If you have several small debts, or if you have struggled to stay consistent before, the snowball can be the better choice. Closing an account removes a monthly bill and a reminder. That sense of progress often matters more than an optimal interest calculation.',
          'The snowball also simplifies your life. Fewer accounts mean fewer due dates and fewer chances to miss a payment. Missed payments can damage your credit and add fees, which cancels out interest savings.',
        ],
      },
      {
        heading: 'Make either method work',
        paragraphs: [
          'Put every debt on a list with its balance, rate, and minimum payment. Set automatic minimum payments so nothing is missed. Choose one target and direct all extra money there. Celebrate when a debt closes, and keep the minimum payments on the others.',
          'If your income rises, increase the extra payment rather than letting spending rise to match. Consider negotiating lower rates with the lender, or consolidating high-rate balances if the new terms are clearly cheaper and you will not run up the old cards again.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which method saves more money?',
        a: 'The avalanche usually saves more interest because it targets the highest rates first. The actual difference depends on your balances and rates, so calculate it.',
      },
      {
        q: 'Should I close the card after I pay it off?',
        a: 'Closing a card can reduce your available credit and affect your credit score. Many people keep the account open with no balance, unless there is an annual fee or a risk of overspending.',
      },
      {
        q: 'What if I have a debt with a very low rate?',
        a: 'Pay the minimum on low-rate debt, unless it is the only debt you have. Put extra money toward higher-rate balances first, because they cost more over time.',
      },
      {
        q: 'Can I use both methods?',
        a: 'Yes. Some people start with the snowball to build momentum, then switch to the avalanche once they are confident. Choose the approach that keeps the plan moving.',
      },
    ],
  },
  {
    id: 'credit-card-minimum-payment-trap',
    title: 'Why paying only the minimum on a credit card costs so much',
    summary: 'How minimum payments are calculated, why they keep balances alive for years, and a practical plan to escape the cycle without panic.',
    category: 'debt',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'How the minimum payment is calculated',
        paragraphs: [
          'A card’s minimum payment is usually a small percentage of the outstanding balance, often around one to three percent, plus interest and fees for that month. Some issuers use a fixed minimum floor. The formula is designed to keep the account in good standing, not to pay off the debt efficiently.',
          'Because the minimum is tied to the balance, it falls as you pay down debt, which can make the bill feel manageable. That is precisely the trap. The smaller the payment, the longer the debt lasts.',
        ],
      },
      {
        heading: 'What the numbers look like over time',
        paragraphs: [
          'Consider a balance of 3,000 at an annual rate of 24 percent, with no new purchases. If you pay only the minimum each month, it can take many years to clear the balance, and the total interest can end up equal to or greater than the original amount borrowed. The exact result depends on the formula your issuer uses, so check the disclosure on your statement.',
          'Now compare that with a fixed payment of 150 per month. The balance clears in a fraction of the time, and total interest falls sharply. The difference is not a trick. It is simply how interest compounds when less principal is repaid each cycle.',
        ],
      },
      {
        heading: 'Why the trap is easy to fall into',
        paragraphs: [
          'Minimum payments are often the first option shown on a statement, and the due date reminder rarely explains the long-term cost. Many people pay the minimum during a tight month and then forget to increase the payment later. Each new purchase adds to the balance, so progress stalls.',
          'Retail cards and promotional offers can add further pressure. A deferred interest promotion, for example, may charge interest retroactively if the full balance is not paid before the deadline. Read the terms carefully before using any promotion.',
        ],
      },
      {
        heading: 'Break out of the cycle',
        paragraphs: [
          'Stop adding new charges to the card while you pay it down. If that is hard, remove the card from saved online payment details or switch to a debit method for everyday spending. Then set a fixed payment that is higher than the minimum. Even an extra 20 or 50 per month makes a visible difference.',
          'Ask the issuer about a lower interest rate. Some issuers grant reductions to customers with a good payment history. If you have several cards, compare balance transfer offers carefully, including the fee and the date when the promotional rate ends.',
        ],
      },
      {
        heading: 'Protect yourself while you pay it down',
        paragraphs: [
          'Keep at least the minimum payment on time, every month, because a late payment can trigger a penalty rate and damage your credit history. If money is tight, call the issuer before you miss a payment. Many offer temporary hardship programs with reduced payments or lower rates.',
          'Build a small emergency fund alongside debt repayment, so a surprise bill does not go back on the card. Without that buffer, progress often reverses.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it bad to pay only the minimum once in a while?',
        a: 'It is not ideal but it is safer than missing a payment. Pay more as soon as you can, and avoid making the minimum your long-term plan.',
      },
      {
        q: 'Does paying more than the minimum hurt my credit?',
        a: 'No. Paying more usually helps by lowering your credit utilization, which is one of the factors in many credit scores.',
      },
      {
        q: 'What is a hardship program?',
        a: 'It is a temporary arrangement offered by some issuers, such as reduced payments or lower rates, for customers facing financial difficulty. Ask the issuer directly and get the terms in writing.',
      },
      {
        q: 'Should I take a personal loan to pay off the card?',
        a: 'It can make sense if the loan rate and fees are clearly lower and you will not run the card up again. Compare the total cost, not just the monthly payment.',
      },
    ],
  },
  {
    id: 'credit-life-payment-protection',
    title: 'Credit life and payment protection: read before you sign',
    summary: 'What credit life and payment protection products cover, what they usually cost, and the questions to ask before adding them to a loan.',
    category: 'debt',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What these products are',
        paragraphs: [
          'Credit life insurance pays off some or all of a loan if the borrower dies. Payment protection insurance, sometimes called credit disability or loan protection, can make loan payments if the borrower becomes unable to work because of illness, injury, or unemployment, depending on the policy. They are usually sold alongside loans, credit cards, or mortgages.',
          'They are not the same as standard life or disability insurance. The benefit goes to the lender, and it is tied to one debt. As the loan balance falls, the coverage may fall too, while the premium may stay the same or be added to the loan.',
        ],
      },
      {
        heading: 'Why they are often expensive',
        paragraphs: [
          'Single-premium policies are often added to the loan amount at closing. That means you pay interest on the premium for the full life of the loan. Monthly premium versions are also common. Either way, the cost can be high relative to what the product delivers.',
          'Because the product is offered at the point of sale, the price is rarely compared with alternatives. In many cases, a standard term life policy or an existing employer benefit can give broader protection at a lower cost.',
        ],
      },
      {
        heading: 'Questions to ask before you sign',
        paragraphs: [
          'Ask whether the product is optional, and whether declining it affects the loan rate or approval. Request the total premium, the monthly cost, and the total interest you would pay on the premium if it is financed. Ask what exclusions apply, such as pre-existing conditions, waiting periods, or limits on unemployment cover.',
          'Find out how the benefit is paid, whether it goes to the lender or to your estate, and how claims are handled. Ask for the policy document, not just a summary, and read the definitions of disability and unemployment carefully.',
        ],
      },
      {
        heading: 'Compare before you decide',
        paragraphs: [
          'Check whether you already have life or disability cover through work or an existing policy. If you do, the add-on may duplicate protection you are paying for elsewhere. If you need protection, compare a standalone policy with a level death benefit, which often costs less per unit of coverage.',
          'You have the right to decline optional add-ons in most markets, and you can usually cancel a financed policy within a set period. Check your local cancellation rules and keep copies of every document you sign.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is credit life insurance required to get a loan?',
        a: 'In most cases it is optional. Lenders must disclose whether it is required. If it is presented as required, ask for that in writing.',
      },
      {
        q: 'Will the policy pay off my loan if I lose my job?',
        a: 'Only if the policy includes unemployment cover and you meet its conditions. Many policies have waiting periods and limits, so read the terms.',
      },
      {
        q: 'Can I cancel and get a refund?',
        a: 'Many policies allow a refund of unused premium if cancelled early, but rules vary. Ask the lender and insurer how the refund is calculated.',
      },
      {
        q: 'What is a better alternative?',
        a: 'A standard term life or disability policy, bought separately, often gives more flexibility and better value. Compare quotes before accepting an add-on at the lender’s desk.',
      },
    ],
  },
  {
    id: 'family-loan-written-agreement',
    title: 'Lending money to family or friends without losing the relationship',
    summary: 'How to set terms in writing, handle repayment gently, and protect the relationship when you lend or borrow money from people you know.',
    category: 'debt',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why informal loans cause trouble',
        paragraphs: [
          'Most conflicts over money between relatives or friends start with unclear expectations. One person assumes the money is a gift, the other assumes it must be repaid. Neither says so out loud, and months later the silence turns into resentment.',
          'A short written agreement does not mean distrust. It means both people know what was agreed, which protects the relationship better than memory does.',
        ],
      },
      {
        heading: 'Write down the essentials',
        paragraphs: [
          'Record the amount, the date it was given, the purpose if relevant, and whether it is a loan or a gift. For a loan, state the repayment schedule, the amount of each payment, the start date, and what happens if a payment is late. Include whether any interest applies. Interest-free loans are common among family, but tax authorities in some countries may treat them differently, so check local rules.',
          'Both people should sign and date the document, and each should keep a copy. A simple one-page note is enough for most situations. For larger sums or property, speak with a lawyer about a formal agreement.',
        ],
      },
      {
        heading: 'Decide what happens if things change',
        paragraphs: [
          'Life changes. Build in a plan for job loss, illness, or a request to pause payments. Agree how changes are communicated and how a revised schedule will be recorded. A calm conversation at the start is far easier than an argument at the end.',
          'Decide in advance whether the lender will forgive part of the debt in special circumstances. It is fine to say no, but it is kinder to be clear than to leave the other person guessing.',
        ],
      },
      {
        heading: 'Keep the relationship at the centre',
        paragraphs: [
          'If you are lending, only lend an amount you could afford to lose without damaging your own finances. That protects you from feeling bitter if repayment is slow. If you are borrowing, pay on time and communicate early if you are struggling.',
          'Keep records of payments, even small ones, and send a brief receipt or confirmation. Regular, friendly check-ins prevent small delays from becoming big issues. When the loan is repaid, mark it as closed in writing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a lawyer for a small loan?',
        a: 'Usually not. A clear written note signed by both parties is often enough for small amounts. For larger sums, professional advice is wise.',
      },
      {
        q: 'What if the borrower stops replying?',
        a: 'Send a polite written reminder with the balance and the agreed schedule. If there is still no response, consider mediation or legal advice, depending on the amount.',
      },
      {
        q: 'Should I charge interest?',
        a: 'That is a personal choice, but interest can affect taxes and may need to be documented. Check local rules before deciding.',
      },
      {
        q: 'Is it okay to say no to a family loan request?',
        a: 'Yes. Saying no kindly, without a long explanation, is a legitimate boundary. You can offer other help, such as time or advice, if that suits you.',
      },
    ],
  },
  {
    id: 'build-credit-thin-file',
    title: 'Building credit from a thin file, one low-risk step at a time',
    summary: 'How people with little or no credit history can establish a score safely, using secured cards, credit-builder loans, and regular on-time payments.',
    category: 'debt',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What a thin credit file means',
        paragraphs: [
          'A thin file is a credit report with few accounts or a short history. Students, new arrivals in a country, young adults, and people who have always paid in cash often have one. Lenders have little information to judge risk, so they may decline applications or offer expensive terms.',
          'The good news is that a thin file is a starting point, not a verdict. A few well-managed accounts over time can build a useful history.',
        ],
      },
      {
        heading: 'Start with low-risk tools',
        paragraphs: [
          'A secured credit card requires a deposit that becomes your credit limit. Used responsibly, it reports payments to credit bureaus and can lead to an unsecured card later. A credit-builder loan works differently: the lender holds the loan amount in an account while you make payments, and you receive the funds at the end.',
          'Some utilities, phone providers, and rent reporting services can also add positive payment history. Check whether they report to the bureaus before relying on them.',
        ],
      },
      {
        heading: 'Use credit lightly and pay in full',
        paragraphs: [
          'Use a small part of your limit, often under 30 percent and ideally under 10 percent, for one or two regular purchases such as a streaming subscription or fuel. Pay the full statement balance on time every month. Interest is avoided and the history grows.',
          'Set up automatic payments for at least the minimum, then check the account each month to confirm the full balance was paid. Automation prevents missed payments, which are the most damaging events on a credit report.',
        ],
      },
      {
        heading: 'Be patient and check your report',
        paragraphs: [
          'Credit scores need time, often several months of activity before they appear. Avoid opening many accounts at once, because each application can create a hard inquiry and lower the score temporarily.',
          'Get free copies of your credit reports where your country allows it, and check for errors such as accounts that are not yours. Dispute mistakes in writing. After six to twelve months of consistent behaviour, you can ask about upgrades or higher limits.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will a secured card hurt my chances later?',
        a: 'No, as long as you use it responsibly. Many people graduate to an unsecured card after a year or two of on-time payments.',
      },
      {
        q: 'Do I need debt to build credit?',
        a: 'You do not need to carry a balance. Paying the statement in full keeps the history active without paying interest.',
      },
      {
        q: 'How long until I have a score?',
        a: 'It varies by country and bureau. Often a few months of reported activity is needed before a score can be calculated.',
      },
      {
        q: 'Should I close the card when I no longer need it?',
        a: 'Not usually. Old, well-managed accounts help your history. Keep it open unless it charges a fee you do not want to pay.',
      },
    ],
  },
  // @@more
];
