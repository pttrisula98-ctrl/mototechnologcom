// Personal finance articles: budgeting and saving.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const FINANCE_GUIDES = [
  {
    id: 'zero-based-budget-step-by-step',
    title: 'Zero-based budgeting: give every dollar a job',
    summary: 'A practical method to plan each month so income minus planned spending and savings equals zero, with worked examples and a monthly routine.',
    category: 'budgeting',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What zero-based budgeting actually is',
        paragraphs: [
          'A zero-based budget assigns every unit of your take-home income to a job before the month begins. Rent, groceries, insurance premiums, debt payments, savings, and personal spending each receive a planned amount. When the plan is complete, income minus all planned amounts equals zero. Nothing is left floating without a purpose.',
          'The method is not mainly about spending less. It is about deciding where money goes before daily decisions make that choice for you. Many people who feel broke do not earn too little. Their money simply leaves through small unplanned gaps: a delivery order, a subscription renewal, a forgotten annual fee. A zero-based plan closes those gaps because each one must be named and funded.',
          'It also changes the question you ask at the checkout. Instead of asking whether you can afford something, you ask whether it fits the category it belongs to, and what you would need to move to make room for it. That shift is often the real benefit.',
        ],
      },
      {
        heading: 'Start with the numbers you already have',
        paragraphs: [
          'Gather the last two or three months of bank and card statements. Do not rely on memory. Most people underestimate food, transport, and small recurring charges by a wide margin. Add up what actually left your accounts in each category, then average the results. This gives you a realistic baseline rather than a hopeful one.',
          'Next, write your take-home pay for the month, meaning the amount that reaches your bank account after tax and any payroll deductions. If your income changes from month to month, use a conservative figure, such as the lowest month in the last six, and treat anything above it as a bonus to assign later. Budgeting against an optimistic income is the most common reason plans collapse by the third week.',
        ],
      },
      {
        heading: 'A worked example for one month',
        paragraphs: [
          'Imagine a take-home income of 3,000 per month. Fixed costs are rent at 1,000, utilities and internet at 160, phone at 45, car insurance at 110, a loan payment at 210, and a gym membership at 35. That totals 1,560. Variable costs are groceries at 420, fuel and transport at 180, medicine and personal care at 80, and dining out at 150. That totals 830. Together, planned spending is 2,390.',
          'The remaining 610 is not free money. Assign 300 to an emergency fund until it reaches your target, 200 to extra debt repayment on the highest-interest balance, and 60 to a sinking fund for annual costs such as car servicing or gifts. The last 50 becomes a buffer category for surprises. Every unit now has a job, and the total equals the income exactly.',
        ],
      },
      {
        heading: 'The weekly routine that keeps the plan alive',
        paragraphs: [
          'A budget that is never revisited becomes fiction within a month. Set a fixed weekly check, perhaps 15 minutes on the same day. Compare what you spent in each category against the plan, and write down the difference. You are not looking for guilt. You are looking for patterns, such as groceries always running 40 over on the weekend.',
          'When a category runs over, move money from another category instead of quietly overspending. This is the central habit of zero-based budgeting. You are not failing when a category runs high. You are being told that the plan needs a small adjustment. Adjust deliberately, then keep going.',
          'At the end of each month, look at what was left over in the buffer and where the plan was unrealistic. Update the next month accordingly. Most people need three to four cycles before the numbers feel accurate.',
        ],
      },
      {
        heading: 'Common mistakes to avoid',
        paragraphs: [
          'The first mistake is leaving out irregular costs. Car registration, annual insurance premiums, school fees, and holiday gifts appear once a year but are predictable. Divide them by twelve and assign the monthly amount, so they do not arrive as emergencies.',
          'The second mistake is setting categories so tight that the plan is impossible to follow. A budget that requires perfection will be abandoned. Include a modest amount for fun and social life. A plan you can keep for a year beats an ideal plan you drop after two weeks.',
          'The third mistake is treating savings as whatever is left over. Put savings near the top of the assignment list, not at the bottom. If you only save what remains, you will often save nothing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a special app to do zero-based budgeting?',
        a: 'No. A spreadsheet, a notebook, or a simple shared document works well. Apps can help with tracking, but the method depends on assigning every unit of income, not on the tool you use.',
      },
      {
        q: 'What if my income changes every month?',
        a: 'Budget against your lowest typical month. Assign any extra income to savings or debt once it arrives. This keeps your fixed commitments safe during slow months.',
      },
      {
        q: 'How is this different from the 50/30/20 rule?',
        a: 'The 50/30/20 rule sets broad percentages. Zero-based budgeting plans each category in detail. Many people start with 50/30/20 for direction, then switch to zero-based once they want more control.',
      },
      {
        q: 'What should I do if I am already in debt?',
        a: 'Include minimum payments as fixed costs first. Then assign a clear extra amount to debt. A separate article on debt payoff methods can help you choose the order of repayment.',
      },
    ],
  },
  {
    id: 'fifty-thirty-twenty-rule',
    title: 'The 50/30/20 rule and when to change it',
    summary: 'How the popular split works, where it breaks down in high-rent or high-debt situations, and how to adapt the percentages to your real life.',
    category: 'budgeting',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'The basic split',
        paragraphs: [
          'The 50/30/20 rule divides after-tax income into three broad groups. Up to half goes to needs, meaning things you must pay to live and work: housing, basic food, utilities, transport to work, minimum debt payments, and essential insurance. Up to 30 percent goes to wants, which are flexible choices such as dining out, streaming services, hobbies, and upgrades. At least 20 percent goes to savings and extra debt repayment.',
          'The appeal is simplicity. You do not need dozens of categories. You need to know roughly which bucket each expense belongs to and whether the totals look balanced. For someone new to budgeting, that clarity is often enough to start making better choices.',
        ],
      },
      {
        heading: 'Where the rule struggles',
        paragraphs: [
          'In many cities, housing alone can consume 40 percent or more of take-home pay. If your rent is that high, the needs bucket is already overloaded before groceries, transport, or insurance are counted. Forcing a strict 50 percent cap in that situation creates a plan that looks good on paper and fails in practice.',
          'People with high-interest debt face a similar problem. If minimum payments take 25 percent of income, the savings bucket may shrink to nothing. That does not mean you have failed. It means the percentages need to reflect the stage you are in, and debt reduction may deserve a larger slice for a while.',
          'Variable income also creates trouble. A freelancer or commission worker may have months where the split changes dramatically. The rule works best on a stable monthly figure, so calculate it on a conservative average rather than the best month.',
        ],
      },
      {
        heading: 'Adapting the percentages to your situation',
        paragraphs: [
          'Treat the 50/30/20 split as a starting point. A common adjustment is 60/20/20 for people in high-cost housing, where needs take more and wants are trimmed. Another is 40/20/40 for people with aggressive savings goals, such as buying a home in a few years or building a large emergency fund quickly.',
          'When you adjust, keep the spirit of the rule: essential costs should be clearly separated from discretionary spending, and some money should always move toward the future. The exact numbers matter less than the habit of checking the balance each month.',
        ],
      },
      {
        heading: 'How to test the rule with real numbers',
        paragraphs: [
          'Take last month’s statements and sort every payment into needs, wants, or savings and debt. Be honest about categories. Groceries are needs, but a premium grocery upgrade is partly a want. A gym membership might be a want even if you feel you need it for health.',
          'Add the totals and divide each by your take-home income. If needs are 58 percent and wants are 22 percent, savings are only 20 percent by default. That result tells you where the room is: needs may be a housing problem, not a spending problem, and the answer may be a plan to change housing costs over time rather than cutting coffee.',
        ],
      },
      {
        heading: 'Make the rule work for your goals',
        paragraphs: [
          'Once you know your starting point, set a target for the next six months. For example, move savings from 12 percent to 18 percent by reducing wants by four points and renegotiating one recurring bill. Small, measurable steps are easier to sustain than a sudden overhaul.',
          'Review the split every three to six months, or after any major change such as a new job, a move, a new child, or a new loan. The rule is a compass. Use it to check direction, but let your real circumstances set the route.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is 50/30/20 based on gross or net income?',
        a: 'Use net income, meaning what you actually receive after tax and payroll deductions. Budgeting from gross pay overstates what you can spend.',
      },
      {
        q: 'Should debt payments count as needs or savings?',
        a: 'Minimum payments are usually treated as needs. Extra payments above the minimum are often counted toward the savings and debt bucket, because they reduce future obligations.',
      },
      {
        q: 'What if my rent is more than 50 percent of my income?',
        a: 'Use a modified split such as 60/20/20 for a season, and focus on reducing wants and building savings from other areas. Long term, housing cost is usually the biggest lever.',
      },
      {
        q: 'Is it wrong to spend 30 percent on wants?',
        a: 'No. The percentage is a guide, not a moral rule. What matters is that wants are chosen on purpose and that savings still grow.',
      },
    ],
  },
  {
    id: 'track-spending-one-month',
    title: 'How to track spending for one month without an app',
    summary: 'A simple paper or spreadsheet method to see where money really goes, with categories, a weekly review, and a clear way to find your leaks.',
    category: 'budgeting',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why one month of tracking is worth the effort',
        paragraphs: [
          'Most people can estimate their income with reasonable accuracy, but their spending is a blur. A single month of honest tracking replaces guesses with facts. It shows which categories are larger than expected, which subscriptions quietly continue, and which habits cost more than the pleasure they bring.',
          'You do not need to track forever. The goal is one complete cycle that gives you a baseline. After that, you can budget with confidence or switch to a lighter method such as reviewing statements once a month.',
        ],
      },
      {
        heading: 'Set up a simple tracker',
        paragraphs: [
          'Create one table with the date, amount, category, and a short note for each transaction. Use eight to ten categories at most: housing, utilities, food at home, eating out, transport, health, insurance, debt payments, personal, and other. Too many categories make the habit tiring, and tiring habits are abandoned.',
          'Choose a single place to record everything. It can be a notebook kept in your wallet, a notes app, or a spreadsheet on your phone. The best tool is the one you will open on the day you spend money, not the one with the most features.',
        ],
      },
      {
        heading: 'Capture every payment, including the small ones',
        paragraphs: [
          'Record cash purchases immediately, even small ones like a coffee or a bus fare. Pull card and bank transactions from statements at the end of each week so nothing is missed. Include automatic payments and subscriptions, because they are the easiest to forget and the easiest to undervalue.',
          'Be careful with transfers between your own accounts. Moving money to savings is not spending, but moving money to pay a friend or family member should be recorded as a shared cost or a loan, which is covered in a separate guide on lending within families.',
        ],
      },
      {
        heading: 'Read the results without judgment',
        paragraphs: [
          'At the end of the month, total each category and compare it with what you expected. Look for the three largest surprises. Often they are not the obvious ones. A common result is that food delivery, small fees, and renewals add up to more than the monthly utilities bill.',
          'Ask two questions for each surprise. Was this spending aligned with what I value? Can I reduce it without making life miserable? Some costs you will keep, some you will cut, and some you will simply decide to plan for with a realistic budget line.',
        ],
      },
      {
        heading: 'Turn the results into a plan',
        paragraphs: [
          'Choose one or two changes for the next month rather than ten. For example, cap food delivery at a fixed weekly amount and cancel one unused subscription. Track again. Small reductions that stick are worth far more than dramatic cuts that last a week.',
          'If you find that tracking itself reveals a lot of stress or avoidance, that is useful information too. Money habits are closely linked to feelings. Many people find that a calmer, more predictable routine reduces the urge to check balances compulsively.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to track cash separately?',
        a: 'Yes. Cash is the most common blind spot. Keep a small notebook or a note in your phone for cash purchases, and record them the same day.',
      },
      {
        q: 'What if I forget to record something?',
        a: 'Check your statements at the end of the week and add missing items. Perfect tracking is not required. Consistent, mostly complete tracking is enough to see patterns.',
      },
      {
        q: 'Should I track every single purchase forever?',
        a: 'Usually no. Use one full month for a baseline, then move to a lighter review, such as checking category totals every two weeks.',
      },
      {
        q: 'How do I handle shared expenses with a partner?',
        a: 'Agree on a category system together and record each person’s share. Keep it simple, and review it at a regular time so both of you see the same numbers.',
      },
    ],
  },
  {
    id: 'emergency-fund-how-much',
    title: 'How much emergency fund you really need',
    summary: 'A realistic way to size an emergency fund based on your fixed costs, job stability, dependants, and debt, plus where to keep it.',
    category: 'saving',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'The purpose of an emergency fund',
        paragraphs: [
          'An emergency fund is cash set aside for unplanned events that would otherwise force you into expensive debt. Examples include job loss, a major repair, a medical bill that exceeds your insurance deductible, or a family crisis that requires travel. Its job is to absorb shocks so that a single bad month does not become a long financial problem.',
          'It is not an investment account and not a fund for planned purchases. Money you know you will spend on a holiday or new appliance belongs in a sinking fund, which is explained in a separate guide. Keeping the two apart makes the emergency fund more reliable when you really need it.',
        ],
      },
      {
        heading: 'Start from your monthly essentials, not your salary',
        paragraphs: [
          'The usual target is three to six months of essential expenses. The starting point is not your full salary. It is what you must pay each month to stay safe: rent or mortgage, utilities, food, insurance premiums, transport, minimum debt payments, and basic phone and internet. Leave out dining out, subscriptions you could cancel, and discretionary shopping.',
          'Suppose essentials total 2,200 per month. Three months is 6,600, and six months is 13,200. Those two numbers are your range. The right point in that range depends on the factors below.',
        ],
      },
      {
        heading: 'Adjust for your job and household',
        paragraphs: [
          'A stable salaried job in a field with steady demand may justify three months. Someone whose income is seasonal, commission based, or tied to a single client should aim higher, often six months or more. A single-income household with children, or anyone supporting an older relative, also needs a larger buffer.',
          'Health matters too. If you have a chronic condition or a family history that makes unexpected costs likely, a larger fund reduces the pressure of waiting for insurance to respond. Remember that insurance and emergency savings work together. A high deductible is only manageable if cash is available to pay it.',
        ],
      },
      {
        heading: 'Build it in stages',
        paragraphs: [
          'Begin with a starter goal of one month of essentials. That amount covers many common shocks and builds the habit. Next, aim for three months. Then extend toward six, if your situation calls for it. Each stage is a milestone you can celebrate, which keeps motivation alive.',
          'Automate a fixed transfer on payday, even if it is small. A consistent 50 or 100 per week adds up faster than sporadic large deposits, and it keeps saving from depending on willpower at the end of the month.',
        ],
      },
      {
        heading: 'Where to keep the money',
        paragraphs: [
          'Keep the fund in a separate, easy-access account, ideally one that is not linked to a debit card you use daily. The goal is to make withdrawals deliberate. A high-yield savings account is often a good choice because it is liquid and earns interest. Avoid locking the money in investments that can fall in value just when you need them.',
          'Check the account’s terms for transfer limits and processing times, since you may need funds quickly. Confirm that deposits are protected under your country’s deposit insurance scheme, if one exists.',
        ],
      },
    ],
    faq: [
      {
        q: 'Should I pay off debt or build an emergency fund first?',
        a: 'Many people do both in stages. Build a starter fund of about one month of essentials, then focus on high-interest debt, then continue building the fund to your full target.',
      },
      {
        q: 'Can I use my credit card as an emergency fund?',
        a: 'It is risky. Credit can be useful as a backup, but relying on it means paying interest and possibly losing the ability to borrow when you need it most.',
      },
      {
        q: 'What if I have to use the fund?',
        a: 'That is what it is for. Once you use it, rebuild it with a clear plan, such as a fixed weekly transfer until it returns to target.',
      },
      {
        q: 'Does the emergency fund change as my life changes?',
        a: 'Yes. Review it when you move, change jobs, have a child, or take on new fixed costs. Your essentials change, so your target should change too.',
      },
    ],
  },
  {
    id: 'high-yield-savings-basics',
    title: 'High-yield savings accounts: what to check before you open one',
    summary: 'How high-yield savings accounts work, the fine print that changes your real return, and a simple checklist for choosing a safe place for cash.',
    category: 'saving',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What makes an account “high yield”',
        paragraphs: [
          'A high-yield savings account pays a noticeably higher interest rate than a standard account at a large branch bank. The difference can be significant over time. On a balance of 10,000, a rate that is several percentage points higher can mean hundreds of extra units per year, with the same level of access.',
          'The label is marketing, not a legal category. There is no official standard for what counts as high yield. Always compare the annual percentage yield, which includes compounding, rather than the headline rate alone.',
        ],
      },
      {
        heading: 'Read the fine print that changes your return',
        paragraphs: [
          'Some accounts advertise a strong rate that applies only for a limited promotional period, after which it drops sharply. Others require minimum balances, monthly deposits, or direct payroll deposits before the rate applies. Check whether the rate is variable, since banks can lower it at any time.',
          'Look for monthly fees, transfer fees, and penalties for excess withdrawals. Some accounts limit the number of withdrawals per month. That may not matter for an emergency fund, but it matters if you plan to move money frequently.',
        ],
      },
      {
        heading: 'Check safety and access',
        paragraphs: [
          'Deposit protection is the most important safety check. In many countries, eligible deposits at licensed banks are insured up to a set limit. Confirm that the institution is covered and that the limit applies to your total deposits there, not just to a single account.',
          'Access matters as much as yield. Find out how long transfers take to your linked checking account, whether weekends and holidays delay payments, and whether you can access funds through a mobile app or only during business hours.',
        ],
      },
      {
        heading: 'A checklist before you open',
        paragraphs: [
          'Ask five questions. What is the current rate and how long is it guaranteed? Are there minimum balance or deposit requirements? Are there any fees? Is the institution covered by deposit insurance? How fast can I withdraw in an emergency? If you cannot find clear answers on the provider’s website, that is a warning sign.',
          'Open the account in your own name, keep login details secure, and avoid sharing one account among many users unless the arrangement is formal and documented. A savings account is only useful if it is safe, reachable, and genuinely separate from daily spending.',
        ],
      },
      {
        heading: 'When a standard account is enough',
        paragraphs: [
          'If your balance is small and you rarely save, the difference in interest may be only a few units per year. In that case, the most valuable feature is a simple, fee-free account that makes saving automatic. Do not chase a rate if the extra effort or fees cancel out the benefit.',
          'Treat the account as one tool among several. Pair it with a budget that assigns a monthly transfer, and revisit the rate once a year to make sure you are still getting a competitive return.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a high-yield account riskier than a regular savings account?',
        a: 'Not necessarily. Safety depends on the institution’s licence and deposit protection, not on the rate. Verify coverage before depositing.',
      },
      {
        q: 'Why did my rate change?',
        a: 'Variable rates follow market conditions and the bank’s decisions. Check the account terms and compare alternatives when the rate falls significantly.',
      },
      {
        q: 'Can I hold several accounts for different goals?',
        a: 'Yes. Many people keep one account for emergencies and separate accounts for sinking funds. Name each account clearly so you know its purpose.',
      },
      {
        q: 'Is interest taxable?',
        a: 'In many countries, savings interest is taxable income or subject to withholding. Check your local rules and keep records for tax reporting.',
      },
    ],
  },
  {
    id: 'sinking-funds-irregular-expenses',
    title: 'Sinking funds: pay for yearly bills without the panic',
    summary: 'How to set aside small amounts each month for annual and irregular costs like insurance renewals, car servicing, gifts, and school fees.',
    category: 'budgeting',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What a sinking fund is',
        paragraphs: [
          'A sinking fund is money you save in small regular amounts for a known future expense. Instead of being surprised by a 900 insurance renewal or a 600 car service, you divide the cost by the number of months until it is due and set that amount aside each month. When the bill arrives, the money is already there.',
          'Sinking funds differ from emergency funds. The expense is predictable, even if the exact date or amount is not. Keeping them separate helps you avoid draining your safety net for costs you could have planned for.',
        ],
      },
      {
        heading: 'Find your irregular expenses',
        paragraphs: [
          'Go through the last twelve months of statements and look for costs that appeared only occasionally. Typical examples include annual insurance premiums, vehicle registration, car maintenance, subscriptions billed yearly, school supplies, medical checkups, birthdays and holidays, and home repairs.',
          'List each one with its typical annual cost. If a cost is hard to estimate, use the highest figure from the last two years as a conservative guide. Overestimating a little is better than underfunding.',
        ],
      },
      {
        heading: 'Calculate the monthly contribution',
        paragraphs: [
          'Suppose annual car insurance is 720, car servicing is 360, gifts are 300, and holiday travel is 600. Together that is 1,980 per year, or 165 per month. You would transfer 165 into a sinking fund account each month, and draw from it as each bill arrives.',
          'Some people keep one sinking fund account with separate sub-balances written in a spreadsheet. Others use separate accounts for larger goals. Either works. What matters is that each category has a visible balance and a clear due date.',
        ],
      },
      {
        heading: 'Keep the system honest',
        paragraphs: [
          'Review the sinking fund list every three months. If an expense went up, increase its monthly contribution. If you no longer need a category, move its balance to another category rather than leaving it idle. Each review keeps the amounts close to reality.',
          'If a bill arrives before the fund is full, do not panic. Borrow from another sinking fund category temporarily, and rebuild it over the next few months. The purpose is smoothing, not perfection.',
        ],
      },
      {
        heading: 'Why this reduces stress and debt',
        paragraphs: [
          'Many people use credit cards for predictable costs because cash is not available at the right time. A sinking fund removes that pressure. Paying cash for a known expense avoids interest and the cycle of carrying a balance into the next month.',
          'It also makes spending feel calmer. When a large bill arrives, you already know it is covered. That reduces the emotional swings that often lead to impulsive decisions or avoidance.',
        ],
      },
    ],
    faq: [
      {
        q: 'How many sinking funds should I have?',
        a: 'Start with three to five categories that cover your biggest irregular costs. You can add more once the habit is steady.',
      },
      {
        q: 'Should sinking funds earn interest?',
        a: 'Keeping them in a savings account is common and sensible. Avoid investments that could lose value if you need the money on a specific date.',
      },
      {
        q: 'What if I cannot afford the monthly contributions yet?',
        a: 'Start with the largest or most urgent category, even at a small amount. Add others as your budget improves.',
      },
      {
        q: 'Do sinking funds replace insurance?',
        a: 'No. Sinking funds help you pay predictable costs. Insurance protects you from large, unpredictable losses. You often need both.',
      },
    ],
  },
  {
    id: 'freelancer-emergency-fund',
    title: 'Emergency fund for freelancers with uneven income',
    summary: 'A method for sizing and funding an emergency reserve when your income arrives in unpredictable amounts, using a lowest-month baseline.',
    category: 'saving',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why freelance income needs a different approach',
        paragraphs: [
          'Salaried workers can usually predict next month’s pay with confidence. Freelancers and commission-based workers cannot. A client may delay a payment, a project may end early, or a busy season may be followed by weeks with no work. The standard advice to save three months of salary does not translate directly, because there is no fixed salary to measure.',
          'The solution is to base the fund on your essential costs and your weakest realistic income, not on your best month. That approach protects you when work dries up, which is precisely when you need it.',
        ],
      },
      {
        heading: 'Establish your baseline',
        paragraphs: [
          'Calculate essential monthly costs first, as you would for any emergency fund. Then review your income over the last twelve to twenty-four months. Find the lowest three-month average. That number tells you what you can reliably expect in a difficult period.',
          'If your history is short, use a conservative estimate and adjust it as you gather more data. Be honest about seasonality. Many freelancers earn heavily in one part of the year and very little in another, and the fund should be sized to carry you through the slow stretch.',
        ],
      },
      {
        heading: 'Set a target that matches your risk',
        paragraphs: [
          'A common target for variable income is six months of essential costs, sometimes more. The exact number depends on how many clients you have, how concentrated your income is, and how quickly you can find new work. One client providing most of your income is a higher risk than a diversified mix of five clients.',
          'Consider a two-tier structure. Keep one to two months of essentials in an instantly accessible account. Keep the rest in a slightly less liquid high-yield savings account that you can move within a few business days. This balances access with returns.',
        ],
      },
      {
        heading: 'Fund the reserve from good months',
        paragraphs: [
          'Use a percentage rule. When income arrives, transfer a fixed share, perhaps 15 to 25 percent, to the emergency fund before paying yourself. Also set aside money for taxes if you are self-employed, because tax bills can otherwise erase months of savings.',
          'In very strong months, add extra to the fund rather than increasing discretionary spending. That discipline is what makes the system work. You are building a buffer that lets you avoid desperate pricing decisions during slow periods.',
        ],
      },
      {
        heading: 'Protect the fund and use it wisely',
        paragraphs: [
          'Use the fund only for true emergencies or to cover a shortfall, and rebuild it promptly afterward. If you draw on it frequently, your baseline or your income may need structural change, such as raising rates, diversifying clients, or reducing fixed costs.',
          'Freelancers should also review insurance, such as health and income protection where available, because a reserve alone may not cover a long illness or a major disruption. Treat the fund and insurance as complementary layers.',
        ],
      },
    ],
    faq: [
      {
        q: 'What if I only have a few months of history?',
        a: 'Use the lowest month you have, then add a safety margin. Update the figure as your records grow, and increase the target if your income appears unstable.',
      },
      {
        q: 'Should I count unpaid invoices as savings?',
        a: 'No. Treat unpaid invoices as uncertain money. Only count them once they are paid and deposited.',
      },
      {
        q: 'How do I save when every month is different?',
        a: 'Use a fixed percentage of each payment rather than a fixed monthly amount. This automatically saves more in strong months and less in weak ones.',
      },
      {
        q: 'Is it better to pay myself a salary from the business?',
        a: 'Many freelancers pay themselves a steady amount from the business account, which smooths income. The surplus stays in the business or goes to the reserve. Check local rules and advice from an accountant.',
      },
    ],
  },
  {
    id: 'money-after-divorce-checklist',
    title: 'Money after divorce: a checklist for accounts, policies, and debts',
    summary: 'A practical, calm checklist for separating finances after a divorce, covering bank accounts, insurance, joint debts, credit reports, and beneficiaries.',
    category: 'budgeting',
    minutes: 10,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Start with a financial snapshot',
        paragraphs: [
          'Divorce often arrives with urgent emotional decisions. Before making big moves, write down a full snapshot of your finances. List every bank account, card, loan, mortgage, investment, pension, insurance policy, subscription, and tax obligation. Include accounts that you think may be unused or only in your partner’s name.',
          'Gather statements for the last one to three years. Download copies while you still have access, and keep them somewhere secure. If you are worried about access, speak with a lawyer about what documents you are entitled to request.',
        ],
      },
      {
        heading: 'Separate day-to-day money first',
        paragraphs: [
          'Open an individual bank account in your name if you do not already have one, and set up a new payment method for your income. Redirect your salary or other regular income there once you are able. Review automatic payments and direct debits, moving them to your account when appropriate.',
          'Do not close joint accounts without advice. Closing or withdrawing money can have legal consequences depending on your jurisdiction and any agreements already in place. Stay informed and document every transaction.',
        ],
      },
      {
        heading: 'Review insurance and beneficiaries',
        paragraphs: [
          'Life, health, auto, and home policies may list your former spouse as beneficiary, insured person, or co-owner. Contact each insurer to confirm what changes are allowed and what coverage you need on your own. Do not cancel protection for children or dependants until replacement cover is in place.',
          'Update beneficiary designations on retirement accounts, pensions, and bank accounts when the legal process allows. Some jurisdictions automatically revoke a former spouse’s rights after divorce, but others do not, so check the rules and confirm in writing.',
        ],
      },
      {
        heading: 'Handle joint debts carefully',
        paragraphs: [
          'Joint credit cards, loans, and mortgages can remain legally binding even after a divorce decree. A court order that assigns a debt to one person does not always bind the lender. List each joint debt, its balance, and who is responsible under the agreement.',
          'Consider asking lenders about refinancing into one name, or about a formal arrangement to remove the other person. Keep making payments on time while the process is underway, since missed payments damage both credit records.',
        ],
      },
      {
        heading: 'Rebuild a budget and protect your credit',
        paragraphs: [
          'Once the accounts are separated, create a new budget based on your actual income and essential costs. Include child support, alimony, or shared expenses only if they are legally required and documented. An emergency fund becomes especially important during this transition.',
          'Check your credit reports after the separation is complete. Make sure joint accounts are labelled correctly and that any closed accounts are reported accurately. Dispute errors in writing with the credit reporting agency.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a lawyer to handle money after divorce?',
        a: 'For complex assets, business interests, or disputes, professional advice is strongly recommended. Simple cases may be manageable with careful documentation, but check the rules where you live.',
      },
      {
        q: 'Should I keep the family car insurance in both names?',
        a: 'Probably not in the long run. Once you are separated, ask your insurer for a new policy in your name and cancel the joint policy only after the new one is active.',
      },
      {
        q: 'What if my former spouse stops paying a joint debt?',
        a: 'Contact the lender to explain the situation, make any payments needed to protect your credit, and seek legal advice about recovering the amount from your former spouse.',
      },
      {
        q: 'How soon should I update my will and beneficiaries?',
        a: 'As soon as you are able. Old documents may name your former spouse. Updating them is a simple step that prevents confusion later.',
      },
    ],
  },
  // @@more
];
