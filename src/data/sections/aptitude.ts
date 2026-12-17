import { Section } from '../../types/study';

export const aptitudeSection: Section = {
  id: 'aptitude',
  order: 5,
  title: 'Aptitude',
  shortTitle: 'Aptitude',
  tagline: 'Quantitative shortcuts, logical reasoning & verbal ability',
  description:
    'High-speed formulas, mental math tricks, logical puzzles, and worked examples for placement assessments.',
  accentColor: '#f59e0b',
  accentSoft: 'rgba(245, 158, 11, 0.14)',
  iconName: 'Calculator',
  suggestedTopics: [
    'Simple Interest & Compound Interest',
    'Calendars',
    'Clocks',
    'Permutations and Combinations',
    'Speed, Distance and Time',
  ],
  topics: [
    {
      id: 'simple-and-compound-interest',
      title: 'Simple Interest and Compound Interest',
      description:
        'Core formulas for SI, CI, compounding frequencies, SI vs CI differences, population growth, and depreciation.',
      tags: ['SI & CI', 'Formulas', 'Growth & Depreciation'],
      concepts: [
        {
          id: 'si-ci-intro',
          title: 'Intro — Formulas & Core Concepts',
          summary:
            'Essential formulas and variable definitions for Simple Interest, Compound Interest, compounding periods, SI–CI difference, growth, and depreciation.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          tags: ['SI', 'CI', 'Compounding', 'Growth', 'Depreciation'],
          blocks: [
            {
              type: 'heading',
              text: '1. Simple Interest (SI)',
            },
            {
              type: 'formula',
              label: 'Simple Interest Formula',
              expression: 'SI = \\frac{P × R × T}{100}',
              explanation:
                'Where **P** = Principal, **R** = Rate (% p.a.), and **T** = Time (Years).',
            },
            {
              type: 'formula',
              label: 'Amount Formula (SI)',
              expression: 'A = P + SI',
              explanation: 'Where **A** = Final Amount.',
            },
            {
              type: 'heading',
              text: '2. Compound Interest (CI)',
            },
            {
              type: 'formula',
              label: 'Amount Formula (CI)',
              expression: 'A = P(1 + \\frac{R}{100})^n',
              explanation:
                'Where **P** = Principal, **R** = Rate (% p.a.), **n** = Number of Years, and **A** = Amount after `n` years.',
            },
            {
              type: 'formula',
              label: 'Compound Interest Formula',
              expression: 'CI = A - P',
            },
            {
              type: 'heading',
              text: '3. Compounding Frequency',
            },
            {
              type: 'table',
              title: 'Rate & Time Adjustments by Compounding Period',
              headers: ['Compounding', 'Rate', 'Time'],
              rows: [
                ['Half-Yearly', '$\\frac{R}{2}$', '$2n$'],
                ['Quarterly', '$\\frac{R}{4}$', '$4n$'],
                ['Monthly', '$\\frac{R}{12}$', '$12n$'],
              ],
            },
            {
              type: 'formula',
              label: 'General Compounding Formula',
              expression: 'A = P(1 + \\frac{R}{100m})^{mn}',
              explanation:
                'Where **m** = Number of compounding periods per year.',
            },
            {
              type: 'heading',
              text: '4. Difference Between SI and CI',
            },
            {
              type: 'formula',
              label: 'For 2 Years',
              expression: 'CI - SI = P(\\frac{R}{100})^2',
            },
            {
              type: 'formula',
              label: 'For 3 Years',
              expression: 'CI - SI = P(\\frac{R}{100})^2 (3 + \\frac{R}{100})',
            },
            {
              type: 'formula',
              label: 'For n Years (General Formula)',
              expression:
                'CI - SI = P(1 + \\frac{R}{100})^n - P(1 + \\frac{nR}{100})',
            },
            {
              type: 'heading',
              text: '5. Population / Growth',
            },
            {
              type: 'formula',
              label: 'Population / Growth Formula',
              expression: 'P_n = P(1 + \\frac{R}{100})^n',
              explanation:
                'Where **P** = Present Population, **Pₙ** = Population after `n` years, **R** = Growth Rate (%), and **n** = Number of Years.',
            },
            {
              type: 'heading',
              text: '6. Depreciation',
            },
            {
              type: 'formula',
              label: 'Depreciation Formula',
              expression: 'V = P(1 - \\frac{R}{100})^n',
              explanation:
                'Where **P** = Original Value, **V** = Value after `n` years, **R** = Depreciation Rate (%), and **n** = Number of Years.',
            },
          ],
        },
        {
          id: 'si-ci-practice-problems',
          title: 'Practice Problems (Q1 – Q8)',
          summary:
            'Worked sample problems covering weighted SI rates, finding principal, multi-period compounding, growth doublings, and rate comparisons.',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          tags: ['Sample Problems', 'SI', 'CI', 'Worked Solutions'],
          blocks: [
            {
              type: 'problem',
              number: 'Q1',
              question:
                'A person lends 40% of his sum at 15% p.a., 50% of the remaining amount at 10% p.a. and the rest at 18% p.a. Find the annual rate of interest on the whole sum.',
              steps: [
                'Let total sum = 100.',
                '40% at 15% = \\frac{40 × 15}{100} = 6',
                'Remaining = 60',
                '50% of 60 = 30 at 10% = \\frac{30 × 10}{100} = 3',
                'Remaining = 30 at 18% = \\frac{30 × 18}{100} = 5.4',
                'Total interest = 6 + 3 + 5.4 = 14.4% p.a.',
              ],
              answer: '14.4% p.a.',
            },
            {
              type: 'problem',
              number: 'Q2',
              question:
                'John invested a sum at 10% simple interest. After 4 years, the total amount becomes Rs. 770. Find the principal.',
              steps: [
                'Given: A = 770, R = 10%, T = 4 years',
                'Formula: A = P(1 + \\frac{RT}{100})',
                '→ 770 = P(1 + \\frac{10 × 4}{100}) → 770 = 1.4P',
                'P = \\frac{770}{1.4} = 550',
              ],
              answer: 'Rs. 550',
            },
            {
              type: 'problem',
              number: 'Q3',
              question:
                'Rs. 1000 is invested at 5% p.a. simple interest. If the interest is added to the principal after every 10 years, in how many years will the amount become Rs. 2000?',
              steps: [
                'Every 10 years, amount becomes: P × (1 + \\frac{5 × 10}{100}) = P × 1.5',
                'Let the number of 10-year periods be n.',
                '1000(1.5)^n = 2000 → (1.5)^n = 2',
                'n = \\frac{log 2}{log 1.5} → n ≈ 1.71',
                'Total time: 1.71 × 10 = 17.1 years',
              ],
              answer: '17.1 years',
            },
            {
              type: 'problem',
              number: 'Q4',
              question:
                'A sum becomes Rs. 4500 after 2 years and Rs. 6750 after 4 years at the same compound interest rate. Find the principal.',
              steps: [
                'After 2 years: P(1 + \\frac{R}{100})^2 = 4500   ...(1)',
                'After 4 years: P(1 + \\frac{R}{100})^4 = 6750   ...(2)',
                'Divide (2) by (1): (1 + \\frac{R}{100})^2 = \\frac{6750}{4500} → (1 + \\frac{R}{100})^2 = 1.5',
                'Using equation (1): P × 1.5 = 4500 → P = 3000',
              ],
              answer: 'Rs. 3000',
            },
            {
              type: 'problem',
              number: 'Q5',
              question:
                'Rs. 10,000 is lent partly at 8% and the remaining at 10% p.a. If the average yearly interest rate is 9.2%, find the two parts.',
              steps: [
                'Let amount at 8% = x.',
                'Amount at 10% = 10000 − x.',
                '8x + 10(10000 − x) = 9.2 × 10000',
                '8x + 100000 − 10x = 92000 → −2x = −8000',
                'x = 4000',
                'Other part = 10000 − 4000 = 6000',
              ],
              answer: 'Rs. 4000 and Rs. 6000',
            },
            {
              type: 'problem',
              number: 'Q6',
              question:
                'The difference between the interests from two different banks on Rs. 500 for 2 years is Rs. 2.50. Find the difference between their interest rates.',
              steps: [
                'SI = \\frac{P × R × T}{100}',
                'Difference in rates: R = \\frac{2.50 × 100}{500 × 2} → R = \\frac{250}{1000} = 0.25%',
              ],
              answer: '0.25%',
            },
            {
              type: 'problem',
              number: 'Q7',
              question:
                'A sum of money doubles itself in 4 years at compound interest. In how many years will it become 8 times at the same rate?',
              steps: [
                'Given: Double = 2 times in 4 years. Required = 8 times.',
                '8 = 2^3',
                'It takes 4 years to double once.',
                'For 3 doublings: T = 4 × 3 = 12 years',
              ],
              answer: '12 years',
            },
            {
              type: 'problem',
              number: 'Q8',
              question:
                'A sum invested at compound interest amounts to Rs. 2400 in 3 years and Rs. 2520 in 4 years. Find the annual interest rate.',
              steps: [
                'After 3 years: P(1 + \\frac{R}{100})^3 = 2400   ...(1)',
                'After 4 years: P(1 + \\frac{R}{100})^4 = 2520   ...(2)',
                'Divide (2) by (1): 1 + \\frac{R}{100} = \\frac{2520}{2400} → 1 + \\frac{R}{100} = 1.05',
                '\\frac{R}{100} = 0.05 → R = 5% p.a.',
              ],
              answer: '5% p.a.',
            },
          ],
        },
      ],
    },
    {
      id: 'calendars',
      title: 'Calendars',
      description:
        'Calendar fundamentals, leap year rules, day calculation codes, reference date problems, and calendar repetition.',
      tags: ['Calendars', 'Leap Years', 'Odd Days', 'Day Codes'],
      concepts: [
        {
          id: 'calendars-days-months-leap-years',
          title: 'Days, Months & Leap Years',
          summary:
            'Week cycles, days per month, normal vs leap year rules, and counting leap years over any range.',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          tags: ['Calendars', 'Days & Weeks', 'Leap Year'],
          blocks: [
            {
              type: 'heading',
              text: 'Days and Weeks',
            },
            {
              type: 'list',
              items: [
                '**1 week = 7 days**',
                'If today is **Monday**: After 1 day → **Tuesday**, After 2 days → **Wednesday**',
              ],
            },
            {
              type: 'formula',
              label: 'Day Shift Formula',
              expression: 'After N days = N mod 7',
              explanation:
                'The remainder determines the day after counting `N` days.',
            },
            {
              type: 'heading',
              text: 'Months and Number of Days',
            },
            {
              type: 'table',
              title: 'Days in Each Month',
              headers: ['Month', 'Days', 'Month', 'Days'],
              rows: [
                ['January', '31', 'July', '31'],
                ['February', '28 / 29', 'August', '31'],
                ['March', '31', 'September', '30'],
                ['April', '30', 'October', '31'],
                ['May', '31', 'November', '30'],
                ['June', '30', 'December', '31'],
              ],
            },
            {
              type: 'heading',
              text: 'Normal Year and Leap Year',
            },
            {
              type: 'table',
              title: 'Year Structure Comparison',
              headers: ['Type', 'Total Days', 'Weeks + Odd Days'],
              rows: [
                ['**Normal Year**', '365 days', '52 weeks + 1 day'],
                ['**Leap Year**', '366 days', '52 weeks + 2 days'],
              ],
            },
            {
              type: 'list',
              title: 'Leap Year Rule',
              items: [
                'A year is a leap year if it is **divisible by 4**.',
                'Century years (divisible by 100) must also be **divisible by 400**.',
                'Examples: **2000** – Leap Year (✓), **2024** – Leap Year (✓), **2025** – Not a Leap Year (✗), **1900** – Not a Leap Year (✗).',
              ],
            },
            {
              type: 'heading',
              text: 'Leap Year Calculations',
            },
            {
              type: 'formula',
              label: 'Leap Years from Year 1 to N',
              expression:
                'L(N) = ⌊\\frac{N}{4}⌋ − ⌊\\frac{N}{100}⌋ + ⌊\\frac{N}{400}⌋',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'Find the number of leap years from 1 to 2024.',
              steps: [
                '\\frac{2024}{4} = 506',
                '\\frac{2024}{100} = 20',
                '\\frac{2024}{400} = 5',
                'L(2024) = 506 − 20 + 5 = 491',
              ],
              answer: '491 leap years',
            },
            {
              type: 'formula',
              label: 'Leap Years Between Two Years (A to B)',
              expression: 'L(B) − L(A − 1)',
              explanation:
                'Where **A** = Starting year and **B** = Ending year.',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question: 'Find the number of leap years from 2001 to 2024.',
              steps: [
                'L(2024) = 491',
                'L(2000) = 485',
                'L(2024) − L(2000) = 491 − 485 = 6',
              ],
              answer: '6 leap years',
            },
            {
              type: 'callout',
              variant: 'important',
              title: 'Important Note',
              text: 'The last day of a century cannot be Tuesday.',
            },
          ],
        },
        {
          id: 'calendars-day-calculation-codes',
          title: 'Day Calculation Using Codes',
          summary:
            'Find the exact day of the week for any date using century codes, month codes, and day codes.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          tags: ['Calendars', 'Day Codes', 'Month Codes', 'Century Codes'],
          blocks: [
            {
              type: 'formula',
              label: 'Day Calculation Formula',
              expression:
                'Day = Date + Y + ⌊\\frac{Y}{4}⌋ + Month Code + Century Code',
              explanation:
                'Where **Y** = Last 2 digits of the year. Divide the final result by **7** and take the remainder — the remainder determines the day.',
            },
            {
              type: 'table',
              title: 'Century Codes',
              headers: ['Century', 'Code', 'Century', 'Code'],
              rows: [
                ['1600', '`6`', '2000', '`6`'],
                ['1700', '`4`', '2100', '`4`'],
                ['1800', '`2`', '2200', '`2`'],
                ['1900', '`0`', '2300', '`0`'],
              ],
            },
            {
              type: 'table',
              title: 'Day Codes',
              headers: ['Day', 'Code'],
              rows: [
                ['Sunday', '`0`'],
                ['Monday', '`1`'],
                ['Tuesday', '`2`'],
                ['Wednesday', '`3`'],
                ['Thursday', '`4`'],
                ['Friday', '`5`'],
                ['Saturday', '`6`'],
              ],
            },
            {
              type: 'table',
              title: 'Month Codes',
              headers: ['Month', 'Code', 'Month', 'Code'],
              rows: [
                ['January', '`0`', 'July', '`6`'],
                ['February', '`3`', 'August', '`2`'],
                ['March', '`3`', 'September', '`5`'],
                ['April', '`6`', 'October', '`0`'],
                ['May', '`1`', 'November', '`3`'],
                ['June', '`4`', 'December', '`5`'],
              ],
            },
            {
              type: 'callout',
              variant: 'warning',
              title: 'In Case of Leap Year',
              text: 'For leap years, use these modified month codes: **January → 6**, **February → 2**.',
            },
            {
              type: 'heading',
              text: 'Examples — Day Calculation',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'What was the day of the week on 28th May 2006?',
              steps: [
                'Date = 28, Y = 06, ⌊\\frac{06}{4}⌋ = 1, Century Code (2000) = 6, Month Code (May) = 1',
                '28 + 06 + 1 + 6 + 1 = 42 → 42 mod 7 = 0',
                'Remainder = 0 → Sunday',
              ],
              answer: 'Sunday',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question: 'What was the day of the week on 17th June 1998?',
              steps: [
                'Date = 17, Y = 98, ⌊\\frac{98}{4}⌋ = 24, Century Code (1900) = 0, Month Code (June) = 4',
                '17 + 98 + 24 + 0 + 4 = 143 → 143 mod 7 = 3',
                'Remainder = 3 → Wednesday',
              ],
              answer: 'Wednesday',
            },
          ],
        },
        {
          id: 'calendars-reference-and-shift',
          title: 'Day Shifting & Day Determination Using a Given Day',
          summary:
            'Shift days with N mod 7 and determine days from a given date using Odd Days = (Y + L ± D) mod 7.',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          tags: ['Calendars', 'Odd Days', 'Day Determination', 'Shortcut Formula'],
          blocks: [
            {
              type: 'heading',
              text: 'Day Calculation (Add / Subtract)',
            },
            {
              type: 'formula',
              label: 'Odd Days Shift',
              expression: 'Shift = N mod 7',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'Today is Monday. What is the day after 10 days?',
              steps: [
                '10 mod 7 = 3',
                'Move 3 days forward: Monday → Tuesday → Wednesday → Thursday',
              ],
              answer: 'Thursday',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question: 'Today is Monday. What day was it 10 days earlier?',
              steps: [
                '10 mod 7 = 3',
                'Move 3 days backward: Monday → Sunday → Saturday → Friday',
              ],
              answer: 'Friday',
            },
            {
              type: 'heading',
              text: 'Day Determination Using a Given Day',
            },
            {
              type: 'formula',
              label: 'Shortcut Formula',
              expression: 'Odd Days = (Y + L ± D) mod 7',
            },
            {
              type: 'list',
              items: [
                '**Y** → Year Gap.',
                '**L** → Number of February 29s crossed during the year gap.',
                '**D** → Date Difference within the later year.',
              ],
            },
            {
              type: 'list',
              title: 'Rules',
              items: [
                'Calculate from the earlier date to the later date.',
                'Date Difference → Forward (+), Backward (−).',
                'Required Day → Future (+), Past (−).',
              ],
            },
            {
              type: 'problem',
              number: 'Question 1',
              question: '6 May 2005 (Friday). Find the day on 6 May 2004.',
              steps: [
                'Step 1 – Year Gap = 2005 − 2004 = 1',
                'Step 2 – Leap Days = 0 (February 29 already passed)',
                'Step 3 – Date Difference = 0',
                'Step 4 – Odd Days = (1 + 0 + 0) mod 7 = 1',
                'Friday − 1 day = Thursday',
              ],
              answer: 'Thursday',
            },
            {
              type: 'problem',
              number: 'Question 2',
              question:
                '14 June 2003 (Saturday). Find the day on 13 April 2024.',
              steps: [
                'Step 1 – Year Gap = 2024 − 2003 = 21',
                'Step 2 – Leap Days = 6 (2004, 2008, 2012, 2016, 2020, 2024)',
                'Step 3 – Date Difference (13 April → 14 June) = (30 − 13) + 31 + 14 = 62',
                'Since April comes before June, subtract 62.',
                'Step 4 – Odd Days = (21 + 6 − 62) mod 7 = 0',
                'Saturday + 0 days = Saturday',
              ],
              answer: 'Saturday',
            },
            {
              type: 'problem',
              number: 'Question 3',
              question:
                '1 January 2008 is Tuesday. Find the day on 1 January 2009.',
              steps: [
                'Step 1 – Year Gap = 2009 − 2008 = 1',
                'Step 2 – Leap Days = 1 (February 29 crossed)',
                'Step 3 – Date Difference = 0',
                'Step 4 – Odd Days = (1 + 1 + 0) mod 7 = 2',
                'Tuesday + 2 days = Thursday',
              ],
              answer: 'Thursday',
            },
          ],
        },
        {
          id: 'calendars-repetition',
          title: 'Calendar Repetition (Same Calendar Year)',
          summary:
            'Shortcut rules using Year mod 4 to find which future year repeats the exact same calendar.',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          tags: ['Calendars', 'Calendar Repetition', 'Shortcuts'],
          blocks: [
            {
              type: 'formula',
              label: 'Repetition Key',
              expression: 'Remainder = Year mod 4',
              explanation:
                'Check the remainder when the year is divided by **4**, then add the corresponding number of years.',
            },
            {
              type: 'table',
              title: 'Calendar Repetition Rules',
              headers: ['Remainder (Year mod 4)', 'Years to Add'],
              rows: [
                ['`1`', 'Add **6 years**'],
                ['`2` or `3`', 'Add **11 years**'],
                ['`0`', 'Add **28 years** (or **14 years**, where applicable)'],
              ],
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'Find the next year that has the same calendar as 2007.',
              steps: [
                'Step 1: 2007 mod 4 = 3',
                'Step 2: Remainder is 3 → Add 11 years: 2007 + 11 = 2018',
                '2007 and 2018 have the same calendar.',
              ],
              answer: '2018',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question: 'Find the next year that has the same calendar as 2017.',
              steps: [
                'Step 1: 2017 mod 4 = 1',
                'Step 2: Remainder is 1 → Add 6 years: 2017 + 6 = 2023',
                '2017 and 2023 have the same calendar.',
              ],
              answer: '2023',
            },
          ],
        },
      ],
    },
    {
      id: 'clocks',
      title: 'Clocks',
      description:
        'Clock hand positions, angle formulas, coincide/opposite/right-angle times, Nth meetings, and gain/loss problems.',
      tags: ['Clocks', 'Angles', 'Meetings', 'Gain & Loss'],
      concepts: [
        {
          id: 'clocks-angles-and-positions',
          title: 'Basic Concept & Angle Formula',
          summary:
            'Calculate hour hand and minute hand positions, relative speed, and exact angles between clock hands at H:M.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          tags: ['Clocks', 'Angles', 'Hand Position'],
          blocks: [
            {
              type: 'heading',
              text: 'Position of Hands at H : M',
            },
            {
              type: 'formula',
              label: 'Hour Hand Position',
              expression: 'Hour Hand = 30H + 0.5M',
            },
            {
              type: 'formula',
              label: 'Minute Hand Position',
              expression: 'Minute Hand = 6M',
            },
            {
              type: 'formula',
              label: 'Relative Movement',
              expression: '6 − 0.5 = 5.5°/min',
            },
            {
              type: 'formula',
              label: 'Angle Formula',
              expression: 'Angle = |30H − 5.5M|',
              explanation:
                'If the angle is greater than **180°**, take the smaller angle: $Smaller Angle = 360° − Angle$.',
            },
            {
              type: 'problem',
              number: 'Ex',
              question: 'Find the angle between the clock hands at 4:20.',
              steps: [
                'Hour hand: 30(4) + 0.5(20) = 130°',
                'Minute hand: 6(20) = 120°',
                'Angle = |130 − 120| = 10°',
              ],
              answer: '10°',
            },
          ],
        },
        {
          id: 'clocks-coincide-opposite-perpendicular',
          title: 'Coincide, Opposite & Perpendicular Hands',
          summary:
            'Formulas, worked examples, and 12-hour / 24-hour counts for 0°, 180°, and 90° hand positions.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          tags: ['Clocks', 'Coincide', 'Opposite', 'Right Angle'],
          blocks: [
            {
              type: 'heading',
              text: 'When Hands Coincide (0°)',
            },
            {
              type: 'formula',
              label: 'Coincide Formula',
              expression: 'M = \\frac{60H}{11}',
              explanation: 'Both hands are at the exact same position.',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'When do the clock hands coincide between 4 and 5?',
              steps: [
                'M = \\frac{60(4)}{11} = \\frac{240}{11}',
                'M = 21\\frac{9}{11} minutes',
              ],
              answer: '4:21\\frac{9}{11} minutes',
            },
            {
              type: 'heading',
              text: 'When Hands Are Opposite (180°)',
            },
            {
              type: 'formula',
              label: 'Opposite Condition & Formula',
              expression: '|30H − 5.5M| = 180   ⇒   M = \\frac{60H ± 360}{11}',
              explanation: 'Angle between hands = **180°**.',
            },
            {
              type: 'heading',
              text: 'When Hands Are Perpendicular (90°)',
            },
            {
              type: 'formula',
              label: 'Perpendicular Condition & Formula',
              expression: '|30H − 5.5M| = 90   ⇒   M = \\frac{60H ± 180}{11}',
              explanation: 'Angle between hands = **90°**.',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'Between 3 and 4, find the times when the hands are at a right angle.',
              steps: [
                'First time: M_1 = \\frac{60(3) − 180}{11} = 0',
                'Second time: M_2 = \\frac{60(3) + 180}{11} = \\frac{360}{11} = 32\\frac{8}{11}',
              ],
              answer: '3:00 and 3:32\\frac{8}{11} minutes',
            },
            {
              type: 'table',
              title: 'Number of Times Clock Hands Meet',
              headers: ['Position', 'In 12 Hours', 'In 24 Hours'],
              rows: [
                ['Coincide (0°)', '11 times', '22 times'],
                ['Opposite (180°)', '11 times', '22 times'],
                ['Right Angle (90°)', '22 times', '44 times'],
              ],
            },
          ],
        },
        {
          id: 'clocks-nth-meeting-and-separation',
          title: 'Nth Meeting, Angle & Minute Marks Apart',
          summary:
            'Find the Nth meeting time after 12:00 and exact times when hands are θ° or M minute marks apart.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          tags: ['Clocks', 'Nth Meeting', 'Angle Apart', 'Minute Marks'],
          blocks: [
            {
              type: 'heading',
              text: 'Nth Meeting After 12:00',
            },
            {
              type: 'formula',
              label: 'Nth Meeting Formula',
              expression: 'T = \\frac{720n}{11} minutes',
              explanation: 'Where **n** = `1, 2, 3, ...`',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question:
                'At what time will the hands meet for the 4th time after 12 noon?',
              steps: [
                'T = \\frac{720 × 4}{11} = \\frac{2880}{11} = 261\\frac{9}{11} minutes',
                '261\\frac{9}{11} minutes after 12:00 = 4 hours 21\\frac{9}{11} minutes',
              ],
              answer: '4:21\\frac{9}{11} minutes',
            },
            {
              type: 'heading',
              text: 'Time When Hands Are θ° Apart Between H and (H + 1) Hours',
            },
            {
              type: 'formula',
              label: 'General Angle Separation Formula',
              expression: 'T = \\frac{60H ± 2θ}{11}',
              explanation: 'Where **H** = Hour and **θ** = Required angle.',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'Find the times between 2 and 3 when the hands are 60° apart.',
              steps: [
                'H = 2, θ = 60°',
                'T_1 = \\frac{60(2) − 2(60)}{11} = \\frac{0}{11} = 0',
                'T_2 = \\frac{60(2) + 2(60)}{11} = \\frac{240}{11} = 21\\frac{9}{11}',
              ],
              answer: '2:00 and 2:21\\frac{9}{11} minutes',
            },
            {
              type: 'heading',
              text: 'Time When Hands Are M Minute Marks Apart',
            },
            {
              type: 'formula',
              label: 'Minute Marks Separation Formula',
              expression: 'T = \\frac{60H ± 12M}{11}',
              explanation:
                'Where **H** = Hour and **M** = Required difference in minute marks.',
            },
            {
              type: 'problem',
              number: 'Ex 3',
              question:
                'Find the times between 4 and 5 when the hands are 20 minute marks apart.',
              steps: [
                'H = 4, M = 20',
                'T_1 = \\frac{60(4) − 12(20)}{11} = \\frac{0}{11} = 0',
                'T_2 = \\frac{60(4) + 12(20)}{11} = \\frac{480}{11} = 43\\frac{7}{11}',
              ],
              answer: '4:00 and 4:43\\frac{7}{11} minutes',
            },
          ],
        },
        {
          id: 'clocks-gain-loss-formulas',
          title: 'Gain & Loss of Clocks — Formulas',
          summary:
            'Core rules and formulas for fast clocks, slow clocks, correcting shown time, and multi-day drift.',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          tags: ['Clocks', 'Fast Clock', 'Slow Clock', 'Formulas'],
          blocks: [
            {
              type: 'list',
              title: 'Fast & Slow Clocks',
              items: [
                '**Fast Clock** = Gains time',
                '**Slow Clock** = Loses time',
              ],
            },
            {
              type: 'formula',
              label: 'Gain (x minutes in y hours)',
              expression:
                'Gain per hour = \\frac{x}{y}   |   Total Gain = \\frac{x}{y} × T',
            },
            {
              type: 'formula',
              label: 'Loss (x minutes in y hours)',
              expression:
                'Loss per hour = \\frac{x}{y}   |   Total Loss = \\frac{x}{y} × T',
            },
            {
              type: 'formula',
              label: 'Correct Time — Fast Clock',
              expression: 'Correct Time = Shown Time − Gain',
            },
            {
              type: 'formula',
              label: 'Correct Time — Slow Clock',
              expression: 'Correct Time = Shown Time + Loss',
            },
            {
              type: 'formula',
              label: 'Gain / Loss Over Days',
              expression: 'Total Gain/Loss = x × D',
              explanation:
                'If a clock gains or loses `x` minutes per day, where **D** = Number of days.',
            },
          ],
        },
        {
          id: 'clocks-gain-loss-practice',
          title: 'Practice Problems — Gain & Loss (Q1 – Q10)',
          summary:
            '10 worked practice problems on fast/slow clocks, hourly drift, daily drift, and finding exact correct time.',
          difficulty: 'Intermediate',
          estimatedMinutes: 12,
          tags: ['Clocks', 'Gain & Loss', 'Practice Problems'],
          blocks: [
            {
              type: 'problem',
              number: 'Q1',
              question:
                'A clock gains 5 minutes in 2 hours. How much does it gain in 8 hours?',
              steps: ['Gain = \\frac{5}{2} × 8 = 20 minutes'],
              answer: '20 minutes',
            },
            {
              type: 'problem',
              number: 'Q2',
              question:
                'A clock loses 4 minutes in 3 hours. How much does it lose in 12 hours?',
              steps: ['Loss = \\frac{4}{3} × 12 = 16 minutes'],
              answer: '16 minutes',
            },
            {
              type: 'problem',
              number: 'Q3',
              question:
                'A clock gains 10 minutes in 5 hours. The correct time is 8:00 PM. What will it show after 10 hours?',
              steps: [
                'Gain = \\frac{10}{5} × 10 = 20 min',
                'Shown time: 8:00 PM + 10 hours + 20 min',
              ],
              answer: '6:20 AM (next day)',
            },
            {
              type: 'problem',
              number: 'Q4',
              question:
                'A clock is 15 minutes fast and shows 4:30 PM. Find the correct time.',
              steps: ['4:30 − 15 min = 4:15 PM'],
              answer: '4:15 PM',
            },
            {
              type: 'problem',
              number: 'Q5',
              question:
                'A clock is 12 minutes slow and shows 6:20 PM. Find the correct time.',
              steps: ['6:20 + 12 min = 6:32 PM'],
              answer: '6:32 PM',
            },
            {
              type: 'problem',
              number: 'Q6',
              question:
                'A clock gains 2 minutes per day. Find the gain in 15 days.',
              steps: ['2 × 15 = 30 minutes'],
              answer: '30 minutes',
            },
            {
              type: 'problem',
              number: 'Q7',
              question:
                'A clock gains 5 minutes per hour. It starts at 5:00 PM. After running for 6 hours, find the correct time.',
              steps: [
                'Total Gain = 5 × 6 = 30 min',
                'Correct Time = 11:00 PM − 30 min',
              ],
              answer: '10:30 PM',
            },
            {
              type: 'problem',
              number: 'Q8',
              question:
                'A clock is set 10 minutes fast and gains 2 minutes/hour. After 5 hours, find the correct time.',
              steps: [
                'Total Error = 10 + (2 × 5) = 20 min fast',
                'Correct Time = Shown Time − 20 min',
              ],
              answer: 'Shown Time − 20 min',
            },
            {
              type: 'problem',
              number: 'Q9',
              question:
                'A clock is set 10 minutes behind and loses 2 minutes/hour. After 5 hours, find the correct time.',
              steps: [
                'Total Error = 10 + (2 × 5) = 20 min slow',
                'Correct Time = Shown Time + 20 min',
              ],
              answer: 'Shown Time + 20 min',
            },
            {
              type: 'problem',
              number: 'Q10',
              question:
                'A clock is 6 minutes slow at 10 AM and 2 minutes fast at 10 PM. When did it show the correct time?',
              steps: [
                'Interval: 12 hours',
                'Total change in error: 6 + 2 = 8 minutes',
                'Time required to gain 6 minutes: Elapsed Time = \\frac{6}{8} × 12 = 9 hours',
                '10 AM + 9 hours = 7:00 PM',
              ],
              answer: '7:00 PM',
            },
          ],
        },
      ],
    },
    {
      id: 'permutations-and-combinations',
      title: 'Permutations and Combinations',
      description:
        'Counting principles, factorials, linear & circular permutations, combination formulas, identities, and selection strategies.',
      tags: ['Permutations', 'Combinations', 'Factorials', 'Gap Method'],
      concepts: [],
      subTopics: [
        {
          id: 'permutations',
          title: 'Permutations',
          description:
            'Arrangements where order matters — factorials, nPr, circular & necklace permutations, repeated objects, grouping, and gap method.',
          tags: ['Factorials', 'nPr', 'Circular', 'Grouping', 'Gap Method'],
          concepts: [
            {
              id: 'perm-intro-and-factorials',
              title: 'Introduction & Factorials',
              summary:
                'When order matters (permutation vs combination), factorial notation n!, special case 0! = 1, and reference values up to 11!.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Permutation', 'Factorial'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is a Permutation?',
                  text: 'A **permutation** is an arrangement of objects in which **order matters**. Example arrangements of A, B, C: `ABC, ACB, BAC, BCA, CAB, CBA`.',
                },
                {
                  type: 'list',
                  title: 'Permutation vs Combination',
                  items: [
                    'If **order matters** → **Permutation**',
                    'If **order does not matter** → **Combination**',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Factorials',
                },
                {
                  type: 'formula',
                  label: 'Factorial Definition',
                  expression: 'n! = n(n − 1)(n − 2) ⋯ 2 × 1',
                  explanation:
                    'Factorial is the product of all positive integers from `1` to `n`. Special case: **0! = 1**.',
                },
                {
                  type: 'table',
                  title: 'Important Factorial Values',
                  headers: ['n', 'n!', 'n', 'n!'],
                  rows: [
                    ['0', '1', '6', '720'],
                    ['1', '1', '7', '5,040'],
                    ['2', '2', '8', '40,320'],
                    ['3', '6', '9', '362,880'],
                    ['4', '24', '10', '3,628,800'],
                    ['5', '120', '11', '39,916,800'],
                  ],
                },
              ],
            },
            {
              id: 'perm-counting-and-npr',
              title: 'Counting Principle, Linear Permutations & Zero Cases',
              summary:
                'Fundamental Principle of Counting, arranging n objects, choosing & arranging r objects (nPr), and forming numbers with 0.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Counting', 'nPr', 'Zero Digit'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Fundamental Principle of Counting',
                },
                {
                  type: 'formula',
                  label: 'Multiplication Rule',
                  expression: 'Total Ways = m × n',
                  explanation:
                    'If one task can be done in `m` ways and another task in `n` ways.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'How many outfit combinations can be made with 3 shirts and 2 pants?',
                  steps: ['3 × 2 = 6 ways'],
                  answer: '6 ways',
                },
                {
                  type: 'heading',
                  text: 'Permutations of n Different Objects',
                },
                {
                  type: 'formula',
                  label: 'Arranging All n Objects',
                  expression: 'Total Arrangements = n!',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question: 'Arrange 4 different objects A, B, C, D.',
                  steps: ['4! = 24 ways'],
                  answer: '24 ways',
                },
                {
                  type: 'heading',
                  text: 'Choosing and Arranging r Objects from n Objects',
                },
                {
                  type: 'formula',
                  label: 'nPr Formula',
                  expression: '^{n}P_{r} = \\frac{n!}{(n − r)!}',
                  explanation:
                    'Where **n** = Total number of objects and **r** = Number of objects chosen and arranged.',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question: 'Choose and arrange 3 objects from 5 objects.',
                  steps: [
                    '^{5}P_{3} = \\frac{5!}{(5 − 3)!} = \\frac{120}{2} = 60',
                  ],
                  answer: '60',
                },
                {
                  type: 'heading',
                  text: 'When Zero Is Present',
                },
                {
                  type: 'problem',
                  number: 'Ex 4',
                  question:
                    'How many 4-digit numbers can be formed using 0, 1, 2, 3 without repetition?',
                  steps: [
                    'Total arrangements: 4! = 24',
                    'Invalid arrangements (starting with 0): 3! = 6',
                    'Valid arrangements: 24 − 6 = 18',
                  ],
                  answer: '18',
                },
              ],
            },
            {
              id: 'perm-circular-necklace-repeated',
              title: 'Circular, Necklace & Repeated Objects',
              summary:
                'Circular arrangements, necklace/ring symmetry, and permutations when some objects are identical.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Circular', 'Necklace', 'Repeated Objects'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Circular Permutations',
                },
                {
                  type: 'formula',
                  label: 'Circular Arrangement Formula',
                  expression: 'Circular Permutations = (n − 1)!',
                  explanation:
                    'When `n` different objects are arranged around a circle.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question: 'Arrange 5 people around a circle.',
                  steps: ['(5 − 1)! = 4! = 24'],
                  answer: '24',
                },
                {
                  type: 'heading',
                  text: 'Necklace / Ring Permutation',
                },
                {
                  type: 'formula',
                  label: 'Necklace / Ring Formula',
                  expression: '\\frac{(n − 1)!}{2}',
                  explanation:
                    'When clockwise and anticlockwise arrangements are considered the same.',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question: 'Arrange 5 beads in a necklace.',
                  steps: ['\\frac{(5 − 1)!}{2} = \\frac{24}{2} = 12'],
                  answer: '12',
                },
                {
                  type: 'heading',
                  text: 'Permutations of Repeated Objects',
                },
                {
                  type: 'formula',
                  label: 'Permutations with Identical Items',
                  expression: '\\frac{n!}{p! q! r!}',
                  explanation:
                    'Where **n** = Total number of objects and **p, q, r** = Repetitions of identical objects.',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'Find the number of distinct arrangements of BALLOON.',
                  steps: [
                    'Total letters = 7',
                    'L repeats 2 times, O repeats 2 times',
                    '\\frac{7!}{2! × 2!} = \\frac{5040}{4} = 1260',
                  ],
                  answer: '1260',
                },
              ],
            },
            {
              id: 'perm-grouping-gap-and-positions',
              title: 'Grouping, Gap Method & Odd Positions',
              summary:
                'Solve "always together", "never together", no two vowels together (Gap Method), and vowels in odd positions.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Grouping', 'Gap Method', 'Vowels'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Objects Always Together & Never Together',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Grouping Rule',
                  text: 'Treat the grouped objects as **one single unit**, arrange all units, then multiply by the internal arrangements inside the group.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'Arrange A, B, C, D, E where A and B are always together.',
                  steps: [
                    'Treat AB as one unit → Objects: AB, C, D, E (Total units = 4)',
                    '4! = 24',
                    'Inside the group, A and B can be arranged in: 2! = 2',
                    'Total arrangements: 4! × 2! = 24 × 2 = 48',
                  ],
                  answer: '48',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'Arrange A, B, C, D, E where A and B are never together.',
                  steps: [
                    'Total arrangements: 5! = 120',
                    'Together arrangements: 4! × 2! = 48',
                    'Required arrangements: 120 − 48 = 72',
                  ],
                  answer: '72',
                },
                {
                  type: 'heading',
                  text: 'No Two Vowels Together – Gap Method',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Gap Layout for Consonants',
                  text: 'Place the 4 consonants (`C`) first to create 5 gaps: `_ C _ C _ C _ C _`',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'Find the number of arrangements of MACHINE in which no two vowels come together.',
                  steps: [
                    'Letters = MACHINE → Vowels = A, I, E (3) | Consonants = M, C, H, N (4)',
                    'Step 1 (Arrange consonants): 4! = 24',
                    'Step 2 (Create gaps): 5 gaps around 4 consonants',
                    'Step 3 (Choose 3 gaps for vowels): ^{5}C_{3} = 10',
                    'Step 4 (Arrange vowels): 3! = 6',
                    'Step 5 (Multiply): 4! × ^{5}C_{3} × 3! = 24 × 10 × 6 = 1440',
                  ],
                  answer: '1440',
                },
                {
                  type: 'heading',
                  text: 'All Vowels in Odd Positions',
                },
                {
                  type: 'problem',
                  number: 'Ex 4',
                  question:
                    'Find the number of arrangements of MACHINE in which all vowels are in odd positions.',
                  steps: [
                    'Vowels = A, I, E (3) | Consonants = M, C, H, N (4)',
                    'Odd positions = 1, 3, 5, 7 (Total odd positions = 4)',
                    'Step 1 (Choose 3 odd positions for vowels): ^{4}C_{3} = 4',
                    'Step 2 (Arrange vowels): 3! = 6',
                    'Step 3 (Arrange consonants): 4! = 24',
                    'Step 4 (Multiply): ^{4}C_{3} × 3! × 4! = 4 × 6 × 24 = 576',
                  ],
                  answer: '576',
                },
              ],
            },
          ],
        },
        {
          id: 'combinations',
          title: 'Combinations',
          description:
            'Selections where order does not matter — nCr formula, identities, at least / at most cases, and polygon figures.',
          tags: ['nCr', 'Identities', 'At Least / At Most', 'Polygons'],
          concepts: [
            {
              id: 'comb-intro-and-formula',
              title: 'Introduction & Combination Formula',
              summary:
                'Selection without order, the nCr formula, and essential special values.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Combination', 'nCr'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Combination – Introduction',
                  text: 'A **combination** is a selection of objects in which **order does not matter**. Example: Choosing 2 people from A, B, C gives `AB, AC, BC`.',
                },
                {
                  type: 'formula',
                  label: 'Combination Formula (Choosing r from n)',
                  expression: '^{n}C_{r} = \\frac{n!}{r!(n − r)!}',
                  explanation:
                    'Where **n** = Total number of objects and **r** = Number of objects selected.',
                },
                {
                  type: 'formula',
                  label: 'Important Values',
                  expression:
                    '^{n}C_{0} = 1   ;   ^{n}C_{1} = n   ;   ^{n}C_{n} = 1   ;   ^{n}C_{n−1} = n',
                },
              ],
            },
            {
              id: 'comb-identities-and-relation',
              title: 'Identities & Relation with Permutations',
              summary:
                'Key nCr algebraic identities and the direct relationship between nPr and nCr.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Identities', 'nPr vs nCr'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Combination Identities',
                },
                {
                  type: 'formula',
                  label: 'Identity 1 — Symmetry',
                  expression: '^{n}C_{r} = ^{n}C_{n−r}',
                },
                {
                  type: 'formula',
                  label: "Identity 2 — Pascal's Identity",
                  expression: '^{n}C_{r} + ^{n}C_{r−1} = ^{n+1}C_{r}',
                },
                {
                  type: 'formula',
                  label: 'Identity 3 — Sum of Binomial Coefficients',
                  expression: '^{n}C_{0} + ^{n}C_{1} + ⋯ + ^{n}C_{n} = 2^n',
                },
                {
                  type: 'formula',
                  label: 'Identity 4 — Alternating Sum',
                  expression: '^{n}C_{0} − ^{n}C_{1} + ^{n}C_{2} − ⋯ = 0',
                },
                {
                  type: 'heading',
                  text: 'Relation Between Permutation and Combination',
                },
                {
                  type: 'formula',
                  label: 'nPr & nCr Relation',
                  expression: '^{n}P_{r} = ^{n}C_{r} × r!',
                },
              ],
            },
            {
              id: 'comb-at-least-and-at-most',
              title: 'At Least & At Most Selection Problems',
              summary:
                'Breaking down committee selection problems using "at least k" and "at most k" cases.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['At Least', 'At Most', 'Team Selection'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'At Least vs At Most',
                  text: '**At least k** means `k, k+1, k+2, …` whereas **At most k** means `0, 1, 2, …, k`.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1 (At Least)',
                  question:
                    'A team of 3 is formed from 4 men and 3 women. Find the number of ways if the team contains at least one woman.',
                  steps: [
                    '1 woman: ^{3}C_{1} × ^{4}C_{2} = 3 × 6 = 18',
                    '2 women: ^{3}C_{2} × ^{4}C_{1} = 3 × 4 = 12',
                    '3 women: ^{3}C_{3} × ^{4}C_{0} = 1 × 1 = 1',
                    'Total: 18 + 12 + 1 = 31',
                  ],
                  answer: '31',
                },
                {
                  type: 'problem',
                  number: 'Ex 2 (At Most)',
                  question:
                    'A team of 3 is formed from 4 men and 3 women. Find the number of ways if the team contains at most one woman.',
                  steps: [
                    '0 women: ^{3}C_{0} × ^{4}C_{3} = 1 × 4 = 4',
                    '1 woman: ^{3}C_{1} × ^{4}C_{2} = 3 × 6 = 18',
                    'Total: 4 + 18 = 22',
                  ],
                  answer: '22',
                },
              ],
            },
            {
              id: 'comb-figures-from-polygon',
              title: 'Figures from a Polygon',
              summary:
                'Count triangles, quadrilaterals, or k-sided figures formed from the vertices of an n-sided polygon.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['Polygon', 'Geometry', 'nCk'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Figures from a Polygon',
                  expression: 'Number of Figures = ^{n}C_{k}',
                  explanation:
                    'If a figure requires `k` vertices from a polygon, where **n** = Total number of vertices and **k** = Number of vertices required for the figure.',
                },
                {
                  type: 'problem',
                  number: 'Ex',
                  question:
                    'A polygon has 7 vertices. Find the number of quadrilaterals that can be formed.',
                  steps: [
                    'A quadrilateral requires 4 vertices (n = 7, k = 4).',
                    '^{7}C_{4} = \\frac{7!}{4!(7 − 4)!} = \\frac{7 × 6 × 5}{3 × 2 × 1} = 35',
                  ],
                  answer: '35',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'speed-distance-and-time',
      title: 'Speed, Distance and Time',
      description:
        'Core motion formulas, unit conversion, average & relative speed, train & bus stoppage rules, late/early equations, and boats & streams.',
      tags: ['Speed & Time', 'Trains', 'Relative Speed', 'Boats & Streams'],
      concepts: [],
      subTopics: [
        {
          id: 'sdt-formulas',
          title: '1. Formulas',
          description:
            'All core formulas for Time-Speed-Distance, unit conversions, % changes, average & relative speed, trains, stoppages, late/early, and boats & streams.',
          tags: ['Core Formulas', 'Trains', 'Boats & Streams'],
          concepts: [
            {
              id: 'sdt-basic-conversion-pct',
              title: 'Basic Formulas, Unit Conversion & % Change',
              summary:
                'Distance–Speed–Time relationship, km/hr ↔ m/sec conversion factors, and inverse-proportion percentage changes.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['D=S×T', 'Unit Conversion', 'Percentage Change'],
              blocks: [
                {
                  type: 'heading',
                  text: '1. Time, Speed and Distance',
                },
                {
                  type: 'formula',
                  label: 'Distance',
                  expression: 'Distance = Speed × Time   ⇒   D = S × T',
                },
                {
                  type: 'formula',
                  label: 'Speed & Time',
                  expression:
                    'Speed = \\frac{D}{T}     |     Time = \\frac{D}{S}',
                },
                {
                  type: 'heading',
                  text: '2. Unit Conversion',
                },
                {
                  type: 'table',
                  title: 'Speed Unit Conversion',
                  headers: ['Conversion', 'Rule'],
                  rows: [
                    ['km/hr → m/sec', 'Multiply by $\\frac{5}{18}$'],
                    ['m/sec → km/hr', 'Multiply by $\\frac{18}{5}$'],
                  ],
                },
                {
                  type: 'heading',
                  text: '3. Percentage Change in Speed and Time',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Inverse Proportionality',
                  text: 'For the **same distance**, speed and time are **inversely proportional**.',
                },
                {
                  type: 'formula',
                  label: 'When Speed Increases by x%',
                  expression:
                    'Time Decrease = \\frac{x}{100 + x} × 100%',
                },
                {
                  type: 'formula',
                  label: 'When Speed Decreases by x%',
                  expression:
                    'Time Increase = \\frac{x}{100 − x} × 100%',
                },
                {
                  type: 'formula',
                  label: 'When Time Increases by x%',
                  expression:
                    'Speed Decrease = \\frac{x}{100 + x} × 100%',
                },
                {
                  type: 'formula',
                  label: 'When Time Decreases by x%',
                  expression:
                    'Speed Increase = \\frac{x}{100 − x} × 100%',
                },
              ],
            },
            {
              id: 'sdt-average-and-relative-speed',
              title: 'Average Speed & Relative Speed',
              summary:
                'Average speed for equal distances vs equal time intervals, plus relative speed, meeting time, and overtaking time.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Average Speed', 'Relative Speed', 'Meeting Time'],
              blocks: [
                {
                  type: 'heading',
                  text: '4. Average Speed',
                },
                {
                  type: 'formula',
                  label: 'General Average Speed',
                  expression:
                    'Average Speed = \\frac{Total Distance}{Total Time}',
                },
                {
                  type: 'formula',
                  label: 'Equal Distances — Two Speeds (x and y)',
                  expression: 'Average Speed = \\frac{2xy}{x + y}',
                },
                {
                  type: 'formula',
                  label: 'Equal Distances — Three Speeds (x, y, z)',
                  expression:
                    'Average Speed = \\frac{3xyz}{xy + yz + zx}',
                },
                {
                  type: 'formula',
                  label: 'Equal Time — Two & Three Speeds',
                  expression:
                    'Two speeds: \\frac{x + y}{2}     |     Three speeds: \\frac{x + y + z}{3}',
                  explanation: 'Where **x, y, z** are speeds.',
                },
                {
                  type: 'heading',
                  text: '5. Relative Speed',
                },
                {
                  type: 'formula',
                  label: 'A. Opposite Direction',
                  expression: 'Relative Speed = S_{1} + S_{2}',
                  explanation:
                    'When two objects move in **opposite directions**.',
                },
                {
                  type: 'formula',
                  label: 'B. Same Direction',
                  expression: 'Relative Speed = |S_{1} − S_{2}|',
                  explanation:
                    'When two objects move in the **same direction** — use the difference between the faster and slower speeds.',
                },
                {
                  type: 'formula',
                  label: 'C. Meeting Time Formula',
                  expression:
                    'Time = \\frac{Distance Between Them}{S_{1} + S_{2}}',
                  explanation: 'When two persons move **towards each other**.',
                },
                {
                  type: 'formula',
                  label: 'D. Overtaking Time Formula',
                  expression:
                    'Time = \\frac{Distance Gap}{Difference of Speeds}',
                  explanation:
                    'When two objects move in the **same direction**.',
                },
              ],
            },
            {
              id: 'sdt-trains-bus-late-early',
              title: 'Train Problems, Bus Stoppages & Late/Early Rules',
              summary:
                'All 4 train crossing formulas, bus stoppage concept, and Late + Early equation rules.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Trains', 'Bus Stoppage', 'Late & Early'],
              blocks: [
                {
                  type: 'heading',
                  text: '6. Train Problems',
                },
                {
                  type: 'formula',
                  label: 'Formula 1 — Train Crossing a Pole / Stationary Man',
                  expression: 'Time = \\frac{Train Length}{Train Speed}',
                },
                {
                  type: 'formula',
                  label: 'Formula 2 — Train Crossing a Platform',
                  expression:
                    'Time = \\frac{Train Length + Platform Length}{Train Speed}',
                  explanation:
                    'Total distance = `Train Length + Platform Length`.',
                },
                {
                  type: 'formula',
                  label: 'Formula 3A — Two Trains Crossing (Opposite Direction)',
                  expression:
                    'Relative Speed = S_{1} + S_{2}     ⇒     T = \\frac{L_{1} + L_{2}}{S_{1} + S_{2}}',
                },
                {
                  type: 'formula',
                  label: 'Formula 3B — Two Trains Crossing (Same Direction)',
                  expression:
                    'Relative Speed = |S_{1} − S_{2}|     ⇒     T = \\frac{L_{1} + L_{2}}{|S_{1} − S_{2}|}',
                  explanation:
                    'Where **L₁, L₂** = Lengths of the two trains and **S₁, S₂** = Speeds of the two trains.',
                },
                {
                  type: 'formula',
                  label: 'Formula 4 — Train Crossing a Moving Man',
                  expression:
                    'Same: S_{train} − S_{man}   |   Opposite: S_{train} + S_{man}   ⇒   Time = \\frac{Train Length}{Relative Speed}',
                },
                {
                  type: 'heading',
                  text: '7. Bus Stopping Concept',
                },
                {
                  type: 'list',
                  items: [
                    'A bus moves at one speed while running and stops at bus stops, reducing its average speed.',
                    '**Running Speed**: Speed when the bus is moving.',
                    '**Average Speed**: Speed including stoppages.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Stoppage Time per Hour',
                  expression:
                    'Stoppage % = \\frac{Running Speed − Average Speed}{Running Speed} × 100     |     Minutes/hr = \\frac{Stoppage %}{100} × 60',
                },
                {
                  type: 'heading',
                  text: '8. Late and Early Questions',
                },
                {
                  type: 'table',
                  title: 'Right Side of Equation (Time Difference)',
                  headers: ['Situation', 'Right Side of Equation'],
                  rows: [
                    ['Late + Early', '**Add**'],
                    ['Both Late', '**Subtract**'],
                    ['Both Early', '**Subtract**'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Left Side (Same Distance D)',
                  expression:
                    '\\frac{D}{Slower Speed} − \\frac{D}{Faster Speed} = Time Difference',
                },
              ],
            },
            {
              id: 'sdt-boats-and-streams-formulas',
              title: 'Boats and Streams — Formulas',
              summary:
                'Downstream/upstream speeds, still water & current speed formulas, travel time, and round-trip equations.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Boats & Streams', 'Downstream', 'Upstream'],
              blocks: [
                {
                  type: 'table',
                  title: 'Symbols & Meaning',
                  headers: ['Symbol', 'Meaning'],
                  rows: [
                    ['$B$', 'Boat speed in still water'],
                    ['$C$', 'Speed of current'],
                    ['$D_{s}$', 'Downstream speed'],
                    ['$U_{s}$', 'Upstream speed'],
                    ['$D$', 'Distance'],
                    ['$T$', 'Time'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'A. Speed Formulas',
                },
                {
                  type: 'formula',
                  label: 'Downstream (Along the Current) & Upstream (Against)',
                  expression: 'D_{s} = B + C     |     U_{s} = B − C',
                },
                {
                  type: 'formula',
                  label: 'Boat Speed in Still Water & Current Speed',
                  expression:
                    'B = \\frac{D_{s} + U_{s}}{2}     |     C = \\frac{D_{s} − U_{s}}{2}',
                },
                {
                  type: 'heading',
                  text: 'B. Distance, Speed and Time for Boats',
                },
                {
                  type: 'table',
                  title: 'Boat Motion Formulas (D = S × T, T = D / S)',
                  headers: ['Required', 'Formula'],
                  rows: [
                    ['Downstream time', '$T_{d} = \\frac{D}{B + C}$'],
                    ['Upstream time', '$T_{u} = \\frac{D}{B − C}$'],
                    ['Downstream distance', '$D = (B + C)T$'],
                    ['Upstream distance', '$D = (B − C)T$'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'C. Round-Trip Formulas (Equal Distance D)',
                },
                {
                  type: 'formula',
                  label: 'Total Round-Trip Time',
                  expression: 'T = \\frac{D}{B + C} + \\frac{D}{B − C}',
                },
                {
                  type: 'formula',
                  label: 'Time Difference (Upstream − Downstream)',
                  expression: 'ΔT = \\frac{D}{B − C} − \\frac{D}{B + C}',
                },
              ],
            },
          ],
        },
        {
          id: 'sdt-sample-problems',
          title: '2. Sample Problems',
          description:
            'Worked examples on bus stoppages, late & early travel, and 8 Boats & Streams sample questions.',
          tags: ['Sample Problems', 'Bus Stoppage', 'Late & Early', 'Boats'],
          concepts: [
            {
              id: 'sdt-problems-bus-and-late-early',
              title: 'Bus Stoppage & Late / Early Problems',
              summary:
                'Step-by-step worked examples for bus stoppage minutes per hour and Late/Early distance questions.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Bus Stoppage', 'Late & Early', 'Worked Examples'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Bus Stoppage Ex',
                  question:
                    'Excluding stoppages, the speed of a bus is 54 km/hr and including stoppages, its average speed is 45 km/hr. Find how many minutes the bus stops per hour.',
                  steps: [
                    'Given: Running Speed = 54 km/hr, Average Speed = 45 km/hr',
                    'S1 (Stoppage %): \\frac{54 − 45}{54} × 100 = \\frac{9}{54} × 100 = 16.67%',
                    'S2 (Convert % into minutes): \\frac{16.67}{100} × 60 = 10 minutes',
                  ],
                  answer: '10 minutes per hour',
                },
                {
                  type: 'problem',
                  number: 'Ex 1 (Late + Early)',
                  question:
                    'A person reaches his destination 30 minutes late when walking at 4 km/hr and 30 minutes early when walking at 5 km/hr. Find the distance.',
                  steps: [
                    'Let distance = D',
                    'Time difference: 30 + 30 = 60 minutes = 1 hour',
                    'Equation: \\frac{D}{4} − \\frac{D}{5} = 1 → \\frac{5D − 4D}{20} = 1 → D = 20 km',
                  ],
                  answer: '20 km',
                },
                {
                  type: 'problem',
                  number: 'Ex 2 (Both Late)',
                  question:
                    'A person reaches 40 minutes late when travelling at 3 km/hr and 10 minutes late when travelling at 4 km/hr. Find the distance.',
                  steps: [
                    'Time difference: 40 − 10 = 30 minutes = \\frac{1}{2} hour',
                    'Equation: \\frac{D}{3} − \\frac{D}{4} = \\frac{1}{2} → \\frac{4D − 3D}{12} = \\frac{1}{2} → D = 6 km',
                  ],
                  answer: '6 km',
                },
                {
                  type: 'problem',
                  number: 'Ex 3 (Both Early)',
                  question:
                    'A man reaches his destination 20 minutes early when travelling at 5 km/hr and 50 minutes early when travelling at 10 km/hr. Find the distance.',
                  steps: [
                    'Time difference: 50 − 20 = 30 minutes = \\frac{1}{2} hour',
                    'Equation: \\frac{D}{5} − \\frac{D}{10} = \\frac{1}{2} → \\frac{2D − D}{10} = \\frac{1}{2} → D = 5 km',
                  ],
                  answer: '5 km',
                },
              ],
            },
            {
              id: 'sdt-problems-boats-and-streams',
              title: 'Boats and Streams — Sample Questions (Q1 – Q8)',
              summary:
                '8 worked practice questions covering downstream/upstream speeds, still water speed, round trips, and current speed.',
              difficulty: 'Intermediate',
              estimatedMinutes: 14,
              tags: ['Boats & Streams', 'Sample Questions'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'A boat travels at 15 km/hr in still water. The current speed is 3 km/hr. Find the downstream and upstream speeds.',
                  steps: [
                    'Downstream speed: D_{s} = B + C = 15 + 3 = 18 km/hr',
                    'Upstream speed: U_{s} = B − C = 15 − 3 = 12 km/hr',
                  ],
                  answer: 'Downstream = 18 km/hr, Upstream = 12 km/hr',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'A boat travels downstream at 20 km/hr and upstream at 12 km/hr. Find its speed in still water and the current speed.',
                  steps: [
                    'Boat speed: B = \\frac{D_{s} + U_{s}}{2} = \\frac{20 + 12}{2} = 16 km/hr',
                    'Current speed: C = \\frac{D_{s} − U_{s}}{2} = \\frac{20 − 12}{2} = 4 km/hr',
                  ],
                  answer: 'Boat speed = 16 km/hr, Current speed = 4 km/hr',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    "A boat's speed in still water is 12 km/hr and current speed is 3 km/hr. Find the time taken to travel 45 km downstream and 45 km upstream.",
                  steps: [
                    'Step 1 (Speeds): D_{s} = 12 + 3 = 15 km/hr  |  U_{s} = 12 − 3 = 9 km/hr',
                    'Step 2 (Time): T_{d} = \\frac{45}{15} = 3 hours  |  T_{u} = \\frac{45}{9} = 5 hours',
                  ],
                  answer: 'Downstream = 3 hours, Upstream = 5 hours',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'A man travels 36 km downstream and returns the same distance upstream. His boat speed in still water is 12 km/hr and current speed is 6 km/hr. Find the total time.',
                  steps: [
                    'Downstream speed: D_{s} = 12 + 6 = 18 km/hr',
                    'Upstream speed: U_{s} = 12 − 6 = 6 km/hr',
                    'Downstream time: T_{d} = \\frac{36}{18} = 2 hours',
                    'Upstream time: T_{u} = \\frac{36}{6} = 6 hours',
                    'Total time: T = 2 + 6 = 8 hours',
                  ],
                  answer: '8 hours',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'A person swims at 3.5 km/hr in still water. He takes twice as long to swim upstream as downstream. Find the current speed.',
                  steps: [
                    'Let current speed = x.',
                    'Downstream speed: 3.5 + x  |  Upstream speed: 3.5 − x',
                    'Given: T_{u} = 2T_{d}',
                    'For equal distances: \\frac{D}{3.5 − x} = 2(\\frac{D}{3.5 + x})',
                    '3.5 + x = 2(3.5 − x) → x = 1.167 km/hr',
                  ],
                  answer: '1.167 km/hr',
                },
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    'A boat travels downstream at 20 km/hr and upstream at 10 km/hr. The total time for the round trip is 6 hours. Find the one-way distance.',
                  steps: [
                    'Let one-way distance = D.',
                    '\\frac{D}{20} + \\frac{D}{10} = 6 → \\frac{D + 2D}{20} = 6 → D = 40 km',
                  ],
                  answer: '40 km',
                },
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    "A boat's speed in still water is 12 km/hr and current speed is 4 km/hr. It travels the same distance upstream and downstream. The upstream journey takes 2 hours more. Find the one-way distance.",
                  steps: [
                    'Let distance = D.',
                    'Downstream speed: 12 + 4 = 16 km/hr  |  Upstream speed: 12 − 4 = 8 km/hr',
                    'Since upstream takes 2 hours more: \\frac{D}{8} − \\frac{D}{16} = 2 → \\frac{2D − D}{16} = 2 → D = 32 km',
                  ],
                  answer: '32 km',
                },
                {
                  type: 'problem',
                  number: 'Q8',
                  question:
                    'A boat travels 60 km downstream in 3 hours. Its speed in still water is 17 km/hr. Find the current speed.',
                  steps: [
                    'Downstream speed: D_{s} = \\frac{60}{3} = 20 km/hr',
                    'We know: D_{s} = B + C → 20 = 17 + C → C = 3 km/hr',
                  ],
                  answer: '3 km/hr',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'percentages-profit-loss-discount',
      title: 'Percentages, Profit, Loss & Discount',
      description:
        'Percentage comparisons, successive changes, price-consumption rules, growth & depreciation, profit/loss/discount, markup, and dishonest vendor shortcuts.',
      tags: ['Percentages', 'Profit & Loss', 'Discount', 'Successive %'],
      concepts: [],
      subTopics: [
        {
          id: 'ppl-formulas',
          title: '1. Formulas',
          description:
            'All core percentage, price-consumption, growth/depreciation, profit, loss, discount, markup, and shortcut formulas.',
          tags: ['Percentages', 'Profit & Loss', 'Discount', 'Shortcuts'],
          concepts: [
            {
              id: 'ppl-basic-comparison-successive',
              title: 'Basic Percentages, Comparison & Successive Change',
              summary:
                'Core percentage formulas, base comparison rules, and net successive percentage change.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Percentages', 'Comparison', 'Successive %'],
              blocks: [
                {
                  type: 'heading',
                  text: '1. Basic Percentage Formulas',
                },
                {
                  type: 'formula',
                  label: 'Percentage & Part Formulas',
                  expression:
                    'Percentage = \\frac{Part}{Whole} × 100     |     Part = \\frac{Percentage}{100} × Whole',
                },
                {
                  type: 'heading',
                  text: '2. Percentage Comparison',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Base Rule',
                  text: '**B** is the reference/base, so **B** always goes in the **denominator**.',
                },
                {
                  type: 'table',
                  title: 'Comparison Formulas',
                  headers: ['Question', 'Formula'],
                  rows: [
                    ['A is what % of B?', '$\\frac{A}{B} × 100$'],
                    ['A is what % more than B?', '$\\frac{A − B}{B} × 100$'],
                    ['A is what % less than B?', '$\\frac{B − A}{B} × 100$'],
                  ],
                },
                {
                  type: 'heading',
                  text: '3. Successive Percentage Changes',
                },
                {
                  type: 'formula',
                  label: 'Net Percentage Change',
                  expression: 'a + b + \\frac{ab}{100}',
                  explanation:
                    'Use **Positive (+)** for increase and **Negative (−)** for decrease.',
                },
                {
                  type: 'problem',
                  number: 'Ex',
                  question:
                    'Find the net change after an increase of 20%, followed by a decrease of 10%.',
                  steps: [
                    '20 − 10 + \\frac{20(−10)}{100} = 20 − 10 − 2 = 8% Increase',
                  ],
                  answer: '8% Increase',
                },
              ],
            },
            {
              id: 'ppl-consumption-reverse-growth',
              title: 'Price–Consumption, Reverse % & Growth / Depreciation',
              summary:
                'Expenditure balance (E = P × C), reverse percentage comparisons, population growth, and asset depreciation.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Expenditure', 'Reverse %', 'Growth', 'Depreciation'],
              blocks: [
                {
                  type: 'heading',
                  text: '4. Price, Consumption & Expenditure',
                },
                {
                  type: 'table',
                  title: 'Key Terms',
                  headers: ['Term', 'Meaning'],
                  rows: [
                    ['Price (P)', 'Amount paid per unit of a commodity'],
                    ['Consumption (C)', 'Quantity purchased or used'],
                    ['Expenditure (E)', 'Total amount spent'],
                    ['Commodity', 'A good or item that can be bought or sold'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Basic Expenditure Formula',
                  expression: 'E = P × C',
                },
                {
                  type: 'formula',
                  label: 'A. Price Increases by R% (Unchanged Expenditure)',
                  expression: 'Reduction % = \\frac{R}{100 + R} × 100',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'Price of rice increases by 20%. Find the % reduction in consumption to keep expenditure unchanged.',
                  steps: [
                    'Reduction % = \\frac{20}{100 + 20} × 100 = 16.67% Reduction',
                  ],
                  answer: '16.67% Reduction',
                },
                {
                  type: 'formula',
                  label: 'B. Price Decreases by R% (Unchanged Expenditure)',
                  expression: 'Increase % = \\frac{R}{100 − R} × 100',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'Price of sugar decreases by 10%. Find the % increase in consumption to keep expenditure unchanged.',
                  steps: [
                    'Increase % = \\frac{10}{100 − 10} × 100 = 11.11% Increase',
                  ],
                  answer: '11.11% Increase',
                },
                {
                  type: 'heading',
                  text: '5. Reverse Percentage Comparison',
                },
                {
                  type: 'table',
                  title: 'Reverse Comparison Shortcuts',
                  headers: ['Given', 'Required', 'Formula'],
                  rows: [
                    [
                      'A is R% more than B',
                      'B is less than A by',
                      '$\\frac{R}{100 + R} × 100%$',
                    ],
                    [
                      'A is R% less than B',
                      'B is more than A by',
                      '$\\frac{R}{100 − R} × 100%$',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: '6. Population Growth',
                },
                {
                  type: 'formula',
                  label: 'A. Population After n Years',
                  expression: 'P(1 + \\frac{R}{100})^n',
                  explanation:
                    'Where **P** = Present population, **R** = Annual growth rate, and **n** = Number of years.',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'Present population = 50,000; annual growth = 8%. Find population after 3 years.',
                  steps: [
                    '50000(1 + \\frac{8}{100})^3 = 62,985.6 ≈ 62,986',
                  ],
                  answer: '62,986',
                },
                {
                  type: 'formula',
                  label: 'B. Population n Years Ago',
                  expression: '\\frac{P}{(1 + \\frac{R}{100})^n}',
                },
                {
                  type: 'problem',
                  number: 'Ex 4',
                  question:
                    'Present population = 50,000; annual growth = 8%. Find population 2 years ago.',
                  steps: [
                    '\\frac{50000}{(1.08)^2} = 42,866.94 ≈ 42,867',
                  ],
                  answer: '42,867',
                },
                {
                  type: 'heading',
                  text: '7. Depreciation',
                },
                {
                  type: 'formula',
                  label: 'Value After n Years & Value n Years Ago',
                  expression:
                    'After n yrs: P(1 − \\frac{R}{100})^n     |     n yrs ago: \\frac{P}{(1 − \\frac{R}{100})^n}',
                  explanation:
                    'Where **P** = Present value, **R** = Annual depreciation rate, and **n** = Number of years.',
                },
              ],
            },
            {
              id: 'ppl-profit-loss-discount-markup',
              title: 'Profit, Loss, Discount & Markup — Core Formulas',
              summary:
                'CP, SP, MP definitions, Profit % and Loss % formulas, Discount %, and Markup on cost price.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Profit', 'Loss', 'Discount', 'Markup'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Basic Terms',
                },
                {
                  type: 'list',
                  items: [
                    '**CP** = Cost Price – Buying price',
                    '**SP** = Selling Price – Selling price',
                    '**MP** = Marked Price – Tagged / List price',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Basic Profit & Loss Formulas',
                },
                {
                  type: 'formula',
                  label: 'Profit & Loss',
                  expression: 'Profit = SP − CP     |     Loss = CP − SP',
                },
                {
                  type: 'table',
                  title: 'Outcome Conditions',
                  headers: ['Condition', 'Result'],
                  rows: [
                    ['`SP > CP`', 'Profit'],
                    ['`SP < CP`', 'Loss'],
                    ['`SP = CP`', 'No Profit, No Loss'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Profit Percentage & Selling Price at Profit',
                  expression:
                    'Profit % = \\frac{Profit}{CP} × 100     |     SP = CP(1 + \\frac{Profit %}{100})',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question: 'CP = ₹500, Profit = 20%. Find SP.',
                  steps: ['SP = 500(1.20) = ₹600'],
                  answer: '₹600',
                },
                {
                  type: 'formula',
                  label: 'Loss Percentage & Selling Price at Loss',
                  expression:
                    'Loss % = \\frac{Loss}{CP} × 100     |     SP = CP(1 − \\frac{Loss %}{100})',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question: 'CP = ₹500, Loss = 20%. Find SP.',
                  steps: ['SP = 500(0.80) = ₹400'],
                  answer: '₹400',
                },
                {
                  type: 'heading',
                  text: '5. Discount & 6. Markup',
                },
                {
                  type: 'formula',
                  label: 'Discount & Discount %',
                  expression:
                    'Discount = MP − SP     |     Discount % = \\frac{MP − SP}{MP} × 100',
                },
                {
                  type: 'formula',
                  label: 'Selling Price After Discount',
                  expression: 'SP = MP(1 − \\frac{Discount %}{100})',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question: 'MP = ₹800, Discount = 25%. Find SP.',
                  steps: ['SP = 800(0.75) = ₹600'],
                  answer: '₹600',
                },
                {
                  type: 'formula',
                  label: 'Markup (d% on CP)',
                  expression: 'MP = CP(1 + \\frac{d}{100})',
                },
              ],
            },
            {
              id: 'ppl-successive-shortcuts-false-weight',
              title: 'Successive Changes, Repeated % & Shortcut Rules',
              summary:
                'Multi-step profit/loss, repeated percentage change, same SP gain/loss, quantity shortcuts, and false weight formulas.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Successive P&L', 'Same SP', 'False Weight', 'Shortcuts'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Successive Profit & Loss',
                },
                {
                  type: 'formula',
                  label: '1. Selling Price After One Change',
                  expression: 'SP = CP × \\frac{100 ± a}{100}',
                  explanation: 'Use **+** for profit and **−** for loss.',
                },
                {
                  type: 'formula',
                  label: '2. Selling Price After Two Successive Changes',
                  expression:
                    'SP = CP × \\frac{100 ± a}{100} × \\frac{100 ± b}{100}',
                },
                {
                  type: 'formula',
                  label: '3. Selling Price After Three Successive Changes',
                  expression:
                    'SP = CP × \\frac{100 ± a}{100} × \\frac{100 ± b}{100} × \\frac{100 ± c}{100}',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'A shirt costs ₹500. Its price increases by 20%, decreases by 10%, then increases by 5%. Find final SP.',
                  steps: ['SP = 500 × 1.20 × 0.90 × 1.05 = ₹567'],
                  answer: '₹567',
                },
                {
                  type: 'heading',
                  text: 'Repeated Profit or Loss',
                },
                {
                  type: 'formula',
                  label: 'Repeated Change (n Times)',
                  expression: 'V = P(1 ± \\frac{a}{100})^n',
                  explanation:
                    'Where **P** = Initial value, **a** = Percentage change, **n** = Number of times (+ for growth, − for depreciation).',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    '₹100 grows by 10% annually for 3 years (Growth) vs 10% annual depreciation for 3 years.',
                  steps: [
                    'Growth: V = 100(1.10)^3 = ₹133.10',
                    'Depreciation: V = 100(0.90)^3 = ₹72.90',
                  ],
                  answer: 'Growth = ₹133.10 | Depreciation = ₹72.90',
                },
                {
                  type: 'heading',
                  text: 'Same Selling Price: One Gain and One Loss',
                },
                {
                  type: 'formula',
                  label: 'Equal Gain & Loss at Same SP',
                  expression: 'Net Loss % = \\frac{x^2}{100}',
                  explanation:
                    'When two articles are sold at the **same selling price**, one at `x%` gain and the other at `x%` loss.',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'Two articles are sold at the same SP: 20% gain on one and 20% loss on the other. Find net loss %.',
                  steps: ['Net Loss % = \\frac{20^2}{100} = 4% Loss'],
                  answer: '4% Loss',
                },
                {
                  type: 'heading',
                  text: 'Price, Consumption & Quantity Shortcuts',
                },
                {
                  type: 'formula',
                  label: 'A. Price Decreases by x% (Extra Quantity E)',
                  expression: 'Original Quantity = \\frac{100}{x} × E',
                },
                {
                  type: 'formula',
                  label: 'B. Price Increases by x% (Reduced Quantity R)',
                  expression: 'Original Quantity = \\frac{100 + x}{x} × R',
                },
                {
                  type: 'heading',
                  text: 'False Weight / Dishonest Vendor',
                },
                {
                  type: 'formula',
                  label: 'Delivering W Grams Instead of 1 kg',
                  expression: 'Gain % = \\frac{1000 − W}{W} × 100',
                },
                {
                  type: 'problem',
                  number: 'Ex 4',
                  question: 'Vendor delivers 900 g instead of 1 kg. Find Gain %.',
                  steps: [
                    'Gain % = \\frac{1000 − 900}{900} × 100 = 11.11% Gain',
                  ],
                  answer: '11.11% Gain',
                },
              ],
            },
          ],
        },
        {
          id: 'ppl-sample-questions',
          title: '2. Sample Questions',
          description:
            '9 worked sample questions covering equal profit/loss, price hike/reduction, dishonest vendors, article parity, and multi-item equations.',
          tags: ['Sample Questions', 'Q1 – Q9', 'Worked Solutions'],
          concepts: [
            {
              id: 'ppl-questions-1-to-5',
              title: 'Sample Questions (Q1 – Q5)',
              summary:
                'Equal profit/loss, price reduction quantity, false weight, CP-of-24 = SP-of-18, and combined discount + false weight.',
              difficulty: 'Intermediate',
              estimatedMinutes: 10,
              tags: ['Q1 – Q5', 'Dishonest Vendor', 'Price Reduction'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'The profit earned by selling an article for ₹832 is equal to the loss incurred when the same article is sold for ₹448. Find the selling price for a 50% profit.',
                  steps: [
                    'Let CP = ₹x.',
                    '832 − x = x − 448 → 2x = 1280 → x = 640',
                    'CP = ₹640',
                    'For 50% profit: SP = 640 + \\frac{50}{100} × 640 = ₹960',
                  ],
                  answer: 'SP = ₹960',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'A reduction of 30% in the price of tea enables a person to buy 3 kg more for ₹20. Find the original price per kg.',
                  steps: [
                    'Given: Price reduction = 30%, Extra quantity = 3 kg, Expenditure = ₹20',
                    'Step 1 (Original Quantity): Q = \\frac{100 − x}{x} × E → Q = \\frac{100 − 30}{30} × 3 → Q = 7 kg',
                    'Step 2 (Original Price): P = \\frac{Expenditure}{Original Quantity} → P = \\frac{20}{7} = ₹2.86 per kg',
                  ],
                  answer: 'P = ₹2.86 per kg',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'A dishonest fruit vendor professes to sell goods at cost price but uses a weight of 900 g instead of 1 kg. Find his gain percentage.',
                  steps: [
                    'Assume CP of 1 kg = ₹100. Actual quantity delivered = 900 g.',
                    'CP of 900 g = \\frac{900}{1000} × 100 = ₹90',
                    'He charges ₹100 → Profit = 100 − 90 = ₹10',
                    'Gain % = \\frac{10}{90} × 100 = 11.11% Gain',
                  ],
                  answer: '11.11% Gain',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'The cost price of 24 articles is equal to the selling price of 18 articles. Find the gain %.',
                  steps: [
                    'Let CP of one article = ₹x, SP of one article = ₹y.',
                    'Step 1 (Form Equation): 24x = 18y → y = \\frac{24x}{18} = \\frac{4x}{3}',
                    'Step 2 (Gain %): Gain % = \\frac{y − x}{x} × 100 = \\frac{\\frac{4x}{3} − x}{x} × 100 = 33\\frac{1}{3}% Gain',
                  ],
                  answer: '33\\frac{1}{3}% Gain',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'A merchant professes to lose 4% on tea but uses a weight of 840 g instead of 1 kg. Find his real gain or loss percentage.',
                  steps: [
                    'Take CP = ₹100 for 1000 g.',
                    'Step 1 (Selling Price): SP = 100 − \\frac{4}{100} × 100 → SP = ₹96',
                    'Step 2 (Actual Cost Price): CP = \\frac{840}{1000} × 100 → CP = ₹84',
                    'Step 3 (Actual Profit): Profit = 96 − 84 = ₹12',
                    'Gain % = \\frac{12}{84} × 100 = 14.29% Gain',
                  ],
                  answer: '14.29% Gain',
                },
              ],
            },
            {
              id: 'ppl-questions-6-to-9',
              title: 'Sample Questions (Q6 – Q9)',
              summary:
                'Chain equivalence equations, price hike reduced quantity, loss-to-gain SP shift, and two-horse profit/loss.',
              difficulty: 'Intermediate',
              estimatedMinutes: 10,
              tags: ['Q6 – Q9', 'Price Hike', 'Equations'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    '5 chairs cost as much as 12 stools. 7 stools cost as much as 2 tables. 3 tables cost as much as 2 sofas. 5 sofas cost ₹8,750. Find the cost of one chair.',
                  steps: [
                    'Let chair = C, stool = S, table = T, sofa = F.',
                    'Step 1: 5C = 12S ; 7S = 2T ; 3T = 2F ; 5F = 8750',
                    'Step 2 (Sofa): F = \\frac{8750}{5} = ₹1750',
                    'Step 3 (Table): 3T = 2(1750) → T = \\frac{3500}{3}',
                    'Step 4 (Stool): 7S = 2 × \\frac{3500}{3} → S = \\frac{1000}{3}',
                    'Step 5 (Chair): 5C = 12 × \\frac{1000}{3} → C = \\frac{4000}{5} = ₹800',
                  ],
                  answer: 'C = ₹800',
                },
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    'A 15% hike in the price of wheat forces a person to purchase 2 kg less for ₹46. Find the original price per kg.',
                  steps: [
                    'Given: Price increase = 15%, Reduced quantity = 2 kg, Expenditure = ₹46',
                    'Step 1 (Original Quantity): Q = \\frac{100 + x}{x} × R → Q = \\frac{100 + 15}{15} × 2 = \\frac{46}{3} kg',
                    'Step 2 (Original Price): P = \\frac{Expenditure}{Original Quantity} → P = \\frac{46}{\\frac{46}{3}} = ₹3 per kg',
                  ],
                  answer: 'P = ₹3 per kg',
                },
                {
                  type: 'problem',
                  number: 'Q8',
                  question:
                    'A chair was sold at a loss of 10%. If it was sold for ₹84 more, there would have been a gain of 4%. Find the original selling price.',
                  steps: [
                    'Let CP = ₹x.',
                    'Step 1 (SP at 10% Loss): SP_{1} = x − \\frac{10x}{100} = 0.90x',
                    'Step 2 (SP at 4% Gain): SP_{2} = x + \\frac{4x}{100} = 1.04x',
                    'Step 3 (Equation): SP_{2} − SP_{1} = 84 → 1.04x − 0.90x = 84 → x = ₹600',
                    'Step 4 (Original SP): SP = 0.90 × 600 = ₹540',
                  ],
                  answer: 'SP = ₹540',
                },
                {
                  type: 'problem',
                  number: 'Q9',
                  question:
                    'A man sells two horses for ₹1,850. The cost price of the first horse is equal to the selling price of the second. The first horse is sold at 15% loss and the second at 25% gain. Find his total gain or loss in rupees.',
                  steps: [
                    'Let CP of first horse = ₹x → SP_{1} = 0.85x',
                    'Given: CP_{2} = 0.85x → SP_{2} = 0.85x × 1.25 = 1.0625x',
                    'Total selling price: 0.85x + 1.0625x = 1850 → x = ₹967.32',
                    'Total Cost Price: CP = x + 0.85x = 1.85x → CP = ₹1789.54',
                    'Overall Gain: Gain = 1850 − 1789.54 = ₹60.46',
                  ],
                  answer: 'Gain = ₹60.46',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ratios-and-proportions',
      title: 'Ratios and Proportions',
      description:
        'Ratio properties, fourth/third/mean proportion, componendo & dividendo, combining ratios, and 14 worked sample problems.',
      tags: ['Ratios', 'Proportions', 'Componendo & Dividendo', 'Mixtures'],
      concepts: [],
      subTopics: [
        {
          id: 'rp-formulas',
          title: '1. Formulas',
          description:
            'Core ratio & proportion definitions, fourth/third/mean proportion, componendo-dividendo, income/savings, combining ratios, and % changes.',
          tags: ['Formulas', 'Proportions', 'Combining Ratios'],
          concepts: [
            {
              id: 'rp-basic-and-proportions',
              title: 'Ratio, Proportion & Fourth / Third / Mean Proportion',
              summary:
                'Comparing quantities as a/b, equal ratios in proportion, and finding fourth, third, and mean proportions.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Ratio', 'Proportion', 'Fourth', 'Third', 'Mean'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Ratio',
                },
                {
                  type: 'formula',
                  label: 'Ratio Definition',
                  expression: 'a : b = \\frac{a}{b}',
                  explanation:
                    'A ratio compares two quantities of the **same type**.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'If Boys : Girls = 20 : 10, express the ratio in simplest form.',
                  steps: [
                    'Divide both terms by 10: 20 : 10 = 2 : 1',
                    'Meaning: For every 2 boys, there is 1 girl.',
                  ],
                  answer: '2 : 1',
                },
                {
                  type: 'heading',
                  text: 'Proportion',
                },
                {
                  type: 'formula',
                  label: 'Proportion Rule',
                  expression: 'a : b = c : d   ⇒   \\frac{a}{b} = \\frac{c}{d}',
                  explanation:
                    'When two ratios are equal, they are said to be **in proportion**.',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question: 'Check whether 20 : 10 and 34 : 17 are in proportion.',
                  steps: [
                    '\\frac{20}{10} = 2   and   \\frac{34}{17} = 2',
                    'Since both ratios are equal, they are in proportion.',
                  ],
                  answer: '20 : 10 = 34 : 17 (In Proportion)',
                },
                {
                  type: 'heading',
                  text: 'Fourth, Third & Mean Proportion',
                },
                {
                  type: 'formula',
                  label: 'Fourth Proportion (a : b = c : x)',
                  expression: 'x = \\frac{bc}{a}',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question: 'Find the fourth proportion for 2 : 4 = 3 : x.',
                  steps: ['2x = 4 × 3 → x = \\frac{12}{2} = 6'],
                  answer: 'x = 6',
                },
                {
                  type: 'formula',
                  label: 'Third Proportion (a : b = b : x)',
                  expression: 'x = \\frac{b^2}{a}',
                },
                {
                  type: 'problem',
                  number: 'Ex 4',
                  question: 'Find the third proportion for 2 : 4 = 4 : x.',
                  steps: ['2x = 4 × 4 → x = \\frac{16}{2} = 8'],
                  answer: 'x = 8',
                },
                {
                  type: 'formula',
                  label: 'Mean Proportion (a : x = x : b)',
                  expression: 'x^2 = ab   ⇒   x = √(ab)',
                },
                {
                  type: 'problem',
                  number: 'Ex 5',
                  question: 'Find the mean proportion for 4 : x = x : 25.',
                  steps: ['x = √(4 × 25) = √100 = 10'],
                  answer: 'x = 10',
                },
              ],
            },
            {
              id: 'rp-componendo-dividendo-income',
              title: 'Componendo, Dividendo & Income–Expenditure Ratio',
              summary:
                'Proportion transformation rules (Componendo, Dividendo, Componendo & Dividendo) and income/expenditure/savings ratios.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Componendo', 'Dividendo', 'Savings Ratio'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Componendo & Dividendo Rules',
                },
                {
                  type: 'formula',
                  label: 'Componendo (Given a/b = c/d)',
                  expression: '\\frac{a + b}{b} = \\frac{c + d}{d}',
                },
                {
                  type: 'formula',
                  label: 'Dividendo (Given a/b = c/d)',
                  expression: '\\frac{a − b}{b} = \\frac{c − d}{d}',
                },
                {
                  type: 'formula',
                  label: 'Componendo and Dividendo (Given a/b = c/d)',
                  expression: '\\frac{a + b}{a − b} = \\frac{c + d}{c − d}',
                },
                {
                  type: 'heading',
                  text: 'Income Ratio and Expenditure Ratio',
                },
                {
                  type: 'formula',
                  label: 'Income & Savings Relationship',
                  expression:
                    'Savings = Income − Expenditure     |     Income = Expenditure + Savings',
                },
                {
                  type: 'formula',
                  label: 'Savings Ratio (Income a:b, Expenditure c:d)',
                  expression: 'Savings Ratio = (a − c) : (b − d)',
                  explanation:
                    'Applied after converting both ratios (`a:b` and `c:d`) to a **common scale**.',
                },
              ],
            },
            {
              id: 'rp-sharing-combining-changes',
              title: 'Sharing, Combining Ratios & Increase / Decrease',
              summary:
                'Dividing totals across 3 parts, merging two ratios (A:B and B:C), and scaling ratios by values or percentages.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Three Quantities', 'Combine Ratios', 'Percentage Change'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Ratio of Three Quantities',
                },
                {
                  type: 'formula',
                  label: 'Individual Shares (A : B : C = a : b : c)',
                  expression:
                    'A = \\frac{a}{a + b + c} × Total   |   B = \\frac{b}{a + b + c} × Total   |   C = \\frac{c}{a + b + c} × Total',
                  explanation: 'Total parts = `a + b + c`.',
                },
                {
                  type: 'heading',
                  text: 'Combining Two Ratios',
                },
                {
                  type: 'formula',
                  label: 'Given A : B = p : q and B : C = r : s',
                  expression: 'A : B : C = (p × r) : (q × r) : (q × s)',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question: 'Combine A : B = 2 : 3 and B : C = 4 : 5.',
                  steps: [
                    'A : B : C = (2 × 4) : (3 × 4) : (3 × 5)',
                    'A : B : C = 8 : 12 : 15',
                  ],
                  answer: '8 : 12 : 15',
                },
                {
                  type: 'heading',
                  text: 'Increase or Decrease in Ratio',
                },
                {
                  type: 'formula',
                  label: 'Adding / Subtracting Values (Original Ratio a : b)',
                  expression:
                    'Increase by x, y: (a + x) : (b + y)     |     Decrease by x, y: (a − x) : (b − y)',
                },
                {
                  type: 'formula',
                  label: 'Percentage Increase & Decrease',
                  expression:
                    'New Value = Original × \\frac{100 + Increase %}{100}     |     New Value = Original × \\frac{100 − Decrease %}{100}',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'If x increases by 20% and y increases by 30%, find the new ratio.',
                  steps: [
                    'New x = x × \\frac{120}{100} = 1.2x',
                    'New y = y × \\frac{130}{100} = 1.3y',
                    'New ratio = 1.2x : 1.3y',
                  ],
                  answer: '1.2x : 1.3y',
                },
              ],
            },
          ],
        },
        {
          id: 'rp-sample-questions',
          title: '2. Sample Questions',
          description:
            '14 worked sample questions covering shares, combined ratios, proportions, salaries, mixtures, coins, burning candles, and royalties.',
          tags: ['Sample Questions', 'Q1 – Q14', 'Worked Solutions'],
          concepts: [
            {
              id: 'rp-questions-1-to-5',
              title: 'Shares, Combined Ratios & Proportions (Q1 – Q5)',
              summary:
                'Dividing sums by ratio, combining A:B and B:C, matching A:B:C:D, decimal proportions, and fraction equality.',
              difficulty: 'Beginner',
              estimatedMinutes: 10,
              tags: ['Q1 – Q5', 'Shares', 'Proportions'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'A sum is divided among A, B and C in the ratio 2:3:5. If the total amount is ₹1,000, find their individual shares.',
                  steps: [
                    'Total parts: 2 + 3 + 5 = 10',
                    'One part: \\frac{1000}{10} = 100',
                    'A = 2 × 100 = ₹200  |  B = 3 × 100 = ₹300  |  C = 5 × 100 = ₹500',
                  ],
                  answer: 'A = ₹200, B = ₹300, C = ₹500',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'The sum of three numbers is 98. The ratio of the first to the second is 2:3, and the ratio of the second to the third is 5:8. Find the second number.',
                  steps: [
                    'Given: A : B = 2 : 3 ; B : C = 5 : 8',
                    'LCM of 3 and 5 = 15 → Make common term B equal: A : B = 10 : 15 ; B : C = 15 : 24',
                    'Combined ratio: A : B : C = 10 : 15 : 24',
                    'Total parts: 10 + 15 + 24 = 49 → One part: \\frac{98}{49} = 2',
                    'Second number: B = 15 × 2 = 30',
                  ],
                  answer: '30',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'If A:B = 1:2, B:C = 2:3 and C:D = 3:4, find A:B:C:D.',
                  steps: [
                    'The common terms (B = 2, C = 3) already match.',
                    'A : B : C : D = 1 : 2 : 3 : 4',
                  ],
                  answer: '1 : 2 : 3 : 4',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question: 'If 0.75:x = 5:8, find x.',
                  steps: [
                    '\\frac{0.75}{x} = \\frac{5}{8} → 5x = 0.75 × 8 → 5x = 6',
                    'x = \\frac{6}{5} = 1.2',
                  ],
                  answer: 'x = 1.2',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    "A and B together have ₹1,210. If one-fifth of A's amount is equal to one-sixth of B's amount, find B's amount.",
                  steps: [
                    '\\frac{A}{5} = \\frac{B}{6} → 6A = 5B → A : B = 5 : 6',
                    'Total parts: 5 + 6 = 11',
                    "B's share: B = \\frac{6}{11} × 1210 = ₹660",
                  ],
                  answer: 'B = ₹660',
                },
              ],
            },
            {
              id: 'rp-questions-6-to-9',
              title: 'Distribution, Seats, Salaries & Numbers (Q6 – Q9)',
              summary:
                'Difference-based shares, percentage increases on ratios, salary increments, and number subtraction problems.',
              difficulty: 'Intermediate',
              estimatedMinutes: 10,
              tags: ['Q6 – Q9', 'Salaries', 'Percentage Growth'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    "A sum of money is distributed among A, B, C and D in the ratio 5:2:4:3. If C gets ₹1,000 more than D, find B's share.",
                  steps: [
                    'Let the shares be: A = 5x, B = 2x, C = 4x, D = 3x',
                    'Given: C − D = 1000 → 4x − 3x = 1000 → x = 1000',
                    "B's share: B = 2x = 2(1000) = ₹2,000",
                  ],
                  answer: '₹2,000',
                },
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    'Seats for Mathematics, Physics and Biology in a school are in the ratio 5:7:8. There is a proposal to increase these seats by 40%, 50% and 75% respectively. Find the new ratio.',
                  steps: [
                    'Original ratio: 5 : 7 : 8',
                    'Mathematics: 5 × \\frac{140}{100} = 7  |  Physics: 7 × \\frac{150}{100} = 10.5  |  Biology: 8 × \\frac{175}{100} = 14',
                    'New ratio: 7 : 10.5 : 14 → Multiply by 2: 14 : 21 : 28 → Simplify: 2 : 3 : 4',
                  ],
                  answer: '2 : 3 : 4',
                },
                {
                  type: 'problem',
                  number: 'Q8',
                  question:
                    "Salaries of Ravi and Sumit are in the ratio 2:3. If the salary of each is increased by ₹4,000, the new ratio becomes 40:57. Find Sumit's salary after the increase.",
                  steps: [
                    'Original salaries: Ravi = 2x, Sumit = 3x',
                    'After increase: \\frac{3x + 4000}{2x + 4000} = \\frac{57}{40} → 6x = 68000 → x = \\frac{68000}{6}',
                    "Sumit's original salary: 3x = ₹34,000",
                    "Sumit's salary after increase: 34000 + 4000 = ₹38,000",
                  ],
                  answer: '₹38,000',
                },
                {
                  type: 'problem',
                  number: 'Q9',
                  question:
                    'Two numbers are in the ratio 3:5. If 9 is subtracted from each, the new numbers are in the ratio 12:23. Find the smaller number.',
                  steps: [
                    'Let the numbers be 3x and 5x.',
                    'After subtracting 9: \\frac{5x − 9}{3x − 9} = \\frac{23}{12}',
                    '12(5x − 9) = 23(3x − 9) → x = 11',
                    'Smaller number: 3x = 3(11) = 33',
                  ],
                  answer: '33',
                },
              ],
            },
            {
              id: 'rp-questions-10-to-14',
              title: 'Mixtures, Coins, Candles & Linear Models (Q10 – Q14)',
              summary:
                'Mixture dilution, coin denomination ratios, cyclic sum ratios, burning candles, and fixed + variable income.',
              difficulty: 'Intermediate',
              estimatedMinutes: 12,
              tags: ['Q10 – Q14', 'Mixtures', 'Coins', 'Word Problems'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q10',
                  question:
                    'In a mixture of 60 litres, the ratio of milk and water is 2:1. If this ratio is to become 1:2, find the quantity of water to be added.',
                  steps: [
                    'Total mixture = 60 litres',
                    'Milk = \\frac{2}{3} × 60 = 40 L  |  Water = 60 − 40 = 20 L',
                    'Let additional water be x → \\frac{40}{20 + x} = \\frac{1}{2} → 80 = 20 + x → x = 60',
                  ],
                  answer: '60 litres',
                },
                {
                  type: 'problem',
                  number: 'Q11',
                  question:
                    'In a bag, there are coins of 25 paise, 10 paise and 5 paise in the ratio 1:2:3. If the total value is ₹30, find the number of 5-paise coins.',
                  steps: [
                    'Let coins be: 25-paise = x, 10-paise = 2x, 5-paise = 3x',
                    'Total value in paise = 3000',
                    '25x + 10(2x) + 5(3x) = 3000 → 60x = 3000 → x = 50',
                    'Number of 5-paise coins: 3x = 3(50) = 150',
                  ],
                  answer: '150 coins',
                },
                {
                  type: 'problem',
                  number: 'Q12',
                  question:
                    'If (a+b):(b+c):(c+a) = 6:7:8 and a+b+c = 14, find c.',
                  steps: [
                    'Let a + b = 6x ; b + c = 7x ; c + a = 8x',
                    'Adding all three: 2(a + b + c) = 6x + 7x + 8x → 2(14) = 21x → x = \\frac{4}{3}',
                    'c = (a + b + c) − (a + b) → c = 14 − 6x → c = 6',
                  ],
                  answer: '6',
                },
                {
                  type: 'problem',
                  number: 'Q13',
                  question:
                    'Two candles of the same height are lighted at the same time. The first is consumed in 8 hours and the second in 6 hours. Assuming constant burning rates, after how many hours will the ratio of their remaining heights become 2:1?',
                  steps: [
                    'Assume initial height = 24 units.',
                    "First candle's burning rate = \\frac{24}{8} = 3 units/hour",
                    "Second candle's burning rate = \\frac{24}{6} = 4 units/hour",
                    'Let time be x hours → First remaining = 24 − 3x, Second remaining = 24 − 4x',
                    'Given ratio (First : Second): \\frac{24 − 3x}{24 − 4x} = \\frac{2}{1} → x = 4.8 hours',
                  ],
                  answer: '4 hours 48 minutes',
                },
                {
                  type: 'problem',
                  number: 'Q14',
                  question:
                    'A writer gets a fixed amount for his book apart from the royalty that he gets per book sold. He gets ₹30,000 and ₹50,000 for 1,000 and 2,000 books sold respectively. Find his total income if 5,000 books are sold.',
                  steps: [
                    'Let Fixed amount = F, Royalty per book = x.',
                    'For 1,000 books: F + 1000x = 30000   ...(1)',
                    'For 2,000 books: F + 2000x = 50000   ...(2)',
                    'Subtract (1) from (2): 1000x = 20000 → x = 20 (Royalty = ₹20/book)',
                    'Find F: F + 1000(20) = 30000 → F = 10000',
                    'For 5,000 books: Income = F + 5000x = 10000 + 5000(20) = 10000 + 100000 = ₹1,10,000',
                  ],
                  answer: '₹1,10,000',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'partnerships',
      title: 'Partnerships',
      description:
        'Investment & time ratios, profit-sharing models, capital changes, joining/leaving partners, and salary/commission rules.',
      tags: ['Partnerships', 'Capital × Time', 'Active & Sleeping', 'Profit Ratio'],
      concepts: [],
      subTopics: [
        {
          id: 'part-formulas',
          title: '1. Formulas',
          description:
            'Core partnership definitions, 4 basic models, profit distribution rules, time-based changes, and salary/commission formulas.',
          tags: ['Formulas', 'Models', 'Capital Contribution'],
          concepts: [
            {
              id: 'part-basic-concepts-and-profit',
              title: 'Basic Concepts & Profit-Sharing Formulas',
              summary:
                'Investment (Capital), Time Period, C₁T₁ : C₂T₂ profit-sharing rule, and finding individual or total profit.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Capital', 'Time Period', 'Profit Ratio'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Basic Concepts',
                },
                {
                  type: 'list',
                  items: [
                    '**Investment (Capital)**: The amount of money invested by a partner in a business.',
                    '**Time Period**: The duration for which a partner invests money in the business.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Profit-Sharing Formula (Proportional to Investment × Time)',
                  expression: 'Profit Ratio = C_{1}T_{1} : C_{2}T_{2}',
                  explanation:
                    'Where **C** = Capital invested and **T** = Investment duration.',
                },
                {
                  type: 'formula',
                  label: 'Formula to Find Individual Profit',
                  expression:
                    'Individual Profit = \\frac{Individual Ratio}{Sum of Ratios} × Total Profit',
                },
                {
                  type: 'formula',
                  label: 'Formula to Find Total Profit',
                  expression:
                    'Total Profit = \\frac{Individual Profit × Sum of Ratios}{Individual Ratio}',
                },
              ],
            },
            {
              id: 'part-basic-models',
              title: 'Basic Partnership Models (1 – 4)',
              summary:
                'How profit ratio simplifies depending on whether investment and time are equal or different.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Model 1–4', 'Equal Time', 'Equal Capital'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Four Standard Partnership Cases',
                },
                {
                  type: 'table',
                  title: 'Summary of Basic Partnership Models',
                  headers: ['Model', 'Condition', 'Profit Ratio'],
                  rows: [
                    [
                      '**Model 1**',
                      'Equal Investment & Equal Time',
                      '`1 : 1` (Profits are equal)',
                    ],
                    [
                      '**Model 2**',
                      'Different Investment & Equal Time',
                      '$C_{1} : C_{2}$',
                    ],
                    [
                      '**Model 3**',
                      'Equal Investment & Different Time',
                      '$T_{1} : T_{2}$',
                    ],
                    [
                      '**Model 4**',
                      'Different Investment & Different Time',
                      '$C_{1}T_{1} : C_{2}T_{2}$',
                    ],
                  ],
                },
              ],
            },
            {
              id: 'part-time-capital-and-partners',
              title: 'Time-Based Changes, Active/Sleeping & Salary/Commission',
              summary:
                'Joining/leaving partners, capital increases/decreases/withdrawals, active vs sleeping partners, and fixed salary or commission deductions.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Capital Changes', 'Active Partner', 'Salary & Commission'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Time-Based Partnership & Capital Changes',
                },
                {
                  type: 'list',
                  items: [
                    '**Partners Joining at Different Times**: Calculate each partner’s actual active duration, then use `C₁T₁ : C₂T₂`.',
                    '**Partners Leaving at Different Times**: Count only the months the capital remained invested before withdrawal.',
                    '**Capital Increased / Decreased / Withdrawn**: Calculate `Capital × Months` separately for each period and sum them.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Total Capital Contribution Over Changing Periods',
                  expression: 'Capital Contribution = ∑(Capital × Months)',
                },
                {
                  type: 'heading',
                  text: 'Active and Sleeping Partners',
                },
                {
                  type: 'list',
                  items: [
                    '**Active Partner**: Invests capital and manages the business.',
                    '**Sleeping Partner**: Invests capital but does not participate in daily management.',
                    'If no special agreement is mentioned, profit is divided according to **Capital × Time**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Fixed Salary & Commission',
                },
                {
                  type: 'formula',
                  label: 'Fixed Salary to Active Partner',
                  expression: 'Distributable Profit = Total Profit − Salary',
                  explanation:
                    'Deduct the fixed salary from total profit first, then distribute the remaining profit in the agreed ratio.',
                },
                {
                  type: 'formula',
                  label: 'Commission-Based Profit',
                  expression:
                    'Distributable Profit = Total Profit − Commission',
                  explanation:
                    'Deduct the partner’s commission before distributing the remaining profit.',
                },
              ],
            },
          ],
        },
        {
          id: 'part-sample-questions',
          title: '2. Sample Questions',
          description:
            'Worked examples covering ratios, all 4 partnership models, profit distribution, time-based entries/exits, capital changes, and salary/commission.',
          tags: ['Worked Examples', 'Time-Based', 'Capital Changes'],
          concepts: [
            {
              id: 'part-examples-basic-and-models',
              title: 'Basic Concepts & Partnership Models (Ex 1 – Ex 7)',
              summary:
                'Worked examples for investment/time ratios, individual share, and Models 1 through 4.',
              difficulty: 'Beginner',
              estimatedMinutes: 8,
              tags: ['Basic', 'Models 1–4'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'A invests ₹10,000 and B invests ₹20,000. Find their investment ratio.',
                  steps: ['10,000 : 20,000 = 1 : 2'],
                  answer: '1 : 2',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'A invests for 12 months and B invests for 6 months. Find their time ratio.',
                  steps: ['12 : 6 = 2 : 1'],
                  answer: '2 : 1',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'A and B share profit in the ratio 3:2. Total profit is ₹25,000. Find their individual shares.',
                  steps: [
                    'Sum of ratios: 3 + 2 = 5',
                    "A's share: 25,000 × \\frac{3}{5} = ₹15,000",
                    "B's share: 25,000 × \\frac{2}{5} = ₹10,000",
                  ],
                  answer: 'A = ₹15,000, B = ₹10,000',
                },
                {
                  type: 'problem',
                  number: 'Ex 4 (Model 1)',
                  question:
                    'A and B invest ₹10,000 each for 12 months. Total profit = ₹20,000. Find each share.',
                  steps: [
                    'Equal investment & equal time → Profit ratio = 1 : 1',
                    'Each partner receives: \\frac{20,000}{2} = ₹10,000',
                  ],
                  answer: '₹10,000 each',
                },
                {
                  type: 'problem',
                  number: 'Ex 5 (Model 2)',
                  question:
                    'A invests ₹20,000 and B invests ₹30,000 for 12 months. Total profit = ₹25,000. Find their shares.',
                  steps: [
                    'Profit ratio: 20,000 : 30,000 = 2 : 3',
                    "A's share: 25,000 × \\frac{2}{5} = ₹10,000",
                    "B's share: 25,000 × \\frac{3}{5} = ₹15,000",
                  ],
                  answer: 'A = ₹10,000, B = ₹15,000',
                },
                {
                  type: 'problem',
                  number: 'Ex 6 (Model 3)',
                  question:
                    'A invests ₹10,000 for 12 months and B invests ₹10,000 for 6 months. Total profit = ₹18,000. Find their shares.',
                  steps: [
                    'Profit ratio: 12 : 6 = 2 : 1',
                    "A's share: 18,000 × \\frac{2}{3} = ₹12,000",
                    "B's share: 18,000 × \\frac{1}{3} = ₹6,000",
                  ],
                  answer: 'A = ₹12,000, B = ₹6,000',
                },
                {
                  type: 'problem',
                  number: 'Ex 7 (Model 4)',
                  question:
                    'A invests ₹20,000 for 12 months and B invests ₹30,000 for 8 months. Total profit = ₹30,000. Find each share.',
                  steps: [
                    "A's investment × time: 20,000 × 12 = 2,40,000",
                    "B's investment × time: 30,000 × 8 = 2,40,000",
                    'Profit ratio: 1 : 1 → Each receives: \\frac{30,000}{2} = ₹15,000',
                  ],
                  answer: '₹15,000 each',
                },
              ],
            },
            {
              id: 'part-examples-distribution-and-time',
              title: 'Profit Distribution & Time-Based Partnerships (Q1 – Q6)',
              summary:
                'Finding total profit, unknown investment/profit, partners joining/leaving mid-year, and multi-duration partnerships.',
              difficulty: 'Intermediate',
              estimatedMinutes: 10,
              tags: ['Profit Distribution', 'Joining/Leaving', 'Different Durations'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'A and B share profit in the ratio 3:5. A receives ₹12,000. Find the total profit.',
                  steps: [
                    'Sum of ratios: 3 + 5 = 8',
                    'Total Profit = 12,000 × \\frac{8}{3} = ₹32,000',
                  ],
                  answer: '₹32,000',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    "A invests ₹20,000 for 12 months. B invests for 12 months. Their profit ratio is 2:3. Find B's investment.",
                  steps: [
                    'Since time is equal: 20,000 : B = 2 : 3',
                    'B = 20,000 × \\frac{3}{2} = ₹30,000',
                  ],
                  answer: 'B = ₹30,000',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    "A and B share profit in the ratio 4:7. A receives ₹16,000. Find B's share.",
                  steps: ['B = 16,000 × \\frac{7}{4} = ₹28,000'],
                  answer: 'B = ₹28,000',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'A starts a business with ₹20,000. B joins after 4 months with ₹30,000. Find their profit-sharing ratio at the end of 1 year.',
                  steps: [
                    "A's duration = 12 months  |  B's duration = 12 − 4 = 8 months",
                    'A : B = 20,000 × 12 : 30,000 × 8 = 2,40,000 : 2,40,000',
                  ],
                  answer: '1 : 1',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'A invests ₹15,000 for 12 months. B invests ₹20,000 but leaves after 6 months. Find their profit ratio.',
                  steps: [
                    'A : B = 15,000 × 12 : 20,000 × 6 = 1,80,000 : 1,20,000',
                  ],
                  answer: '3 : 2',
                },
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    'A invests ₹10,000 for 12 months, B invests ₹15,000 for 8 months, and C invests ₹20,000 for 6 months. Find the profit-sharing ratio.',
                  steps: [
                    'A : B : C = 10,000 × 12 : 15,000 × 8 : 20,000 × 6',
                    '= 1,20,000 : 1,20,000 : 1,20,000',
                  ],
                  answer: '1 : 1 : 1',
                },
              ],
            },
            {
              id: 'part-examples-capital-salary-commission',
              title: 'Capital Changes, Active/Sleeping, Salary & Commission (Q7 – Q13)',
              summary:
                'Worked problems on mid-year capital addition, increase/decrease/withdrawal, sleeping partners, fixed salary, and commission.',
              difficulty: 'Intermediate',
              estimatedMinutes: 12,
              tags: ['Capital Changes', 'Salary', 'Commission'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    'A invests ₹20,000 initially. After 6 months, he adds ₹10,000. Find his total investment contribution for 12 months.',
                  steps: [
                    'First 6 months: 20,000 × 6 = 1,20,000',
                    'Next 6 months: 30,000 × 6 = 1,80,000',
                    'Total contribution = 1,20,000 + 1,80,000 = 3,00,000',
                  ],
                  answer: '3,00,000',
                },
                {
                  type: 'problem',
                  number: 'Q8 (Capital Increased)',
                  question:
                    'A invests ₹20,000. After 4 months, he increases his capital to ₹30,000. B invests ₹25,000 for the entire year. Find their profit ratio.',
                  steps: [
                    "A's contribution: 20,000 × 4 + 30,000 × 8 = 3,20,000",
                    "B's contribution: 25,000 × 12 = 3,00,000",
                    'Profit ratio: 3,20,000 : 3,00,000 = 16 : 15',
                  ],
                  answer: '16 : 15',
                },
                {
                  type: 'problem',
                  number: 'Q9 (Capital Decreased)',
                  question:
                    'A invests ₹40,000 initially. After 6 months, he reduces his capital to ₹20,000. B invests ₹30,000 throughout the year. Find their profit ratio.',
                  steps: [
                    "A's contribution: 40,000 × 6 + 20,000 × 6 = 3,60,000",
                    "B's contribution: 30,000 × 12 = 3,60,000",
                    'Profit ratio: 3,60,000 : 3,60,000 = 1 : 1',
                  ],
                  answer: '1 : 1',
                },
                {
                  type: 'problem',
                  number: 'Q10 (Capital Withdrawal)',
                  question:
                    'A invests ₹30,000 for 12 months. B invests ₹40,000 but withdraws ₹20,000 after 6 months. Find their profit ratio.',
                  steps: [
                    "A's contribution: 30,000 × 12 = 3,60,000",
                    "B's contribution: 40,000 × 6 + 20,000 × 6 = 3,60,000",
                    'Profit ratio: 3,60,000 : 3,60,000 = 1 : 1',
                  ],
                  answer: '1 : 1',
                },
                {
                  type: 'problem',
                  number: 'Q11 (Active & Sleeping Partners)',
                  question:
                    'A invests ₹40,000 and manages the business. B invests ₹60,000 as a sleeping partner. Both invest for 12 months. Total profit = ₹50,000. Find their shares.',
                  steps: [
                    'Profit ratio: 40,000 : 60,000 = 2 : 3',
                    "A's share: 50,000 × \\frac{2}{5} = ₹20,000",
                    "B's share: 50,000 × \\frac{3}{5} = ₹30,000",
                  ],
                  answer: 'A = ₹20,000, B = ₹30,000',
                },
                {
                  type: 'problem',
                  number: 'Q12 (Fixed Salary)',
                  question:
                    'A and B invest in the ratio 2:3. Total profit = ₹50,000. A receives a fixed salary of ₹5,000. Find their total earnings.',
                  steps: [
                    'Remaining profit: 50,000 − 5,000 = 45,000',
                    "A's profit share: 45,000 × \\frac{2}{5} = ₹18,000",
                    "B's profit share: 45,000 × \\frac{3}{5} = ₹27,000",
                    "A's total earning: 18,000 + 5,000 = ₹23,000  |  B's total earning = ₹27,000",
                  ],
                  answer: 'A = ₹23,000, B = ₹27,000',
                },
                {
                  type: 'problem',
                  number: 'Q13 (Commission-Based Profit)',
                  question:
                    'Total profit = ₹60,000. A receives 10% commission on total profit. Remaining profit is shared in the ratio 2:3. Find their total earnings.',
                  steps: [
                    "A's commission: 10% × 60,000 = ₹6,000",
                    'Remaining profit: 60,000 − 6,000 = ₹54,000',
                    "A's profit share: 54,000 × \\frac{2}{5} = ₹21,600",
                    "B's profit share: 54,000 × \\frac{3}{5} = ₹32,400",
                    "A's total earning: 21,600 + 6,000 = ₹27,600  |  B's total earning = ₹32,400",
                  ],
                  answer: 'A = ₹27,600, B = ₹32,400',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'probability',
      title: 'Probability',
      description:
        "Core probability laws, conditional probability, Bayes' theorem, dice/coin/card reference tables, and 20 worked sample questions.",
      tags: ['Probability', 'Dice & Coins', 'Cards', "Bayes' Theorem"],
      concepts: [],
      subTopics: [
        {
          id: 'prob-formulas',
          title: '1. Formulas',
          description:
            "Basic formula, probability rules (complement, addition, multiplication, conditional, Bayes' theorem), and Dice, Coin & Card tables.",
          tags: ['Formulas', 'Probability Rules', 'Dice/Coins/Cards'],
          concepts: [
            {
              id: 'prob-basic-rules-and-bayes',
              title: "Basic Formula, Terms, Rules & Bayes' Theorem",
              summary:
                "Sample space, probability range, complement, addition & multiplication rules, conditional probability, and Bayes' theorem.",
              difficulty: 'Beginner',
              estimatedMinutes: 7,
              tags: ['P(E)', 'Complement', 'Addition/Multiplication', 'Bayes'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'What Is Probability?',
                  text: '**Probability** tells the chance of an event occurring. Always lies in the range `0 ≤ P(E) ≤ 1`.',
                },
                {
                  type: 'formula',
                  label: 'Basic Probability Formula',
                  expression: 'P(E) = \\frac{Favourable Outcomes}{Total Outcomes}',
                },
                {
                  type: 'list',
                  title: 'Basic Terms',
                  items: [
                    '**Experiment**: Action performed (rolling a die, tossing a coin).',
                    '**Outcome**: Result obtained.',
                    '**Sample Space**: Set of all possible outcomes.',
                    '**Event (E)**: Desired outcome.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Complement Rule',
                },
                {
                  type: 'formula',
                  label: 'Probability of Event NOT Occurring',
                  expression: "P(A') = 1 − P(A)",
                  explanation:
                    'Example: Probability of not getting `1` on a die is $P(Not 1) = \\frac{5}{6}$ → General for `n` throws: $P(Not getting 1) = (\\frac{5}{6})^n$.',
                },
                {
                  type: 'table',
                  title: 'Not Getting 1 in Multiple Throws',
                  headers: ['Throws', 'Probability'],
                  rows: [
                    ['1 throw', '$\\frac{5}{6}$'],
                    ['2 throws', '$(\\frac{5}{6})^2 = \\frac{25}{36}$'],
                    ['3 throws', '$(\\frac{5}{6})^3 = \\frac{125}{216}$'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Addition Rule',
                },
                {
                  type: 'formula',
                  label: '(i) Mutually Exclusive Events (Cannot happen together)',
                  expression: 'P(A ∪ B) = P(A) + P(B)',
                  explanation:
                    'Example: Getting `2` and `5` on the same die roll.',
                },
                {
                  type: 'formula',
                  label:
                    '(ii) Non-Mutually Exclusive Events (Both can happen together)',
                  expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
                },
                {
                  type: 'heading',
                  text: 'Multiplication Rule',
                },
                {
                  type: 'formula',
                  label: '(i) Independent Events (One does not affect the other)',
                  expression: 'P(A ∩ B) = P(A) × P(B)',
                },
                {
                  type: 'formula',
                  label: '(ii) Dependent Events (One affects the other)',
                  expression: 'P(A ∩ B) = P(A) × P(B|A)',
                },
                {
                  type: 'heading',
                  text: "Conditional Probability & Bayes' Theorem",
                },
                {
                  type: 'formula',
                  label: 'Conditional Probability (A when B is already known)',
                  expression: 'P(A|B) = \\frac{P(A ∩ B)}{P(B)}',
                },
                {
                  type: 'formula',
                  label: "Bayes' Theorem",
                  expression: 'P(A|B) = \\frac{P(B|A) × P(A)}{P(B)}',
                },
              ],
            },
            {
              id: 'prob-dice-coins-cards-concepts',
              title: 'Dice, Coins & Cards Reference Concepts',
              summary:
                'Total outcomes and sum tables for 1, 2, and 3 dice, coin toss sample spaces (2^n), and 52-card deck breakdown.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Dice Sums', 'Coin Tosses', '52 Cards'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Dice Concepts',
                },
                {
                  type: 'list',
                  title: 'One Die',
                  items: [
                    'Total outcomes = **6**',
                    'Probability of a specific number = $\\frac{1}{6}$',
                  ],
                },
                {
                  type: 'table',
                  title: 'Two Dice (Total Outcomes = 6² = 36)',
                  headers: ['Sum', 'Ways', 'Sum', 'Ways'],
                  rows: [
                    ['2', '1', '8', '5'],
                    ['3', '2', '9', '4'],
                    ['4', '3', '10', '3'],
                    ['5', '4', '11', '2'],
                    ['6', '5', '12', '1'],
                    ['7', '6', '—', '—'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Three Dice (Total Outcomes = 6³ = 216)',
                  headers: ['Sum', 'Ways', 'Sum', 'Ways'],
                  rows: [
                    ['3', '1', '11', '27'],
                    ['4', '3', '12', '25'],
                    ['5', '6', '13', '21'],
                    ['6', '10', '14', '15'],
                    ['7', '15', '15', '10'],
                    ['8', '21', '16', '6'],
                    ['9', '25', '17', '3'],
                    ['10', '27', '18', '1'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Toss (Coin) Concepts',
                },
                {
                  type: 'formula',
                  label: 'Total Coin Outcomes (n Coins)',
                  expression: 'Total Outcomes = 2^n',
                },
                {
                  type: 'list',
                  items: [
                    '**2 Coins (Total = 4)**: `HH, HT, TH, TT`',
                    '**3 Coins (Total = 8)**: `HHH, HHT, HTH, THH, HTT, THT, TTH, TTT`',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Cards Concept (Standard 52-Card Deck)',
                },
                {
                  type: 'table',
                  title: 'Suit Breakdown',
                  headers: ['Type', 'Number of Cards'],
                  rows: [
                    ['Hearts', '13'],
                    ['Diamonds', '13'],
                    ['Spades', '13'],
                    ['Clubs', '13'],
                    ['**Total**', '**52**'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Face Cards (Total = 12)',
                  items: ['Jack (J) = **4**', 'Queen (Q) = **4**', 'King (K) = **4**'],
                },
              ],
            },
          ],
        },
        {
          id: 'prob-sample-questions',
          title: '2. Sample Questions',
          description:
            '20 worked sample questions divided across Coin Tosses, Dice Throws, Playing Cards, and Two-Colour Balls.',
          tags: ['Coins', 'Dice', 'Cards', 'Balls', 'Worked Solutions'],
          concepts: [
            {
              id: 'prob-coin-questions',
              title: 'Coin Concept Questions (Q1 – Q4)',
              summary:
                'Finding probabilities of exact heads or tails across 2, 3, and 4 simultaneous coin tosses.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Coins', 'Q1 – Q4'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'Three coins are tossed. Find the probability of getting exactly two heads.',
                  steps: [
                    'Total outcomes = 2^3 = 8',
                    'Favourable outcomes: HHT, HTH, THH (3)',
                    'P = \\frac{3}{8}',
                  ],
                  answer: '\\frac{3}{8}',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'Two coins are tossed simultaneously. Find the probability of getting both heads.',
                  steps: [
                    'Total outcomes = 4',
                    'Favourable outcome = HH (1)',
                    'P = \\frac{1}{4}',
                  ],
                  answer: '\\frac{1}{4}',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'Two coins are tossed simultaneously. Find the probability of getting exactly one tail.',
                  steps: [
                    'Total outcomes = 4',
                    'Favourable outcomes: HT, TH (2)',
                    'P = \\frac{2}{4} = \\frac{1}{2}',
                  ],
                  answer: '\\frac{1}{2}',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'Four coins are tossed once. Find the probability of getting exactly 3 tails.',
                  steps: [
                    'Total outcomes: 2^4 = 16',
                    'Favourable outcomes = 4',
                    'P = \\frac{4}{16} = \\frac{1}{4}',
                  ],
                  answer: '\\frac{1}{4}',
                },
              ],
            },
            {
              id: 'prob-dice-questions',
              title: 'Dice Questions (Q1 – Q7)',
              summary:
                'Sums, doublets, and prime outcomes across 1, 2, and 3 dice throws.',
              difficulty: 'Beginner',
              estimatedMinutes: 8,
              tags: ['Dice', 'Q1 – Q7'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'In a single throw of 2 dice, find the probability of getting a total of 3 or 5.',
                  steps: [
                    'Sum 3: (1,2), (2,1)  |  Sum 5: (1,4), (2,3), (3,2), (4,1)',
                    'Total outcomes = 36  |  Favourable outcomes = 6',
                    'P = \\frac{6}{36} = \\frac{1}{6}',
                  ],
                  answer: '\\frac{1}{6}',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'In a single throw of 2 dice, find the probability of getting a total of 12.',
                  steps: [
                    'Total outcomes = 36  |  Favourable outcome = (6,6) (1)',
                    'P = \\frac{1}{36}',
                  ],
                  answer: '\\frac{1}{36}',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'In a single throw of 2 dice, find the probability of getting a total of 11.',
                  steps: [
                    'Total outcomes = 36  |  Favourable outcomes = (5,6), (6,5) (2)',
                    'P = \\frac{2}{36} = \\frac{1}{18}',
                  ],
                  answer: '\\frac{1}{18}',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'In a single throw of 2 dice, what is the probability of getting doublets?',
                  steps: [
                    'Doublets: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6)',
                    'Total outcomes = 36  |  Favourable outcomes = 6',
                    'P = \\frac{6}{36} = \\frac{1}{6}',
                  ],
                  answer: '\\frac{1}{6}',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'In a single throw of 3 dice, find the probability of getting a total of 5.',
                  steps: [
                    'Total outcomes = 216  |  Favourable outcomes = 6',
                    'P = \\frac{6}{216} = \\frac{1}{36}',
                  ],
                  answer: '\\frac{1}{36}',
                },
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    'A die is thrown. What is the probability that the number obtained is a prime number?',
                  steps: [
                    'Total outcomes = 6  |  Favourable outcomes = (2, 3, 5) (3)',
                    'P = \\frac{3}{6} = \\frac{1}{2}',
                  ],
                  answer: '\\frac{1}{2}',
                },
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    'Find the probability of getting a total of 8 in a single throw with two dice.',
                  steps: [
                    'Total outcomes = 36',
                    'Favourable outcomes = (2,6), (3,5), (4,4), (5,3), (6,2) (5)',
                    'P = \\frac{5}{36}',
                  ],
                  answer: '\\frac{5}{36}',
                },
              ],
            },
            {
              id: 'prob-cards-questions',
              title: 'Cards Questions (Q1 – Q5)',
              summary:
                'Drawing black cards, queens, specific aces, and union events (king or spade, red or king) from a 52-card deck.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Cards', 'Q1 – Q5', '52-Card Deck'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Standard Deck',
                  text: 'Total cards in a well-shuffled pack = **52**.',
                },
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'One card is drawn at random from a shuffled pack of 52 cards. What is the probability of picking a black card?',
                  steps: ['Black cards = 26', 'P = \\frac{26}{52} = \\frac{1}{2}'],
                  answer: '\\frac{1}{2}',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'One card is drawn from a pack of 52 cards. What is the probability of picking a queen?',
                  steps: [
                    'Total queens = 4',
                    'P = \\frac{4}{52} = \\frac{1}{13}',
                  ],
                  answer: '\\frac{1}{13}',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'One card is drawn at random from a shuffled pack of 52 cards. What is the probability of picking an ace of spades or an ace of diamonds?',
                  steps: [
                    'Favourable cards = 2',
                    'P = \\frac{2}{52} = \\frac{1}{26}',
                  ],
                  answer: '\\frac{1}{26}',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'One card is drawn at random from a shuffled pack of 52 cards. What is the probability that the card is either a king or a spade?',
                  steps: [
                    'Kings = 4  |  Spades = 13  |  Common card (King of Spades) = 1',
                    'P = \\frac{4 + 13 − 1}{52} = \\frac{16}{52} = \\frac{4}{13}',
                  ],
                  answer: '\\frac{4}{13}',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'A person draws a card from a well-shuffled deck. Find the probability that the card is either red or a king.',
                  steps: [
                    'Red cards = 26  |  Black kings = 2',
                    'P = \\frac{26 + 2}{52} = \\frac{28}{52} = \\frac{7}{13}',
                  ],
                  answer: '\\frac{7}{13}',
                },
              ],
            },
            {
              id: 'prob-two-colour-balls-questions',
              title: 'Two-Colour Balls Questions (Q1 – Q4)',
              summary:
                'Combination-based selection probability from a bag of 6 red and 4 yellow balls.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Balls', 'nCr Probability', 'At Least One'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Bag Contents',
                  text: 'A bag contains **6 red balls** and **4 yellow balls** (**Total balls = 10**).',
                },
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'Three balls are picked at random. What is the probability that 2 are red and 1 is yellow?',
                  steps: [
                    'P = \\frac{^{6}C_{2} × ^{4}C_{1}}{^{10}C_{3}} = \\frac{15 × 4}{120} = \\frac{1}{2}',
                  ],
                  answer: '\\frac{1}{2}',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'Three balls are picked at random. What is the probability that exactly 1 is red?',
                  steps: [
                    'P = \\frac{^{6}C_{1} × ^{4}C_{2}}{^{10}C_{3}} = \\frac{6 × 6}{120} = \\frac{3}{10}',
                  ],
                  answer: '\\frac{3}{10}',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'Three balls are picked at random. What is the probability that none is red?',
                  steps: [
                    'P = \\frac{^{4}C_{3}}{^{10}C_{3}} = \\frac{4}{120} = \\frac{1}{30}',
                  ],
                  answer: '\\frac{1}{30}',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'Four balls are picked at random. What is the probability that at least one is red?',
                  steps: [
                    'P(At least one red) = 1 − P(No red)',
                    '= 1 − \\frac{^{6}C_{3}}{^{10}C_{3}} = 1 − \\frac{20}{120} = \\frac{5}{6}',
                  ],
                  answer: '\\frac{5}{6}',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'averages',
      title: 'Averages',
      description:
        'Core average formulas, consecutive/odd/even numbers, removal/missing/addition/replacement, combined groups, ages, and word problems.',
      tags: ['Averages', 'Consecutive Numbers', 'Combined Average', 'Ages'],
      concepts: [
        {
          id: 'avg-basic-and-consecutive',
          title: 'Basic Average & Consecutive Numbers',
          summary:
            'Equal distribution formula, derived Sum & Count formulas, consecutive range average (L to R), and basic examples.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          tags: ['Average', 'Consecutive Numbers'],
          blocks: [
            {
              type: 'callout',
              variant: 'note',
              title: 'What Is an Average?',
              text: '**Average** is the equal distribution of the total value among the given observations.',
            },
            {
              type: 'formula',
              label: 'Basic Average Formula',
              expression:
                'Average = \\frac{Sum of Observations}{Number of Observations}',
            },
            {
              type: 'formula',
              label: 'Derived Formulas',
              expression:
                'Sum = Average × Number     |     Number = \\frac{Sum}{Average}',
            },
            {
              type: 'heading',
              text: 'Average of Consecutive Numbers (L to R)',
            },
            {
              type: 'formula',
              label: 'Consecutive Integers Average & Count',
              expression:
                'Average = \\frac{L + R}{2}     |     N = R − L + 1',
              explanation: 'Where **L** = First number and **R** = Last number.',
            },
            {
              type: 'problem',
              number: 'Ex',
              question:
                'Find the average and number of observations for all integers from 25 to 75.',
              steps: [
                'Average = \\frac{25 + 75}{2} = 50',
                'Number of observations: N = 75 − 25 + 1 = 51',
              ],
              answer: 'Average = 50, N = 51',
            },
            {
              type: 'problem',
              number: 'Q1',
              question: 'Find the average of 10, 20, 30, 40, 50.',
              steps: [
                'Average = \\frac{10 + 20 + 30 + 40 + 50}{5} = \\frac{150}{5} = 30',
              ],
              answer: '30',
            },
            {
              type: 'problem',
              number: 'Q2',
              question:
                'The average marks of 8 students is 65. Find their total marks.',
              steps: ['Sum = 65 × 8 = 520'],
              answer: '520',
            },
          ],
        },
        {
          id: 'avg-odd-even-natural',
          title: 'Average of Natural, Odd & Even Numbers',
          summary:
            'Shortcut formulas and worked examples for first N natural numbers, odd numbers, even numbers, and consecutive series.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          tags: ['Natural Numbers', 'Odd Numbers', 'Even Numbers'],
          blocks: [
            {
              type: 'heading',
              text: 'A. First N Natural Numbers',
            },
            {
              type: 'formula',
              label: 'First N Natural Numbers',
              expression: 'Average = \\frac{N + 1}{2}',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question: 'Find the average of the first 20 natural numbers.',
              steps: ['\\frac{20 + 1}{2} = 10.5'],
              answer: '10.5',
            },
            {
              type: 'heading',
              text: 'B. First N Odd Numbers',
            },
            {
              type: 'formula',
              label: 'First N Odd Numbers',
              expression: 'Average = N',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'Find the average of the first 10 odd numbers (1, 3, 5, ..., 19).',
              steps: ['Average = N = 10'],
              answer: '10',
            },
            {
              type: 'heading',
              text: 'C. First N Even Numbers',
            },
            {
              type: 'formula',
              label: 'First N Even Numbers',
              expression: 'Average = N + 1',
            },
            {
              type: 'problem',
              number: 'Ex 3',
              question:
                'Find the average of the first 10 even numbers (2, 4, 6, ..., 20).',
              steps: ['Average = 10 + 1 = 11'],
              answer: '11',
            },
            {
              type: 'heading',
              text: 'D. Average of Consecutive Odd / Even Numbers',
            },
            {
              type: 'formula',
              label: 'Consecutive Numbers (Odd, Even, or Integers)',
              expression: 'Average = \\frac{First Number + Last Number}{2}',
            },
            {
              type: 'problem',
              number: 'Ex 4',
              question: 'Find the average of 11, 12, 13, 14, 15.',
              steps: ['\\frac{11 + 15}{2} = 13'],
              answer: '13',
            },
            {
              type: 'problem',
              number: 'Ex 5',
              question: 'Find the average of 10, 11, 12, 13, 14, 15.',
              steps: ['\\frac{10 + 15}{2} = 12.5'],
              answer: '12.5',
            },
          ],
        },
        {
          id: 'avg-removal-missing-required',
          title: 'Removal, Missing & Required Number',
          summary:
            'Calculating new average after removing a number, finding a missing value, and finding the value needed to hit a target average.',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          tags: ['Removal', 'Missing Number', 'Required Value'],
          blocks: [
            {
              type: 'heading',
              text: 'Removal of a Number',
            },
            {
              type: 'formula',
              label: 'New Average After Removing x',
              expression: 'New Average = \\frac{na − x}{n − 1}',
              explanation:
                'Where **a** = Original average, **x** = Removed number, and **n** = Original count.',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question:
                'The average of 6 numbers is 25. One number 40 is removed. Find the new average.',
              steps: [
                'Original sum: 6 × 25 = 150',
                'Remaining sum: 150 − 40 = 110',
                'New average: \\frac{110}{5} = 22',
              ],
              answer: '22',
            },
            {
              type: 'heading',
              text: 'Finding the Missing Number',
            },
            {
              type: 'formula',
              label: 'Missing Value Formula',
              expression: 'Missing Value = Required Sum − Known Sum',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'The average of 5 numbers is 20. Four numbers are 12, 18, 22, 25. Find the fifth number.',
              steps: [
                'Required sum: 20 × 5 = 100',
                'Known sum: 12 + 18 + 22 + 25 = 77',
                'Missing number: 100 − 77 = 23',
              ],
              answer: '23',
            },
            {
              type: 'heading',
              text: 'Finding the Required Value',
            },
            {
              type: 'formula',
              label: 'Target Average Formula',
              expression:
                'Required Value = (Target Average × New Count) − Current Sum',
            },
            {
              type: 'problem',
              number: 'Ex 3',
              question:
                'The average of 4 numbers is 25. What number should be added to make the average 30?',
              steps: [
                'Current sum: 25 × 4 = 100',
                'Required sum: 30 × 5 = 150',
                'Required number: 150 − 100 = 50',
              ],
              answer: '50',
            },
          ],
        },
        {
          id: 'avg-change-in-average',
          title: 'Change in Average (Addition, Replacement & Sum Shift)',
          summary:
            'Adding a number, replacing a value, multiple additions/removals, and calculating change in total sum.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          tags: ['Addition', 'Replacement', 'Change in Sum'],
          blocks: [
            {
              type: 'heading',
              text: 'Addition of a Number',
            },
            {
              type: 'formula',
              label: 'New Average After Adding x',
              expression: 'New Average = \\frac{na + x}{n + 1}',
              explanation:
                'Where **n** = Original count, **a** = Original average, and **x** = Added number.',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question:
                'The average of 5 numbers is 20. A new number 32 is added. Find the new average.',
              steps: ['\\frac{5(20) + 32}{6} = \\frac{132}{6} = 22'],
              answer: '22',
            },
            {
              type: 'heading',
              text: 'Replacement of a Number',
            },
            {
              type: 'formula',
              label: 'New Average After Replacing y with x',
              expression: 'New Average = a + \\frac{x − y}{n}',
              explanation:
                'Where **a** = Original average, **x** = New number, **y** = Old number, and **n** = Total count.',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'The average of 8 numbers is 30. A number 20 is replaced by 44. Find the new average.',
              steps: ['30 + \\frac{44 − 20}{8} = 30 + 3 = 33'],
              answer: '33',
            },
            {
              type: 'heading',
              text: 'Multiple Additions and Removals',
            },
            {
              type: 'formula',
              label: 'Multiple Changes Formula',
              expression: 'New Average = \\frac{New Total Sum}{New Count}',
            },
            {
              type: 'problem',
              number: 'Ex 3',
              question:
                'The average of 10 students is 60. Two students scoring 70 and 80 join the group. Find the new average.',
              steps: [
                'Original sum: 10 × 60 = 600',
                'New sum: 600 + 70 + 80 = 750  |  New count: 10 + 2 = 12',
                'New average: \\frac{750}{12} = 62.5',
              ],
              answer: '62.5',
            },
            {
              type: 'heading',
              text: 'Increase or Decrease in Average',
            },
            {
              type: 'formula',
              label: 'Change in Total Sum',
              expression: 'Change in Sum = n × Change in Average',
              explanation:
                'When the average changes, the total sum changes accordingly.',
            },
            {
              type: 'problem',
              number: 'Ex 4',
              question:
                'The average of 12 numbers increases by 5. Find the increase in their sum.',
              steps: ['12 × 5 = 60'],
              answer: '60',
            },
            {
              type: 'problem',
              number: 'Ex 5',
              question:
                'The average of 15 students decreases by 3. Find the decrease in total marks.',
              steps: ['15 × 3 = 45'],
              answer: '45',
            },
          ],
        },
        {
          id: 'avg-groups-and-missing-window',
          title: 'Combined Groups & Missing Value Using Two Averages',
          summary:
            'Weighted combined average across two groups and solving overlapping window averages.',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          tags: ['Combined Average', 'Overlapping Windows'],
          blocks: [
            {
              type: 'heading',
              text: 'Average of Two or More Groups',
            },
            {
              type: 'formula',
              label: 'Combined Average Formula',
              expression:
                'Combined Average = \\frac{n_{1}A_{1} + n_{2}A_{2}}{n_{1} + n_{2}}',
              explanation:
                'Where **n₁, n₂** = Number of observations in each group and **A₁, A₂** = Average of each group.',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question:
                'Class A has 20 students with an average of 60 marks. Class B has 30 students with an average of 70 marks. Find the combined average.',
              steps: [
                'Total marks: 20(60) + 30(70) = 1200 + 2100 = 3300',
                'Total students: 20 + 30 = 50',
                'Combined average: \\frac{3300}{50} = 66',
              ],
              answer: '66',
            },
            {
              type: 'heading',
              text: 'Finding a Missing Value Using Two Averages',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'The average temperature from June 9 to June 16 is 11.6°C. The average temperature from June 10 to June 17 is 12.2°C. If the temperature on June 9 was 10.8°C, find the temperature on June 17.',
              steps: [
                'Let sum of temperatures from June 10 to June 16 be S.',
                'First average: \\frac{10.8 + S}{8} = 11.6 → 10.8 + S = 92.8 → S = 82',
                'Second average: \\frac{S + T_{17}}{8} = 12.2 → 82 + T_{17} = 97.6',
                'T_{17} = 15.6°C',
              ],
              answer: 'T_{17} = 15.6°C',
            },
          ],
        },
        {
          id: 'avg-ages-and-applications',
          title: 'Average Age Shifts & Group Applications',
          summary:
            'Average age after or before N years, weighted variable groups (coconut grove), and average cost of remaining items.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          tags: ['Ages', 'Weighted Groups', 'Remaining Cost'],
          blocks: [
            {
              type: 'heading',
              text: 'Average Age After N Years',
            },
            {
              type: 'formula',
              label: 'Future Average Age',
              expression: 'New Average Age = Old Average Age + N',
            },
            {
              type: 'problem',
              number: 'Ex 1',
              question:
                'The average age of 6 people is 25 years. Find their average age after 4 years.',
              steps: ['25 + 4 = 29 years'],
              answer: '29 years',
            },
            {
              type: 'heading',
              text: 'Average Age N Years Ago',
            },
            {
              type: 'formula',
              label: 'Past Average Age',
              expression: 'Past Average Age = Present Average Age − N',
            },
            {
              type: 'problem',
              number: 'Ex 2',
              question:
                'The average age of 8 people is 30 years. Find their average age 5 years ago.',
              steps: ['30 − 5 = 25 years'],
              answer: '25 years',
            },
            {
              type: 'heading',
              text: 'Average of Different Groups',
            },
            {
              type: 'problem',
              number: 'Ex 3',
              question:
                'In a coconut grove: (x + 2) trees yield 60 nuts each, x trees yield 120 nuts each, and (x − 2) trees yield 180 nuts each. If the average yield is 100 nuts per tree, find x.',
              steps: [
                'Average = \\frac{Total Yield}{Total Trees}',
                '\\frac{60(x + 2) + 120x + 180(x − 2)}{(x + 2) + x + (x − 2)} = 100',
                '\\frac{360x − 240}{3x} = 100 → 360x − 240 = 300x → 60x = 240',
                'x = 4',
              ],
              answer: 'x = 4',
            },
            {
              type: 'heading',
              text: 'Average Cost of Remaining Items',
            },
            {
              type: 'problem',
              number: 'Ex 4',
              question:
                '30 horses cost ₹1,50,000 in total. The average cost of 18 horses is ₹4,500. Find the average cost of the remaining horses.',
              steps: [
                'Total cost = ₹1,50,000',
                'Cost of 18 horses = 18 × 4500 = ₹81,000',
                'Cost of remaining horses = 150000 − 81000 = ₹69,000',
                'Remaining horses = 30 − 18 = 12',
                'Average cost = \\frac{69000}{12} = ₹5,750',
              ],
              answer: '₹5,750',
            },
          ],
        },
      ],
    },
    {
      id: 'time-and-work',
      title: 'Time & Work',
      description:
        'Work–rate–time, efficiency ratios, men-days models, alternate days, pipes & cisterns, and work & wages.',
      tags: ['Time & Work', 'Efficiency', 'Pipes & Cisterns', 'Work & Wages'],
      concepts: [],
      subTopics: [
        {
          id: 'tw-core',
          title: '1. Time & Work',
          description:
            'Core work-rate formulas, efficiency ratios, Models 1–5 (men & work), work left, alternate days, and A leaves / B joins.',
          tags: ['Models 1–9', 'Efficiency', 'Men & Work', 'Alternate Days'],
          concepts: [
            {
              id: 'tw-efficiency-models-1-to-4',
              title: 'Work, Rate, Efficiency & Models 1 – 4',
              summary:
                'Work = Rate × Time, inverse efficiency relationship, 1-day work, two people together, and efficiency-to-time ratios.',
              difficulty: 'Beginner',
              estimatedMinutes: 7,
              tags: ['Work = Rate × Time', 'Efficiency', 'Models 1–4'],
              blocks: [
                {
                  type: 'heading',
                  text: '(1) Work = Rate × Time',
                },
                {
                  type: 'list',
                  items: [
                    '**Work** = Total job',
                    '**Rate** = Work done per unit time',
                    '**Time** = Time taken to finish work',
                  ],
                },
                {
                  type: 'heading',
                  text: '(2) Efficiency Concept',
                },
                {
                  type: 'formula',
                  label: 'Efficiency & Time Relationship',
                  expression: 'Efficiency ∝ \\frac{1}{Time}',
                  explanation:
                    'Efficiency means how fast a person works: **Less time → More efficient** | **More time → Less efficient**.',
                },
                {
                  type: 'heading',
                  text: 'Model 1: One Person Working',
                },
                {
                  type: 'formula',
                  label: 'One-Day Work & n-Day Work',
                  expression:
                    '1 day work = \\frac{1}{n}     |     Work in n days = n × (work done per day)',
                  explanation: "If a person finishes work in `n` days.",
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 1)',
                  question:
                    'A can complete a work in 12 days. How much work does he do in 1 day?',
                  steps: ['Efficiency = \\frac{1}{n} = \\frac{1}{12}'],
                  answer: '\\frac{1}{12}',
                },
                {
                  type: 'heading',
                  text: 'Model 2: Two People Working Together',
                },
                {
                  type: 'formula',
                  label: 'Together Time Formula',
                  expression: 'Together Time = \\frac{ab}{a + b}',
                  explanation:
                    'If **A** completes work in `a` days and **B** completes work in `b` days.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 2)',
                  question:
                    'A completes work in 12 days and B completes work in 18 days. Find time taken together to finish the work.',
                  steps: ['\\frac{12 × 18}{12 + 18} = \\frac{216}{30} = 7.2 days'],
                  answer: '7.2 days',
                },
                {
                  type: 'heading',
                  text: 'Model 3: Ratio of Efficiencies',
                },
                {
                  type: 'formula',
                  label: 'Time Ratio vs Efficiency Ratio',
                  expression:
                    'Time Ratio = a : b  ⇔  Efficiency Ratio = b : a     |     Efficiency = x : y  ⇔  Time = y : x',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 3)',
                  question:
                    'A finishes work in 10 days and B finishes work in 15 days. Find their efficiency ratio.',
                  steps: [
                    'Time ratio = 10 : 15 = 2 : 3',
                    'Efficiency ratio = 3 : 2',
                  ],
                  answer: '3 : 2',
                },
                {
                  type: 'heading',
                  text: 'Model 4: Finding Days from Efficiency Ratio',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 4)',
                  question:
                    'Efficiency ratio of A and B is 4 : 5. If A takes 20 days, find B’s days.',
                  steps: [
                    '(1) Efficiency ratio = 4 : 5 → Time ratio = 5 : 4',
                    "(2) 5x → A's days, 4x → B's days",
                    '5x = 20 → x = 4',
                    'B takes 4(4) = 16 days',
                  ],
                  answer: '16 days',
                },
              ],
            },
            {
              id: 'tw-men-and-work-model-5',
              title: 'Men & Work (Model 5 & Examples 1 – 5)',
              summary:
                'Chain rule M₁D₁W₂ = M₂D₂W₁, men joining later, men leaving early, and men–women equivalence.',
              difficulty: 'Intermediate',
              estimatedMinutes: 10,
              tags: ['Model 5', 'Men & Work', 'Chain Rule'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Model 5: Men and Work',
                },
                {
                  type: 'formula',
                  label: 'Men–Days–Work Chain Rule',
                  expression:
                    'M_{1}D_{1}W_{2} = M_{2}D_{2}W_{1}     |     (Same Work)  M_{1}D_{1} = M_{2}D_{2}',
                  explanation:
                    'Where **M₁, M₂** = Initial / New men and **D₁, D₂** = Initial / New days.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    '30 men can complete a work in 12 days. How many days will 18 men take?',
                  steps: [
                    'M_{1} = 30, M_{2} = 18, D_{1} = 12, D_{2} = x',
                    '30 × 12 = 18 × x',
                    'x = \\frac{30 × 12}{18} = 20 days',
                  ],
                  answer: '20 days',
                },
                {
                  type: 'problem',
                  number: 'Ex 2 (Men Join Later)',
                  question:
                    '20 men can finish work in 30 days. After 10 days, 10 more men joined. Find total time to finish the work.',
                  steps: [
                    'S1: Total work = 20 × 30 = 600 units',
                    'S2: Work done in first 10 days = 20 × 10 = 200 units',
                    'S3: Remaining work = 600 − 200 = 400 units',
                    'S4: New workforce = 20 + 10 = 30 men',
                    'S5: Time for remaining work: 400 = 30 × x → x = \\frac{400}{30} = 13\\frac{1}{3} days',
                    'S6: Total Days = 10 + 13\\frac{1}{3} = 23\\frac{1}{3} days',
                  ],
                  answer: '23\\frac{1}{3} days',
                },
                {
                  type: 'problem',
                  number: 'Ex 3 (Men Leave)',
                  question:
                    '24 men complete work in 20 days. After 5 days, 4 men leave. Find total days to finish the work.',
                  steps: [
                    'S1: Total work = 24 × 20 = 480 units',
                    'S2: First 5 days work = 24 × 5 = 120 units',
                    'S3: Remaining work = 480 − 120 = 360 units',
                    'S4: New workforce = 24 − 4 = 20 men',
                    'S5: Days for remaining work: 360 = 20 × Days → Days = \\frac{360}{20} = 18 days',
                    'S6: Total = 5 previous days + 18 new days = 23 days',
                  ],
                  answer: '23 days',
                },
                {
                  type: 'problem',
                  number: 'Ex 4 (Men and Women Work)',
                  question:
                    '2 men = 3 women. 18 men can finish work in 12 days. How many women can finish it in 12 days?',
                  steps: [
                    '1 man = \\frac{3}{2} women',
                    '18 men = 18 × \\frac{3}{2} women = 27 women',
                  ],
                  answer: '27 women',
                },
                {
                  type: 'problem',
                  number: 'Ex 5 (Workforce Reduction)',
                  question:
                    '24 men complete work in 20 days. After 5 days, 4 men leave. Find the remaining and total days.',
                  steps: [
                    'S1: Total work = 24 × 20 = 480 units',
                    'S2: First 5 days work = 24 × 5 = 120 units',
                    'S3: Remaining work = 480 − 120 = 360 units',
                    'S4: New workforce = 24 − 4 = 20 men',
                    'S5: Remaining days = \\frac{360}{20} = 18 days',
                    'S6: Total = 5 + 18 = 23 days',
                  ],
                  answer: '18 remaining days (23 total days)',
                },
              ],
            },
            {
              id: 'tw-work-left-alternate-leaves',
              title: 'Work Left, Alternate Days & A Leaves / B Joins (Models 7 – 9)',
              summary:
                'Fraction of work remaining, 2-day alternate cycle formula, and finding solo days when one worker leaves early.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Model 7', 'Model 8', 'Model 9', 'Alternate Days'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Model 7: Work Left Concept',
                },
                {
                  type: 'formula',
                  label: 'Work Left After D Days (Total Capacity N Days)',
                  expression:
                    'Work Left = 1 − \\frac{D}{N} = \\frac{N − D}{N}',
                  explanation:
                    'Total work = `1 unit`, 1 day work = $\\frac{1}{N}$, `D` days work = $\\frac{D}{N}$.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 7)',
                  question:
                    'A completes work in 10 days. He works for 4 days. How much work is left?',
                  steps: [
                    'A = 10 days → 1 day work = \\frac{1}{10}',
                    '4 days work = \\frac{4}{10}',
                    'Work left = \\frac{10}{10} − \\frac{4}{10} = \\frac{6}{10} = \\frac{3}{5}',
                  ],
                  answer: '\\frac{3}{5} of the work is left',
                },
                {
                  type: 'heading',
                  text: 'Model 8: Alternate Days Work',
                },
                {
                  type: 'formula',
                  label: 'Alternate Days Cycle Formula (A = X days, B = Y days)',
                  expression:
                    '1 cycle (2 days) work = \\frac{1}{X} + \\frac{1}{Y}     |     Total days = \\frac{1}{\\frac{1}{X} + \\frac{1}{Y}} × 2',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 8)',
                  question:
                    'A can complete a work in 10 days and B in 15 days. They work on alternate days. Find total days to complete the work.',
                  steps: [
                    "A's 1 day work = \\frac{1}{10}  |  B's 1 day work = \\frac{1}{15}",
                    '1 cycle (2 days) work = \\frac{1}{10} + \\frac{1}{15} = \\frac{3}{30} + \\frac{2}{30} = \\frac{5}{30} = \\frac{1}{6}',
                    'Total time = \\frac{1}{\\frac{1}{6}} × 2 = 6 × 2 = 12 days',
                  ],
                  answer: '12 days',
                },
                {
                  type: 'heading',
                  text: 'Model 9: A Leaves, B Joins',
                },
                {
                  type: 'formula',
                  label: "B's Solo Days Formula",
                  expression:
                    'Remaining = 1 − \\frac{D}{X} = \\frac{X − D}{X}     |     B’s Total Days = \\frac{X × Y}{X − D}',
                  explanation:
                    'A can finish in `X` days, works `D` days and leaves; remaining work is finished by B in `Y` days. B’s 1-day work = $\\frac{X − D}{X × Y}$.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Model 9)',
                  question:
                    "A can do a work in 20 days. A works for 5 days and leaves. Remaining work is done by B in 10 days. Find B's total days alone.",
                  steps: [
                    "A's 1 day work = \\frac{1}{20} → 5 days A's work = \\frac{5}{20} = \\frac{1}{4}",
                    'Remaining work = 1 − \\frac{1}{4} = \\frac{3}{4}',
                    '1 day work of B = \\frac{3}{4} ÷ 10 = \\frac{3}{40}',
                    "B's total days = \\frac{1}{\\frac{3}{40}} = \\frac{40}{3} = 13\\frac{1}{3} days",
                  ],
                  answer: "B's total days alone = 13\\frac{1}{3} days",
                },
              ],
            },
          ],
        },
        {
          id: 'tw-pipes-cisterns',
          title: '2. Pipes and Cisterns',
          description:
            'Filling and emptying pipes, Types 1–3, delayed leak problems using LCM capacity, and key rate comparison rules.',
          tags: ['Pipes & Cisterns', 'Leaks', 'LCM Method'],
          concepts: [
            {
              id: 'tw-pipes-types-1-to-3',
              title: 'Filling Pipes, Leaks & Types 1 – 3',
              summary:
                '1-hour tank rates for filling vs emptying pipes, two filling pipes, pipe + leak, and three filling pipes.',
              difficulty: 'Beginner',
              estimatedMinutes: 7,
              tags: ['Filling Pipe', 'Leak', 'Types 1–3'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Tank Work Analogy',
                  text: '**Work** = Tank Filling (`1` full tank), **Efficiency** = Water filled per hour.',
                },
                {
                  type: 'formula',
                  label: 'Filling Pipe & Emptying Pipe (Leak) Hourly Rates',
                  expression:
                    'Filling in n hrs: +\\frac{1}{n} per hr     |     Emptying in n hrs: −\\frac{1}{n} per hr',
                  explanation:
                    'Example: A pipe filling in `10` hrs fills $\\frac{1}{10}$ per hr; a leak emptying in `15` hrs empties $\\frac{1}{15}$ per hr.',
                },
                {
                  type: 'heading',
                  text: 'Type 1: Two Filling Pipes',
                },
                {
                  type: 'formula',
                  label: 'Two Pipes Together',
                  expression: 'Time = \\frac{ab}{a + b} hours',
                },
                {
                  type: 'problem',
                  number: 'Ex (Type 1)',
                  question:
                    'Pipe A fills a tank in 10 hours and Pipe B fills it in 15 hours. How long together to fill the tank?',
                  steps: [
                    '\\frac{10 × 15}{10 + 15} = \\frac{150}{25} = 6 hours',
                  ],
                  answer: '6 hours',
                },
                {
                  type: 'heading',
                  text: 'Type 2: Filling Pipe + Leak',
                },
                {
                  type: 'formula',
                  label: 'Net Filling Rate',
                  expression: 'Net Rate = Filling Rate − Empty Rate',
                  explanation: 'Take a **negative (−)** sign for emptying.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Type 2)',
                  question:
                    'A pipe fills a tank in 10 hours and a leak empties it in 15 hours. Find actual time to fill the tank.',
                  steps: [
                    'Net rate = \\frac{1}{10} − \\frac{1}{15} = \\frac{3 − 2}{30} = \\frac{1}{30}',
                    '1 hour = \\frac{1}{30} → n hours = \\frac{30}{30} → x = 30 hours',
                  ],
                  answer: '30 hours',
                },
                {
                  type: 'heading',
                  text: 'Type 3: Three Pipes Filling',
                },
                {
                  type: 'formula',
                  label: 'Combined Hourly Rate (x, y, z hours)',
                  expression:
                    'Combined Rate = \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}',
                },
                {
                  type: 'problem',
                  number: 'Ex (Type 3)',
                  question:
                    'A fills in 12 hrs, B fills in 18 hrs, and C fills in 36 hrs. All open together — find fill time.',
                  steps: [
                    '\\frac{1}{12} + \\frac{1}{18} + \\frac{1}{36} = \\frac{6}{36} = \\frac{1}{6}',
                    'Fill time = 6 hours',
                  ],
                  answer: '6 hours',
                },
              ],
            },
            {
              id: 'tw-pipes-delayed-leaks',
              title: 'Delayed Leak Problems & Key Rate Rules',
              summary:
                'LCM unit-capacity method when a leak opens mid-fill and interpreting negative net rates.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Delayed Leak', 'Net Rate', 'Key Rule'],
              blocks: [
                {
                  type: 'table',
                  title: 'Key Rate Rules',
                  headers: ['Condition', 'Result'],
                  rows: [
                    ['`Pipe rate > Leak rate`', 'Tank **fills**'],
                    [
                      '`Pipe rate = Leak rate`',
                      'Water level **remains constant**',
                    ],
                    [
                      '`Pipe rate < Leak rate`',
                      'Tank **never fills** (will eventually empty)',
                    ],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'A pipe fills a tank in 8 hours. After 4 hours, a leak opens. The leak alone empties the tank in 4 hours. Find total filling time.',
                  steps: [
                    'S1: Tank capacity = LCM(8, 4) = 8 units',
                    'S2: Pipe rate = \\frac{8}{8} = 1 unit/hr',
                    'S3: Leak rate = \\frac{8}{4} = 2 units/hr',
                    'S4: First 4 hours (only pipe works): Filled = 1 × 4 = 4 units → Remaining = 8 − 4 = 4 units',
                    'S5: Net rate after leak opens = Pipe rate − Leak rate = 1 − 2 = −1 unit/hr',
                    'S6: Time for remaining work = \\frac{4}{−1} = −4 hours',
                    'S7: Total time = 4 + (−4) = 0 hours',
                  ],
                  answer:
                    'Net rate is negative — tank will never get filled (eventually becomes empty)',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'A pipe fills a tank in 10 hours. After 3 hours, a leak opens. The leak alone empties the tank in 5 hours. Find total filling time.',
                  steps: [
                    'S1: Tank capacity = LCM(10, 5) = 10 units',
                    'S2: Pipe rate = \\frac{10}{10} = 1 unit/hr',
                    'S3: Leak rate = \\frac{10}{5} = 2 units/hr',
                    'S4: First 3 hours (only pipe works): Filled = 1 × 3 = 3 units → Remaining = 10 − 3 = 7 units',
                    'S5: Net rate after leak opens = Pipe rate − Leak rate = 1 − 2 = −1 unit/hr',
                    'S6: Time for remaining work = \\frac{7}{−1} = −7 hours',
                    'S7: Total time = 3 + (−7) = −4 hours',
                  ],
                  answer:
                    'Net rate is negative — tank will never get filled (eventually becomes empty)',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-work-wages',
          title: '3. Work and Wages',
          description:
            'Proportional wage distribution rules, 3-step method, and worked 2-person & 3-person wage problems.',
          tags: ['Work & Wages', 'Work Ratio', 'Worked Examples'],
          concepts: [
            {
              id: 'tw-wages-rules-and-formula',
              title: 'Wage Distribution Rules & Formula',
              summary:
                'How total wages are split strictly in proportion to the actual work completed by each person.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Wages', 'Work Ratio'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Core Principle',
                  text: 'When two or more persons do a piece of work together or separately, **wages are directly proportional to the work done by them**.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Steps to Find Wages',
                  items: [
                    'Find the **work done** by each person.',
                    'Find the **ratio of their work**.',
                    'Divide the **total wages** in the same ratio.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Wage Formula',
                  expression:
                    'Wage of a person = \\frac{Work done by that person}{Total work done} × Total wages',
                },
                {
                  type: 'list',
                  title: 'Key Wage Concepts',
                  items: [
                    'If A does more work than B, then A gets **more wage**.',
                    'If A does `2` times the work of B, then A’s wage = **2 times** B’s wage.',
                    'If A and B do equal work, they get **equal wages**.',
                  ],
                },
              ],
            },
            {
              id: 'tw-wages-examples',
              title: 'Worked Examples (Example 1 & Example 2)',
              summary:
                'Splitting wages for equal-duration teamwork (A & B) and partial teamwork + solo completion (A, B & C).',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Wages', 'Example 1', 'Example 2'],
              blocks: [
                {
                  type: 'problem',
                  number: 'Example 1',
                  question:
                    'A and B do a piece of work together for 12 days. A can do the work in 18 days and B can do it in 36 days. They are paid ₹6,000 in all. Find the wages of A and B.',
                  steps: [
                    "S1–S2: A's 1 day work = \\frac{1}{18}  |  B's 1 day work = \\frac{1}{36}",
                    'S3: Together 1 day work = \\frac{1}{18} + \\frac{1}{36} = \\frac{3}{36} = \\frac{1}{12}',
                    'S4–S5: Total work in 12 days = 12 × \\frac{1}{12} = 1 (whole work)',
                    "S6–S7: A's work in 12 days = 12 × \\frac{1}{18} = \\frac{2}{3}  |  B's work = 12 × \\frac{1}{36} = \\frac{1}{3}",
                    'S8: Ratio of work (A : B) = \\frac{2}{3} : \\frac{1}{3} = 2 : 1',
                    'S9–S11: Total wages = ₹6000 → A = 6000 × \\frac{2}{3} = ₹4000  |  B = 6000 × \\frac{1}{3} = ₹2000',
                  ],
                  answer: "A's wage = ₹4000, B's wage = ₹2000",
                },
                {
                  type: 'problem',
                  number: 'Example 2',
                  question:
                    'A, B and C do a piece of work. A alone can do it in 15 days, B in 20 days and C in 30 days. They work together for 5 days and the remaining work is done by C alone in 10 days. They are paid ₹7,200 in all. Find the wages of A, B and C.',
                  steps: [
                    "S1: A's 1 day = \\frac{1}{15}, B's 1 day = \\frac{1}{20}, C's 1 day = \\frac{1}{30}",
                    'S2: Together 1 day work = \\frac{1}{15} + \\frac{1}{20} + \\frac{1}{30} = \\frac{4 + 3 + 2}{60} = \\frac{9}{60} = \\frac{3}{20}',
                    'S3–S4: Work in 5 days = 5 × \\frac{3}{20} = \\frac{3}{4} → Remaining work = 1 − \\frac{3}{4} = \\frac{1}{4}',
                    "S5: C's 10-day remaining work = \\frac{1}{4} (effective rate on remainder = \\frac{1}{40})",
                    'S6: Total work by each: A = 5 × \\frac{1}{15} = \\frac{1}{3}  |  B = 5 × \\frac{1}{20} = \\frac{1}{4}  |  C = \\frac{5}{30} + \\frac{1}{4} = \\frac{1}{6} + \\frac{1}{4} = \\frac{5}{12}',
                    'S7: Ratio (A : B : C) = \\frac{1}{3} : \\frac{1}{4} : \\frac{5}{12} = \\frac{4}{12} : \\frac{3}{12} : \\frac{5}{12} = 4 : 3 : 5',
                    'S8–S9: 1 part = \\frac{7200}{4 + 3 + 5} = \\frac{7200}{12} = ₹600',
                    'S10: A = 4 × 600 = ₹2400  |  B = 3 × 600 = ₹1800  |  C = 5 × 600 = ₹3000',
                  ],
                  answer: 'A = ₹2400, B = ₹1800, C = ₹3000',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'number-system',
      title: 'Number System',
      description:
        'Divisibility, LCM and HCF remainder patterns, prime factorization, and finding unknown numbers from HCF, LCM, and ratios.',
      tags: ['Number System', 'LCM', 'HCF', 'Remainders'],
      concepts: [],
      subTopics: [
        {
          id: 'ns-lcm-hcf',
          title: 'LCM and HCF',
          description:
            'All core HCF and LCM patterns — greatest/least divisors with same, zero, or different remainders, plus finding numbers from HCF, LCM, and ratios.',
          tags: ['HCF', 'LCM', 'Remainders', 'Ratios'],
          concepts: [
            {
              id: 'ns-lcm-hcf-overview',
              title: 'Quick Reference — All 6 LCM & HCF Patterns',
              summary:
                'Side-by-side cheat sheet mapping every remainder and ratio wording directly to its HCF or LCM formula.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['Cheat Sheet', 'HCF vs LCM', 'Formulas'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'Use **HCF** when the question asks for the **greatest number that divides** given numbers cleanly or with remainders. Use **LCM** when the question asks for the **least number divisible by** given divisors.',
                },
                {
                  type: 'table',
                  title: 'LCM & HCF Pattern Selector',
                  headers: ['Pattern', 'Question Clue', 'Formula / Method'],
                  rows: [
                    [
                      'Pattern 1',
                      'Greatest number dividing $a, b, c$ leaving the **same remainder**',
                      '$HCF(|b − a|, |c − b|)$',
                    ],
                    [
                      'Pattern 2',
                      'Greatest number dividing $a, b$ leaving **different remainders** $r_{1}, r_{2}$',
                      '$HCF(a − r_{1}, b − r_{2})$',
                    ],
                    [
                      'Pattern 3',
                      'Least number **exactly divisible** by divisors $d_{1}, d_{2}, ...$',
                      '$LCM(d_{1}, d_{2}, ...)$',
                    ],
                    [
                      'Pattern 4',
                      'Least number leaving the **same remainder** $r$ when divided by divisors',
                      '$LCM(Divisors) + r$',
                    ],
                    [
                      'Pattern 5',
                      'Least number leaving **different remainders** with constant $k = d_{i} − r_{i}$',
                      '$LCM(Divisors) − k$',
                    ],
                    [
                      'Pattern 6',
                      '**HCF, LCM, Ratio** or other factors of LCM given',
                      '$n_{1} × n_{2} = LCM × HCF$, or $H × a, H × b$',
                    ],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Fundamental Product Identity',
                  expression: 'First Number × Second Number = LCM × HCF',
                  explanation:
                    'Valid for any two positive integers ($a × b = LCM(a, b) × HCF(a, b)$).',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p1',
              title: 'Pattern 1 — Greatest Number Leaving Same Remainder',
              summary:
                'When a divisor leaves the same remainder across multiple numbers, subtract pairwise to eliminate the remainder, then take the HCF of the differences.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['HCF', 'Same Remainder', 'Difference Method'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Pattern 1 Rule (Same Remainder)',
                  expression: 'Greatest Divisor = HCF(b − a, c − b)',
                  explanation:
                    'Step 1 (**S1**): Take consecutive differences to cancel the unknown remainder. Step 2 (**S2**): Find the HCF of those differences.',
                },
                {
                  type: 'problem',
                  number: '1',
                  question:
                    'Find the greatest number that divides $55$, $127$, and $175$ leaving the same remainder in each case.',
                  steps: [
                    'S1 (Take Differences):   127 − 55 = 72,   175 − 127 = 48',
                    'S2 (Prime Factorization):   72 = 2^{3} × 3^{2},   48 = 2^{4} × 3',
                    'HCF(72, 48) = 2^{3} × 3 = 8 × 3 = 24',
                  ],
                  answer: '24   (Check: 55 ÷ 24 rem = 7, 127 ÷ 24 rem = 7, 175 ÷ 24 rem = 7)',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Note on Power Notation',
                  text: 'In raw notes this may appear written as $2^{2} × 3 = 24$, whereas $2^{2} × 3 = 12$; the exact common factors give $2^{3} × 3 = 24$.',
                },
                {
                  type: 'problem',
                  number: '2',
                  question:
                    'Find the greatest number that divides $98$, $182$, and $266$ leaving the same remainder.',
                  steps: [
                    'S1 (Take Differences):   182 − 98 = 84,   266 − 182 = 84',
                    'S2 (Find HCF):   HCF(84, 84) = 84',
                  ],
                  answer: '84   (Check: 98, 182, 266 all leave remainder 14 when divided by 84)',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p2',
              title: 'Pattern 2 — Greatest Number Leaving Different Remainders',
              summary:
                'Subtract each specific remainder from its corresponding number first, then compute the HCF of the reduced numbers.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['HCF', 'Different Remainders', 'Prime Factorization'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Pattern 2 Formula',
                  expression: 'Greatest Divisor = HCF(N_{1} − r_{1}, N_{2} − r_{2}, ...)',
                  explanation:
                    'Step 1 (**S1**): Remove remainders ($N_{i} − r_{i}$). Step 2 (**S2**): Find the HCF of the exact multiples.',
                },
                {
                  type: 'problem',
                  number: '1',
                  question:
                    'Find the greatest number that divides $728$ and $900$ leaving remainders $8$ and $4$ respectively.',
                  steps: [
                    'S1 (Remove Remainders):   728 − 8 = 720,   900 − 4 = 896',
                    'Prime Factorization of 720:   720 ÷ 2 = 360 → 180 → 90 → 45 ÷ 3 = 15 → 5 ÷ 5 = 1   ⇒   720 = 2^{4} × 3^{2} × 5',
                    'Prime Factorization of 896:   896 ÷ 2 = 448 → 224 → 112 → 56 → 28 → 14 → 7 ÷ 7 = 1   ⇒   896 = 2^{7} × 7',
                    'S2 (Find HCF):   HCF(720, 896) = 2^{4} = 16',
                  ],
                  answer: '16',
                },
                {
                  type: 'problem',
                  number: '2',
                  question:
                    'Find the greatest number that divides $107$ and $143$ leaving remainders $7$ and $3$ respectively.',
                  steps: [
                    'S1 (Remove Remainders):   107 − 7 = 100,   143 − 3 = 140',
                    'Prime Factorization:   100 = 2^{2} × 5^{2},   140 = 2^{2} × 5 × 7',
                    'S2 (Find HCF):   HCF(100, 140) = 2^{2} × 5 = 4 × 5 = 20',
                  ],
                  answer: '20',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p3',
              title: 'Pattern 3 — Least Number Exactly Divisible',
              summary:
                'The smallest positive integer divisible by every given divisor with zero remainder is simply their Least Common Multiple (LCM).',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['LCM', 'Exact Divisibility'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Pattern 3 Formula',
                  expression: 'Least Number = LCM(d_{1}, d_{2}, d_{3}, ...)',
                  explanation:
                    'Take the highest power of every prime appearing in the divisors.',
                },
                {
                  type: 'problem',
                  number: '1',
                  question:
                    'Find the least number exactly divisible by $12$, $15$, and $20$.',
                  steps: [
                    'Prime Factors:   12 = 2^{2} × 3,   15 = 3 × 5,   20 = 2^{2} × 5',
                    'Least Number = LCM(12, 15, 20) = 2^{2} × 3 × 5 = 4 × 3 × 5 = 60',
                  ],
                  answer: '60',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p4',
              title: 'Pattern 4 — Least Number Leaving Same Remainder',
              summary:
                'Find the LCM of all divisors and add the common remainder r to obtain the required smallest number.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['LCM', 'Same Remainder'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Pattern 4 Formula',
                  expression: 'N = LCM(Divisors) + r',
                  explanation:
                    'Where **$r$** is the common remainder left in every division ($r <$ smallest divisor).',
                },
                {
                  type: 'problem',
                  number: '1',
                  question:
                    'Find the least number which leaves remainder $5$ when divided by $8$, $12$, and $20$.',
                  steps: [
                    'S1 (Find LCM):   LCM(8, 12, 20) = 2^{3} × 5 × 3 = 8 × 5 × 3 = 120',
                    'S2 (Add Remainder r = 5):   N = 120 + 5 = 125',
                  ],
                  answer: '125',
                },
                {
                  type: 'problem',
                  number: '2',
                  question:
                    'Find the least number which leaves remainder $2$ when divided by $3$, $4$, $5$, and $6$.',
                  steps: [
                    'S1 (Find LCM):   LCM(3, 4, 5, 6) = 4 × 5 × 3 = 20 × 3 = 60',
                    'S2 (Add Remainder r = 2):   N = 60 + 2 = 62',
                  ],
                  answer: '62',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p5',
              title: 'Pattern 5 — Least Number Leaving Different Remainders',
              summary:
                'When divisor minus remainder equals a constant difference k across every divisor, compute LCM(Divisors) − k.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['LCM', 'Different Remainders', 'Constant Difference'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Pattern 5 Formula',
                  expression: 'k = d_{1} − r_{1} = d_{2} − r_{2} = ...     |     N = LCM(Divisors) − k',
                  explanation:
                    'Adding $k$ to $N$ makes the number simultaneously divisible by $d_{1}, d_{2}, ...$, so $N = LCM − k$.',
                },
                {
                  type: 'problem',
                  number: '1',
                  question:
                    'Find the least number which when divided by $24$, $32$, and $36$ leaves remainders $19$, $27$, and $31$ respectively.',
                  steps: [
                    'S1 (Check Differences):   24 − 19 = 5,   32 − 27 = 5,   36 − 31 = 5   ⇒   k = 5',
                    'S2 (Add k = 5 Concept):   (N + 5) is divisible by 24, 32, and 36',
                    'LCM(24, 32, 36) = 2^{5} × 3^{2} = 32 × 9 = 288',
                    'N = LCM(Divisors) − k = 288 − 5 = 283',
                  ],
                  answer: '283',
                },
                {
                  type: 'problem',
                  number: '2',
                  question:
                    'Find the least number which when divided by $18$, $24$, and $30$ leaves remainders $11$, $17$, and $23$ respectively.',
                  steps: [
                    'S1 (Check Differences):   18 − 11 = 7,   24 − 17 = 7,   30 − 23 = 7   ⇒   k = 7',
                    'S2 (Compute LCM):   LCM(18, 24, 30) = 2^{3} × 3^{2} × 5 = 360',
                    'N = 360 − 7 = 353',
                  ],
                  answer: '353   (Note: corrects 343 slip in notes since 360 − 7 = 353)',
                },
              ],
            },
            {
              id: 'ns-lcm-hcf-p6',
              title: 'Pattern 6 — Finding Numbers from HCF, LCM & Ratios',
              summary:
                'Solve for two numbers when given (1) HCF, LCM & ratio, (2) HCF & other factors of LCM, or (3) LCM & ratio.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['HCF & LCM', 'Ratios', 'Factors'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Type 1: Ratio & HCF / LCM Relation',
                },
                {
                  type: 'formula',
                  label: 'Ratio & Product Formulas',
                  expression: 'Numbers: ax, bx     |     (ax)(bx) = LCM × HCF',
                  explanation:
                    'If two numbers are in ratio $a : b$ (coprime), their HCF is $x$ and their numbers are $ax$ and $bx$, giving $LCM = a × b × HCF$.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1',
                  question:
                    'Using the multiplier adjustment method from notes: given $HCF = 15$, $LCM = 900$, and ratio $3 : 4$, find the two scaled numbers.',
                  steps: [
                    'Trial numbers from HCF 15:   15 × 3 = 45,   15 × 4 = 60',
                    'Current LCM(45, 60) = 180,   Target LCM = 900',
                    'Multiplier = \\frac{900}{180} = 5',
                    'Scale both numbers by 5:   n_{1} = 45 × 5 = 225,   n_{2} = 60 × 5 = 300',
                  ],
                  answer: '225 and 300',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Consistency Check on Ex 1',
                  text: 'Scaling by $5$ yields $225$ and $300$, which satisfy ratio $3 : 4$ and $LCM = 900$ (their actual HCF becomes $15 × 5 = 75$; if $HCF = 15$ strictly and ratio is $3 : 4$, the true LCM is $180$).',
                },
                {
                  type: 'heading',
                  text: 'Type 2: HCF Given, Other Two Factors of LCM Given',
                },
                {
                  type: 'formula',
                  label: 'Numbers from HCF & Coprime Factors',
                  expression: 'n_{1} = H × a,   n_{2} = H × b',
                  explanation:
                    'When HCF is $H$ and the other two factors of the LCM are $a$ and $b$, the two numbers are $H × a$ and $H × b$.',
                },
                {
                  type: 'problem',
                  number: 'Ex 2',
                  question:
                    'The HCF of two numbers is $23$ and the other two factors of their LCM are $13$ and $14$. Find the two numbers.',
                  steps: [
                    'Given:   H = 23,   a = 13,   b = 14',
                    'n_{1} = 23 × 13 = 299',
                    'n_{2} = 23 × 14 = 322',
                  ],
                  answer: '299 and 322',
                },
                {
                  type: 'heading',
                  text: 'Type 3: LCM & Ratio Given',
                },
                {
                  type: 'formula',
                  label: 'HCF from LCM & Ratio',
                  expression: 'HCF = \\frac{LCM}{a × b},     n_{1} = a × HCF,     n_{2} = b × HCF',
                  explanation:
                    'Divide the LCM by the product of the coprime ratio parts $a × b$ to recover the HCF first, then multiply each ratio part by the HCF.',
                },
                {
                  type: 'problem',
                  number: 'Ex 3',
                  question:
                    'The LCM of two numbers is $39780$ and their ratio is $13 : 15$. Find the two numbers.',
                  steps: [
                    'Product of ratio parts:   13 × 15 = 195',
                    'HCF = \\frac{39780}{195} = 204',
                    'n_{1} = 13 × 204 = 2652',
                    'n_{2} = 15 × 204 = 3060',
                  ],
                  answer: '2652 and 3060',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
