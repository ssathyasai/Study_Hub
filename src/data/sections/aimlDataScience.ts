import { Section } from '../../types/study';

export const aimlDataScienceSection: Section = {
  id: 'aiml-data-science',
  order: 4,
  title: 'AIML and Data Science',
  shortTitle: 'AIML & DS',
  tagline: 'Math foundations, ML algorithms, Deep Learning & GenAI',
  description:
    'Statistics, Python data stack (NumPy, Pandas, Matplotlib, Seaborn), EDA, feature engineering, ML, Deep Learning, and GenAI.',
  accentColor: '#a855f7',
  accentSoft: 'rgba(168, 85, 247, 0.14)',
  iconName: 'BrainCircuit',
  suggestedTopics: [
    'Statistics',
    'NumPy',
    'Pandas',
    'Machine Learning',
    'Deep Learning',
  ],
  topics: [
    {
      id: 'statistics',
      title: '1. Statistics',
      description:
        'Descriptive & inferential statistics, central tendency, dispersion, quartiles/IQR, Z-score, covariance/correlation, skewness/kurtosis, probability distributions, and confidence intervals.',
      tags: ['Central Tendency', 'Variability', 'Skewness & Kurtosis', 'Distributions', 'CI'],
      concepts: [],
      subTopics: [
        {
          id: 'stats-intro-foundations',
          title: '1. Introduction & Data Foundations',
          description:
            'What Statistics is, Descriptive vs Inferential Statistics, Qualitative vs Quantitative data, Population vs Sample, and Ungrouped vs Grouped data.',
          tags: ['Data Types', 'Population/Sample', 'Descriptive Stats'],
          concepts: [
            {
              id: 'stats-what-is-and-types',
              title: 'What Is Statistics, Types & Real-Life Uses',
              summary:
                'Definition of Statistics, key features, Descriptive vs Inferential statistics, and real-world applications.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Intro', 'Descriptive', 'Inferential'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Statistics for Data Science',
                  text: '**Statistics** is the branch of mathematics that deals with **collecting, organizing, analyzing, interpreting, and presenting data**.',
                },
                {
                  type: 'list',
                  title: 'Features of Statistics',
                  items: [
                    'Deals with data collection',
                    'Organizes data systematically',
                    'Helps in analysis and interpretation',
                    'Assists in decision making',
                    'Helps identify patterns and trends',
                  ],
                },
                {
                  type: 'table',
                  title: 'Types of Statistics',
                  headers: ['Type', 'Description'],
                  rows: [
                    ['**1. Descriptive Statistics**', 'Summarizes and presents existing data.'],
                    ['**2. Inferential Statistics**', 'Uses sample data to make conclusions about a population.'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Real-Life Uses of Statistics',
                  items: [
                    '**Business** → Sales and market analysis',
                    '**Healthcare** → Disease studies',
                    '**Banking** → Risk analysis',
                    '**Sports** → Player performance',
                    '**Weather forecasting** → Predict weather',
                    '**Data Science / ML** → Build prediction models',
                  ],
                },
              ],
            },
            {
              id: 'stats-data-types-pop-sample',
              title: 'Types of Data, Population vs Sample & Descriptive Overview',
              summary:
                'Qualitative (Nominal/Ordinal) vs Quantitative (Discrete/Continuous), Population vs Sample, Descriptive Statistics branches, and Ungrouped vs Grouped data.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Nominal/Ordinal', 'Discrete/Continuous', 'Population/Sample'],
              blocks: [
                {
                  type: 'table',
                  title: 'Types of Data',
                  headers: ['Category', 'Subtype', 'Description & Example'],
                  rows: [
                    ['**Qualitative** (Categorical)', '`Nominal`', 'No order — e.g. Gender, Color'],
                    ['**Qualitative** (Categorical)', '`Ordinal`', 'Has order — e.g. Small, Medium, Large'],
                    ['**Quantitative** (Numerical)', '`Discrete`', 'Countable values — e.g. Number of students'],
                    ['**Quantitative** (Numerical)', '`Continuous`', 'Measurable values — e.g. Height, Weight, Temperature'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Population vs Sample',
                  items: [
                    '**Population**: The entire group of individuals or items being studied (e.g., all students in a college, or all customers of a company).',
                    '**Sample**: A small subset of the population selected for study (e.g., `100` students from the college, or `500` surveyed customers).',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Descriptive Statistics Overview',
                },
                {
                  type: 'list',
                  items: [
                    '**1. Central Tendency**: Mean, Median, Mode',
                    '**2. Dispersion (Spread)**: Range, Variance, Standard Deviation, Interquartile Range (IQR)',
                    '**3. Shape of Distribution**: Skewness, Kurtosis',
                  ],
                },
                {
                  type: 'table',
                  title: 'Data Types for Calculation',
                  headers: ['Type', 'Meaning', 'Example'],
                  rows: [
                    ['**1. Ungrouped Data**', 'Individual values given directly', '`10, 20, 30, 40, 50`'],
                    ['**2. Grouped Data**', 'Arranged into class intervals with frequencies', '`0–10: 2`, `11–20: 5`, `21–30: 8`'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'stats-central-tendency',
          title: '2. Measures of Central Tendency',
          description:
            'Mean, Median, and Mode for both ungrouped and grouped data with step-by-step worked examples and comparison table.',
          tags: ['Mean', 'Median', 'Mode', 'Grouped Data'],
          concepts: [
            {
              id: 'stats-mean',
              title: 'Mean (Ungrouped & Grouped Data)',
              summary:
                'Arithmetic average for raw values and frequency-weighted midpoint average for grouped class intervals.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Mean', 'Ungrouped', 'Grouped'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Mean (Ungrouped Data)',
                  expression: 'Mean = \\frac{∑x}{n}',
                  explanation:
                    'Where **∑x** = Sum of all values and **n** = Total number of observations.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1 (Ungrouped)',
                  question: 'Find the mean of 10, 20, 30, 40, 50.',
                  steps: [
                    'Mean = \\frac{10 + 20 + 30 + 40 + 50}{5} = \\frac{150}{5} = 30',
                  ],
                  answer: '30',
                },
                {
                  type: 'list',
                  title: 'Properties of Mean',
                  items: [
                    'Uses all observations.',
                    'Easy to calculate and has a unique value.',
                    '**Affected by outliers.**',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Mean for Grouped Data',
                  expression:
                    'x̄ = \\frac{∑fx}{∑f}     |     Midpoint: x = \\frac{Lower + Upper}{2}',
                  explanation:
                    'Where **f** = Frequency, **x** = Class midpoint, and **fx** = Frequency × Midpoint.',
                },
                {
                  type: 'table',
                  title: 'Grouped Mean Example',
                  headers: ['Class Interval', 'f', 'Midpoint (x)', 'fx'],
                  rows: [
                    ['0–10', '5', '5', '25'],
                    ['10–20', '8', '15', '120'],
                    ['20–30', '12', '25', '300'],
                    ['30–40', '10', '35', '350'],
                    ['40–50', '5', '45', '225'],
                    ['**Total**', '**40**', '—', '**1020**'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Ex 2 (Grouped)',
                  question: 'Calculate the Mean from the grouped table above.',
                  steps: ['Mean = \\frac{∑fx}{∑f} = \\frac{1020}{40} = 25.5'],
                  answer: '25.5',
                },
              ],
            },
            {
              id: 'stats-median',
              title: 'Median (Ungrouped & Grouped Data)',
              summary:
                'Middle value dividing sorted data into two equal halves, using position formulas for ungrouped data and interpolation for grouped data.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Median', 'Cumulative Frequency', 'Grouped'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Median (Ungrouped — Odd vs Even n)',
                  expression:
                    'Odd: (\\frac{n + 1}{2})^{th} value     |     Even: \\frac{(\\frac{n}{2})^{th} value + (\\frac{n}{2} + 1)^{th} value}{2}',
                  explanation:
                    'First arrange data in ascending order. **Property:** Median is less affected by outliers.',
                },
                {
                  type: 'problem',
                  number: 'Ex 1 (Ungrouped)',
                  question: 'Find the median of 15, 10, 25, 30, 20.',
                  steps: [
                    'Arranged Data = 10, 15, 20, 25, 30 (n = 5)',
                    'Median Position = \\frac{5 + 1}{2} = 3rd value → 20',
                  ],
                  answer: '20',
                },
                {
                  type: 'formula',
                  label: 'Median for Grouped Data',
                  expression: 'Median = L + \\frac{\\frac{N}{2} − CF}{f} × h',
                  explanation:
                    'Where **L** = Lower limit of median class, **N** = Total frequency, **CF** = Cumulative frequency before median class, **f** = Frequency of median class, **h** = Class width.',
                },
                {
                  type: 'table',
                  title: 'Grouped Median Table',
                  headers: ['Class Interval', 'Frequency (f)', 'Cumulative Frequency'],
                  rows: [
                    ['0–10', '5', '5'],
                    ['10–20', '8', '13'],
                    ['20–30', '12', '25'],
                    ['30–40', '10', '35'],
                    ['40–50', '5', '40'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Ex 2 (Grouped)',
                  question: 'Find the median from the grouped frequency table above.',
                  steps: [
                    'Step 1–2: N = 40 → \\frac{N}{2} = \\frac{40}{2} = 20',
                    'Step 3: First CF greater than 20 is 25 → Median class = 20–30',
                    'Step 4: L = 20, CF = 13, f = 12, h = 10',
                    'Step 5: Median = 20 + \\frac{20 − 13}{12} × 10 = 20 + 5.83 = 25.83',
                  ],
                  answer: '25.83',
                },
              ],
            },
            {
              id: 'stats-mode-and-comparison',
              title: 'Mode & Comparison of Mean, Median, Mode',
              summary:
                'Most frequent value (including bimodal data), grouped modal class formula, and summary comparison across Mean, Median, and Mode.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Mode', 'Bimodal', 'Comparison'],
              blocks: [
                {
                  type: 'list',
                  title: 'Mode for Ungrouped Data',
                  items: [
                    '**Example 1**: `10, 20, 30, 40, 20` → Frequency of `20` is `2` → **Mode = 20**.',
                    '**Example 2 (Bimodal Data)**: `10, 20, 20, 30, 30, 40` → Both `20` and `30` occur twice → **Mode = 20, 30**.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Mode for Grouped Data',
                  expression:
                    'Mode = L + \\frac{f_{1} − f_{0}}{2f_{1} − f_{0} − f_{2}} × h',
                  explanation:
                    'Where **L** = Lower limit of modal class, **f₁** = Frequency of modal class, **f₀** = Previous class frequency, **f₂** = Next class frequency, **h** = Class width.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Grouped Mode)',
                  question:
                    'Find Mode for classes 0–10 (5), 10–20 (8), 20–30 (12), 30–40 (10), 40–50 (5).',
                  steps: [
                    'Step 1: Highest frequency = 12 → Modal class = 20–30',
                    'Step 2: L = 20, f_{0} = 8, f_{1} = 12, f_{2} = 10, h = 10',
                    'Step 3: Mode = 20 + \\frac{12 − 8}{2(12) − 8 − 10} × 10 = 20 + \\frac{4}{6} × 10 = 26.67',
                  ],
                  answer: '26.67',
                },
                {
                  type: 'table',
                  title: 'Difference Between Mean, Median and Mode',
                  headers: ['Mean', 'Median', 'Mode'],
                  rows: [
                    ['Average value', 'Middle value', 'Most frequent value'],
                    ['Uses all observations', 'Uses middle position', 'Uses frequency'],
                    ['Affected by outliers', 'Less affected by outliers', 'Based on frequency'],
                    ['Best for symmetric data', 'Best for skewed data', 'Useful for categorical data'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'stats-variability-zscore',
          title: '3. Dispersion, Quartiles, Percentiles & Z-Score',
          description:
            'Range, Population & Sample Variance and Standard Deviation, Quartiles & IQR outlier bounds, Percentiles, and Z-Score.',
          tags: ['Range', 'Variance', 'Std Dev', 'IQR', 'Percentiles', 'Z-Score'],
          concepts: [
            {
              id: 'stats-range-variance-sd',
              title: 'Range, Variance & Standard Deviation',
              summary:
                'Measures of spread: Range (ungrouped & grouped), Population vs Sample Variance and Standard Deviation, and ML feature variance insights.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Range', 'Variance', 'Standard Deviation'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Range',
                },
                {
                  type: 'formula',
                  label: 'Range (Ungrouped & Grouped)',
                  expression:
                    'Range = Max − Min     |     Grouped: Upper Limit (Last) − Lower Limit (First)',
                  explanation:
                    'Ungrouped `10..30` → `30 − 10 = 20`. Grouped `10–20` to `40–50` → `50 − 10 = 40`. Small Range = closely packed; Large Range = widely spread.',
                },
                {
                  type: 'heading',
                  text: 'Variance & Standard Deviation',
                },
                {
                  type: 'formula',
                  label: 'Population vs Sample Variance',
                  expression:
                    'σ^2 = \\frac{∑(x − μ)^2}{N}     |     s^2 = \\frac{∑(x − x̄)^2}{n − 1}',
                  explanation:
                    'Where **μ / x̄** = Population / Sample mean and **N / n** = Population / Sample size.',
                },
                {
                  type: 'formula',
                  label: 'Standard Deviation (Square Root of Variance)',
                  expression:
                    'σ = √(\\frac{∑(x − μ)^2}{N})     |     s = √(\\frac{∑(x − x̄)^2}{n − 1})',
                },
                {
                  type: 'problem',
                  number: 'Ex (Variance)',
                  question:
                    'Calculate Population Variance and Sample Variance for Data = 2, 4, 6.',
                  steps: [
                    'Step 1 (Mean): x̄ = \\frac{2 + 4 + 6}{3} = 4',
                    'Step 2–3 (Squared Deviations): (2 − 4)^2 + (4 − 4)^2 + (6 − 4)^2 = 4 + 0 + 4 = 8',
                    'Step 4: Population Variance σ^2 = \\frac{8}{3} = 2.67  |  Sample Variance s^2 = \\frac{8}{3 − 1} = \\frac{8}{2} = 4',
                  ],
                  answer: 'σ² = 2.67, s² = 4',
                },
                {
                  type: 'table',
                  title: 'Variance vs Standard Deviation',
                  headers: ['Variance', 'Standard Deviation'],
                  rows: [
                    ['Measures data spread', 'Measures data spread'],
                    ['Uses squared units', 'Uses original units'],
                    ['Square of SD', 'Square root of variance'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Interpretation in Machine Learning',
                  text: '**Low variance features** may contain less useful information; **high variance features** contain more variation and potentially useful signal.',
                },
              ],
            },
            {
              id: 'stats-quartiles-iqr-percentiles',
              title: 'Quartiles, IQR, Outlier Detection & Percentiles',
              summary:
                'Q1, Q2, Q3 definitions, IQR = Q3 − Q1, 1.5 × IQR outlier bounds with worked example, and Quartiles vs Percentiles.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Quartiles', 'IQR', 'Outliers', 'Percentiles'],
              blocks: [
                {
                  type: 'list',
                  title: 'Quartiles (Divide Sorted Data into 4 Equal Parts)',
                  items: [
                    '**Q1 (First Quartile)**: `25%` of data lies below it.',
                    '**Q2 (Second Quartile)**: `50%` of data lies below it (Median).',
                    '**Q3 (Third Quartile)**: `75%` of data lies below it.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'IQR & Outlier Detection Limits',
                  expression:
                    'IQR = Q_{3} − Q_{1}     |     Lower = Q_{1} − 1.5 × IQR     |     Upper = Q_{3} + 1.5 × IQR',
                  explanation:
                    'Values `< Lower Limit` or `> Upper Limit` are **outliers**.',
                },
                {
                  type: 'problem',
                  number: 'Ex (IQR Outliers)',
                  question:
                    'Check for outliers in Data = 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.',
                  steps: [
                    'Step 1 (Q2): \\frac{50 + 60}{2} = 55',
                    'Step 2–3: Lower half (10..50) → Q_{1} = 30  |  Upper half (60..100) → Q_{3} = 80',
                    'Step 4 (IQR): 80 − 30 = 50',
                    'Step 5 (Lower Limit): 30 − 1.5(50) = 30 − 75 = −45',
                    'Step 6 (Upper Limit): 80 + 1.5(50) = 80 + 75 = 155',
                    'Step 7: All values lie between −45 and 155 → No outliers.',
                  ],
                  answer: 'No outliers (bounds: −45 to 155)',
                },
                {
                  type: 'table',
                  title: 'Common Percentiles & Quartiles Comparison',
                  headers: ['Percentile', 'Meaning'],
                  rows: [
                    ['25th Percentile', '`Q1`'],
                    ['50th Percentile', 'Median (`Q2`)'],
                    ['75th Percentile', '`Q3`'],
                    ['90th / 95th Percentile', '`90%` / `95%` of data lies below it'],
                  ],
                },
              ],
            },
            {
              id: 'stats-z-score',
              title: 'Z-Score (Standard Score)',
              summary:
                'Measure how many standard deviations a value lies above or below the mean and identify |z| > 3 outliers.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Z-Score', 'Standardization', 'Outliers'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Z-Score Formula',
                  expression: 'z = \\frac{x − μ}{σ}',
                  explanation:
                    'Where **x** = Data value, **μ** = Mean, and **σ** = Standard deviation.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Z-Score)',
                  question: 'Given Mean = 50, SD = 10, x = 70. Find the Z-score.',
                  steps: [
                    'z = \\frac{70 − 50}{10} = 2',
                    'Interpretation: 70 is 2 standard deviations above the mean.',
                  ],
                  answer: 'z = 2',
                },
                {
                  type: 'table',
                  title: 'Z-Score Reference (Mean = 50, SD = 10)',
                  headers: ['Value', 'Z-Score', 'Interpretation'],
                  rows: [
                    ['30', '`-2`', '2 SD below mean'],
                    ['40', '`-1`', '1 SD below mean'],
                    ['50', '`0`', 'Mean'],
                    ['60', '`+1`', '1 SD above mean'],
                    ['70', '`+2`', '2 SD above mean'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'Outlier Rule',
                  text: 'Positive Z → above mean; Negative Z → below mean; `Z = 0` → equal to mean; **`|z| > 3` → potential outlier**.',
                },
              ],
            },
          ],
        },
        {
          id: 'stats-relationship-shape',
          title: '4. Covariance, Correlation, Skewness & Kurtosis',
          description:
            'Variable co-movement (Covariance & Correlation −1 to +1), distribution asymmetry (Skewness), and tail heaviness (Kurtosis).',
          tags: ['Covariance', 'Correlation', 'Skewness', 'Kurtosis'],
          concepts: [
            {
              id: 'stats-covariance-correlation',
              title: 'Covariance & Correlation',
              summary:
                'Direction of joint change (Covariance) vs standardized direction and strength (Correlation Coefficient r in [−1, +1]).',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Covariance', 'Correlation', 'Pearson r'],
              blocks: [
                {
                  type: 'list',
                  title: 'Covariance Interpretation',
                  items: [
                    '**Positive Covariance (`> 0`)**: Both variables move in the same direction (e.g., Hours Studied ↑ → Marks ↑).',
                    '**Negative Covariance (`< 0`)**: Variables move in opposite directions (e.g., Temperature ↓ → Jacket Sales ↑).',
                    '**Zero Covariance (`= 0`)**: No linear relationship.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Correlation Coefficient Range',
                  expression: '−1 ≤ r ≤ +1',
                  explanation:
                    'Measures **both strength and direction** of the linear relationship between two variables.',
                },
                {
                  type: 'table',
                  title: 'Correlation Scale',
                  headers: ['Correlation (r)', 'Meaning'],
                  rows: [
                    ['`+1`', 'Perfect positive correlation'],
                    ['`+0.8 to +1`', 'Strong positive'],
                    ['`+0.3 to +0.7`', 'Moderate positive'],
                    ['`0`', 'No linear correlation'],
                    ['`−0.3 to −0.7`', 'Moderate negative'],
                    ['`−0.8 to −1`', 'Strong negative'],
                    ['`−1`', 'Perfect negative correlation'],
                  ],
                },
              ],
            },
            {
              id: 'stats-skewness',
              title: 'Skewness (Asymmetry & Pearson Formula)',
              summary:
                'Symmetric vs Positive (Right) vs Negative (Left) skewness, Mean–Median–Mode ordering, Pearson formulas, and ML transforms.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Skewness', 'Right/Left Skew', 'Log Transform'],
              blocks: [
                {
                  type: 'image',
                  title: 'Symmetric Normal Distribution (Bell Curve)',
                  src: '/images/statistics/symmetric-normal-distribution.svg',
                  alt: 'Bell curve showing Mean = Median = Mode at 0 standard deviations',
                },
                {
                  type: 'table',
                  title: 'Types of Skewness',
                  headers: ['Type', 'Tail & Shape', 'Mean / Median / Mode'],
                  rows: [
                    ['**Symmetric (`= 0`)**', 'Left and right sides equal', '`Mean = Median = Mode`'],
                    ['**Positive (`> 0`, Right Skewed)**', 'Longer tail on right side', '`Mean > Median > Mode`'],
                    ['**Negative (`< 0`, Left Skewed)**', 'Longer tail on left side', '`Mean < Median < Mode`'],
                  ],
                },
                {
                  type: 'formula',
                  label: "Pearson's Skewness Formulas",
                  expression:
                    'Skewness = \\frac{Mean − Mode}{SD}     |     Skewness = \\frac{3(Mean − Median)}{SD}',
                  explanation:
                    'Use the second formula when mode is unavailable. For highly skewed ML features, apply **Log** or **Square Root** transformations.',
                },
              ],
            },
            {
              id: 'stats-kurtosis',
              title: 'Kurtosis (Tail Heaviness)',
              summary:
                'Compare Platykurtic (thin tails), Mesokurtic (normal), and Leptokurtic (fat tails) distributions and excess kurtosis.',
              difficulty: 'Intermediate',
              estimatedMinutes: 4,
              tags: ['Kurtosis', 'Platykurtic', 'Mesokurtic', 'Leptokurtic'],
              blocks: [
                {
                  type: 'image',
                  title: 'Types of Kurtosis',
                  src: '/images/statistics/kurtosis-types.svg',
                  alt: 'Platykurtic (thin tails), Mesokurtic, and Leptokurtic (fat tails) distributions',
                },
                {
                  type: 'table',
                  title: 'Kurtosis Types & Excess Kurtosis',
                  headers: ['Type', 'Excess Kurtosis', 'Meaning'],
                  rows: [
                    ['**Platykurtic**', '`< 0`', 'Lighter/thin tails; fewer extreme values'],
                    ['**Mesokurtic**', '`≈ 0`', 'Similar tail behavior to normal distribution'],
                    ['**Leptokurtic**', '`> 0`', 'Heavier/fat tails; more extreme values'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Compute Excess Kurtosis in Pandas
df["column"].kurt()`,
                  caption:
                    'Handling Kurtosis: investigate extreme values, verify validity, remove/cap outliers, or apply transformations.',
                },
              ],
            },
          ],
        },
        {
          id: 'stats-distributions-ci',
          title: '5. Probability Distributions & Confidence Intervals',
          description:
            'Bernoulli, Binomial, Poisson, Normal (68–95–99.7 rule), Discrete & Continuous Uniform distributions, and Confidence Intervals.',
          tags: ['Bernoulli', 'Binomial', 'Poisson', 'Normal', 'Uniform', 'Confidence Interval'],
          concepts: [
            {
              id: 'stats-bernoulli-binomial',
              title: 'Probability Distributions, Bernoulli & Binomial',
              summary:
                'Axioms of probability distributions, single-trial Bernoulli outcomes, and n-trial Binomial distribution with defective bulbs example.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Bernoulli', 'Binomial', 'PMF'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Probability Distribution Properties',
                  text: 'Every probability lies between `0` and `1`, and the **sum of all probabilities = 1** (e.g., fair die: each face `1..6` has probability $\\frac{1}{6}$).',
                },
                {
                  type: 'heading',
                  text: 'Bernoulli Distribution (Single Trial, 2 Outcomes)',
                },
                {
                  type: 'formula',
                  label: 'Bernoulli Mean & Variance (Success = p, Failure = 1 − p)',
                  expression: 'μ = p     |     σ^2 = p(1 − p)',
                  explanation:
                    'Examples: Coin toss (H/T), Bulb (ON/OFF), Email (Spam/Not Spam), Exam (Pass/Fail).',
                },
                {
                  type: 'heading',
                  text: 'Binomial Distribution (k Successes in n Independent Trials)',
                },
                {
                  type: 'formula',
                  label: 'Binomial PMF, Mean, Variance & SD',
                  expression:
                    'P(X = k) = ^{n}C_{k} p^{k} q^{n − k}     |     μ = np     |     σ^2 = np(1 − p)     |     σ = √(np(1 − p))',
                  explanation: 'Where $q = 1 − p$.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Defective Bulbs)',
                  question:
                    'Probability of a bulb being defective is 0.1. An inspector checks 8 bulbs. Find the probability that exactly 2 bulbs are defective.',
                  steps: [
                    'Step 1: n = 8, k = 2, p = 0.1, q = 1 − 0.1 = 0.9',
                    'Step 2–3: ^{8}C_{2} = \\frac{8!}{2!6!} = 28',
                    'Step 4: P(X = 2) = 28 × (0.1)^2 × (0.9)^6 = 28 × 0.01 × 0.531441 = 0.1488',
                  ],
                  answer: '0.1488 (≈ 14.88%)',
                },
                {
                  type: 'table',
                  title: 'Meaning of Probability Symbols',
                  headers: ['Expression', 'Meaning'],
                  rows: [
                    ['`P(X = 2)`', 'Exactly 2 successes'],
                    ['`P(X ≤ 2)`', 'At most 2 successes (`0, 1, 2`)'],
                    ['`P(X ≥ 4)`', 'At least 4 successes'],
                    ['`P(2 ≤ X ≤ 4)`', '`P(2) + P(3) + P(4)`'],
                    ['`P(X ≠ 3)`', 'All outcomes except 3'],
                  ],
                },
              ],
            },
            {
              id: 'stats-poisson',
              title: 'Poisson Distribution',
              summary:
                'Model event counts in a fixed interval with average rate λ, plus call-center worked example.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Poisson', 'Rate λ', 'Event Counts'],
              blocks: [
                {
                  type: 'paragraph',
                  text: '**Poisson Distribution** models the probability of `k` independent events occurring in a fixed interval at a constant average rate `λ` (e.g., calls/hour, accidents/day, server failures/month).',
                },
                {
                  type: 'formula',
                  label: 'Poisson Formula, Mean, Variance & SD',
                  expression:
                    'P(X = k) = \\frac{e^{−λ} λ^{k}}{k!}     |     μ = λ     |     σ^2 = λ     |     σ = √λ',
                  explanation:
                    'Where $e ≈ 2.718$. Complement / At-Least rule: $P(X ≥ k) = 1 − P(X ≤ k − 1)$.',
                },
                {
                  type: 'problem',
                  number: 'Ex (Call Center)',
                  question:
                    'A call center receives an average of 4 calls per hour. Find the probability of receiving exactly 2 calls in the next hour.',
                  steps: [
                    'Given: λ = 4, k = 2',
                    'P(X = 2) = \\frac{e^{−4} × 4^2}{2!} = \\frac{0.018315 × 16}{2} = 0.1465',
                  ],
                  answer: '0.1465 (≈ 14.65%)',
                },
              ],
            },
            {
              id: 'stats-normal-empirical',
              title: 'Normal Distribution & 68–95–99.7 Rule',
              summary:
                'Continuous symmetric bell curve, properties, Z-score conversion, and the 68–95–99.7 empirical rule.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Normal Distribution', '68-95-99.7 Rule', 'Bell Curve'],
              blocks: [
                {
                  type: 'image',
                  title: 'Normal Distribution & 68–95–99.7 Rule',
                  src: '/images/statistics/normal-distribution-68-95-997.svg',
                  alt: 'Normal distribution showing 34.1%, 13.6%, 2.1%, and 0.1% bands around Mean',
                },
                {
                  type: 'list',
                  title: 'Properties & 68–95–99.7 Empirical Rule',
                  items: [
                    'Bell-shaped and symmetric: `Mean = Median = Mode`, total area under curve = `1`.',
                    '**68%** of data lies within `μ ± 1σ`',
                    '**95%** of data lies within `μ ± 2σ`',
                    '**99.7%** of data lies within `μ ± 3σ`',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Normal Distribution Formulas',
                  expression:
                    'μ = \\frac{∑x}{N}     |     σ^2 = \\frac{∑(x − μ)^2}{N}     |     z = \\frac{X − μ}{σ}',
                },
              ],
            },
            {
              id: 'stats-uniform-distribution',
              title: 'Uniform Distribution (Discrete & Continuous)',
              summary:
                'Equal probability across finite discrete outcomes (1..n) and flat continuous density f(x) = 1/(b − a) over [a, b].',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Uniform Distribution', 'Discrete', 'Continuous'],
              blocks: [
                {
                  type: 'formula',
                  label: '1. Discrete Uniform Distribution (Values 1, 2, …, n)',
                  expression: 'μ = \\frac{n + 1}{2}     |     σ^2 = \\frac{n^2 − 1}{12}',
                  explanation: 'Examples: Coin toss, fair die roll, drawing a card.',
                },
                {
                  type: 'image',
                  title: '2. Continuous Uniform Distribution PDF',
                  src: '/images/statistics/continuous-uniform-pdf.svg',
                  alt: 'Continuous Uniform Distribution flat PDF of height 1/(b-a) from a to b',
                },
                {
                  type: 'formula',
                  label: 'Continuous Uniform PDF, Mean, Variance & SD',
                  expression:
                    'f(x) = \\frac{1}{b − a}     |     μ = \\frac{a + b}{2}     |     σ^2 = \\frac{(b − a)^2}{12}     |     σ = \\frac{b − a}{√12}',
                },
              ],
            },
            {
              id: 'stats-confidence-intervals',
              title: 'Confidence Intervals (CI)',
              summary:
                'Estimate population means as intervals using Standard Error, critical Z-values (90%, 95%, 99%), and Margin of Error.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Confidence Interval', 'Standard Error', 'Margin of Error'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Confidence Interval (Population SD Known)',
                  expression: 'CI = x̄ ± Z × \\frac{σ}{√n}',
                  explanation:
                    'Where **x̄** = Sample mean, **Z** = Critical Z-value, **σ** = Population SD, **n** = Sample size.',
                },
                {
                  type: 'table',
                  title: 'Common Critical Z-Values',
                  headers: ['Confidence Level', 'Z-Value'],
                  rows: [
                    ['90%', '`1.645`'],
                    ['95%', '`1.96`'],
                    ['99%', '`2.576`'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Ex (95% CI)',
                  question:
                    'A company wants to estimate average product weight. Given n = 100, x̄ = 50 kg, σ = 10 kg, CI = 95%. Find the confidence interval.',
                  steps: [
                    'Step 1 (Standard Error): SE = \\frac{σ}{√n} = \\frac{10}{√100} = 1',
                    'Step 2 (Margin of Error): ME = Z × SE = 1.96 × 1 = 1.96',
                    'Step 3 (Confidence Interval): CI = 50 ± 1.96 → Lower = 50 − 1.96 = 48.04, Upper = 50 + 1.96 = 51.96',
                  ],
                  answer: '48.04 kg to 51.96 kg (95% confidence)',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'numpy',
      title: '2. NumPy',
      description:
        'Numerical Python: ndarray creation, indexing & slicing, vectorization, broadcasting, math/stats functions, axis aggregation, reshaping, and stacking.',
      tags: ['ndarray', 'Broadcasting', 'Vectorization', 'Reshaping'],
      concepts: [],
      subTopics: [
        {
          id: 'np-intro-creation',
          title: '1. Introduction, Array Creation & Attributes',
          description:
            'What NumPy is, installation, 1D/2D/3D arrays, built-in array generators (zeros, ones, full, eye, arange, random), attributes, and astype().',
          tags: ['Setup', 'Array Creation', 'Attributes', 'astype'],
          concepts: [
            {
              id: 'np-what-is-and-types',
              title: 'What Is NumPy, Installation & Array Types',
              summary:
                'Why NumPy is faster and more memory-efficient than Python lists, installation, and 1D/2D/3D ndarray creation.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['ndarray', '1D/2D/3D', 'Setup'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is NumPy (Numerical Python)?',
                  text: '**NumPy** is a Python library for fast numerical computations, arrays, matrices, and mathematical operations. Its `ndarray` (N-dimensional array) is much faster and more memory-efficient than Python lists.',
                },
                {
                  type: 'list',
                  title: 'Why NumPy?',
                  items: [
                    'Faster than Python lists',
                    'Uses less memory',
                    'Supports multi-dimensional arrays',
                    'Provides mathematical and statistical functions',
                    'Foundation for Data Science, Machine Learning, AI, Pandas, and SciPy',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'numpy_setup.py',
                  code: `# Install NumPy
# python -m pip install numpy

import numpy as np

# NumPy array is a homogeneous data structure (same data type)
# Syntax: np.array(iterable)
a = np.array([1, 2, 3])
b = np.array([[1, 2, 3], [4, 5, 6]])

# Types of Arrays
arr_1d = np.array([10, 20, 30])                  # 1D Array: single row
arr_2d = np.array([[1, 2], [3, 4]])              # 2D Array: rows and columns
arr_3d = np.array([[[1, 2], [3, 4]],
                   [[5, 6], [7, 8]]])            # 3D Array: multiple 2D arrays`,
                },
              ],
            },
            {
              id: 'np-array-generators',
              title: 'Built-in Array Creation Functions',
              summary:
                'Creating arrays quickly with np.zeros(), np.ones(), np.full(), np.eye(), np.arange(), np.random.rand(), and np.random.randint().',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['zeros', 'ones', 'full', 'eye', 'arange', 'random'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'array_creation.py',
                  code: `import numpy as np

# 1. np.zeros(shape) - Array filled with zeros
print(np.zeros(5))
# [0. 0. 0. 0. 0.]

print(np.zeros((2, 3)))
# [[0. 0. 0.]
#  [0. 0. 0.]]

# 2. np.ones(shape) - Array filled with ones
print(np.ones((2, 3)))
# [[1. 1. 1.]
#  [1. 1. 1.]]

# 3. np.full(shape, value) - Array filled with a specified value
print(np.full((2, 2), 7))
# [[7 7]
#  [7 7]]

# 4. np.eye(n) - Identity matrix
print(np.eye(3))
# [[1. 0. 0.]
#  [0. 1. 0.]
#  [0. 0. 1.]]

# 5. np.arange(start, stop, step) - Values within a range
print(np.arange(1, 11))
# [ 1  2  3  4  5  6  7  8  9 10]

print(np.arange(0, 20, 2))
# [ 0  2  4  6  8 10 12 14 16 18]

# 6. np.random.rand(rows, cols) - Random floats in [0, 1) (changes every run)
print(np.random.rand(2, 3))
# e.g. [[0.45 0.89 0.12]
#       [0.67 0.31 0.95]]

# 7. np.random.randint(low, high, size) - Random integers in [low, high)
print(np.random.randint(1, 10, size=(2, 3)))
# e.g. [[4 8 2]
#       [7 1 5]]`,
                },
              ],
            },
            {
              id: 'np-attributes-and-astype',
              title: 'Array Attributes & Data Type Conversion',
              summary:
                'Inspect array metadata (ndim, shape, size, dtype, itemsize) and cast types using arr.astype().',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['ndim', 'shape', 'size', 'dtype', 'astype'],
              blocks: [
                {
                  type: 'table',
                  title: 'Array Attributes',
                  headers: ['Attribute', 'Meaning'],
                  rows: [
                    ['`a.ndim`', 'Number of dimensions'],
                    ['`a.shape`', 'Rows and columns'],
                    ['`a.size`', 'Total number of elements'],
                    ['`a.dtype`', 'Data type of elements'],
                    ['`a.itemsize`', 'Size of each element in bytes'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'astype_example.py',
                  code: `import numpy as np

arr = np.array([1, 2, 3, 4])

print(arr.astype(float))
# [1. 2. 3. 4.]

print(arr.astype(str))
# ['1' '2' '3' '4']

print(arr.astype(bool))
# [ True  True  True  True]`,
                },
              ],
            },
          ],
        },
        {
          id: 'np-indexing-operations',
          title: '2. Indexing, Slicing, Vectorization & Broadcasting',
          description:
            '1D/2D indexing, fancy & boolean indexing, 1D/2D slicing, vectorized arithmetic/comparisons, and broadcasting.',
          tags: ['Indexing', 'Slicing', 'Vectorized', 'Broadcasting'],
          concepts: [
            {
              id: 'np-indexing',
              title: 'Indexing (1D, 2D, Fancy & Boolean)',
              summary:
                'Access single elements by position, select multiple positions with fancy indexing, or filter with boolean conditions.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['1D Indexing', '2D Indexing', 'Fancy', 'Boolean'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'numpy_indexing.py',
                  code: `import numpy as np

# A. Indexing in 1D Array: arr[index]
arr = np.array([10, 20, 30, 40, 50])
print(arr[0])   # 10 (First element)
print(arr[2])   # 30 (Third element)
print(arr[-1])  # 50 (Last element)

# B. Indexing in 2D Array: arr[row_index, column_index]
arr2d = np.array([[1, 2, 3],
                  [4, 5, 6]])
print(arr2d[0, 0])  # 1 (First row, first col)
print(arr2d[0, 2])  # 3 (First row, third col)
print(arr2d[1, 1])  # 5 (Second row, second col)

# C. Fancy Indexing: select multiple indices with a list
print(arr[[0, 2, 4]])  # [10 30 50]

# D. Boolean Indexing: select elements matching a condition
print(arr[arr > 25])   # [30 40 50]

arr2d_b = np.array([[10, 20, 30],
                    [40, 50, 60]])
print(arr2d_b[arr2d_b > 30])  # [40 50 60]`,
                },
              ],
            },
            {
              id: 'np-slicing',
              title: 'Slicing (1D & 2D Arrays)',
              summary:
                'Extract sub-arrays using start:stop:step in 1D and row_slice, col_slice in 2D arrays.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Slicing', 'start:stop:step'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Slicing Syntax: arr[start:stop:step]',
                  text: '**Start**: starting index (included), **Stop**: ending index (excluded), **Step**: jump value (optional).',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'numpy_slicing.py',
                  code: `import numpy as np

# A. Slicing in 1D Array
arr = np.array([10, 20, 30, 40, 50])
print(arr[1:4])   # [20 30 40]
print(arr[:3])    # [10 20 30]
print(arr[2:])    # [30 40 50]
print(arr[::2])   # [10 30 50]

# B. Slicing in 2D Array: arr[row_start:row_stop, col_start:col_stop]
mat = np.array([[1, 2, 3],
                [4, 5, 6],
                [7, 8, 9]])
print(mat[0:2, 1:3])
# [[2 3]
#  [5 6]]`,
                },
              ],
            },
            {
              id: 'np-vectorization-broadcasting',
              title: 'Vectorized Operations & Broadcasting',
              summary:
                'Perform element-wise arithmetic and comparisons without loops, plus automatic shape expansion with broadcasting.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Vectorization', 'Broadcasting', 'Arithmetic'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Vectorized Operations',
                },
                {
                  type: 'paragraph',
                  text: 'Performing operations on entire arrays at once without using Python loops.',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'vectorized_ops.py',
                  code: `import numpy as np

a = np.array([10, 20, 30])
b = np.array([2, 4, 6])

# Arithmetic Operations
print(a + b)   # [12 24 36]
print(a - b)   # [ 8 16 24]
print(a * b)   # [ 20  80 180]
print(a / b)   # [5. 5. 5.]

# Scalar Operations
print(a + 10)  # [20 30 40]
print(a - 10)  # [ 0 10 20]
print(a * 10)  # [100 200 300]
print(a / 10)  # [1. 2. 3.]
print(a ** 2)  # [100 400 900]

# Comparison Operations
print(a > b)   # [ True  True  True]
print(a < b)   # [False False False]
print(a >= b)  # [ True  True  True]
print(a <= b)  # [False False False]
print(a == b)  # [False False False]
print(a != b)  # [ True  True  True]`,
                },
                {
                  type: 'heading',
                  text: 'Broadcasting',
                },
                {
                  type: 'paragraph',
                  text: "**Broadcasting** is NumPy's ability to perform operations on arrays of different shapes by automatically expanding the smaller array.",
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'broadcasting.py',
                  code: `import numpy as np

# Scalar with Array
arr = np.array([10, 20, 30])
print(arr + 5)  # [15 25 35]

# 1D Array with 2D Array
a = np.array([
    [1, 2, 3],
    [4, 5, 6]
])
b = np.array([10, 20, 30])
print(a + b)
# [[11 22 33]
#  [14 25 36]]`,
                },
              ],
            },
          ],
        },
        {
          id: 'np-math-stats-reshape',
          title: '3. Math, Statistics, Axis & Array Manipulation',
          description:
            'Mathematical & statistical functions, axis=0 vs axis=1 aggregation, reshaping (with -1), stacking, splitting, column_stack, and sorting.',
          tags: ['Math', 'Stats', 'Axis', 'Reshape', 'Stack/Split', 'Sort'],
          concepts: [
            {
              id: 'np-math-and-stats',
              title: 'Mathematical & Statistical Functions',
              summary:
                'Arithmetic/trig/rounding/exp/log functions alongside mean, median, std, var, percentile, quantile, argmax, and argmin.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Math Functions', 'Statistical Functions', 'argmax/argmin'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'math_functions.py',
                  code: `import numpy as np

a = np.array([4, 9, 16])
b = np.array([2, 3, 4])

# Arithmetic Functions
print(np.add(a, b))       # [ 6 12 20]
print(np.subtract(a, b))  # [ 2  6 12]
print(np.multiply(a, b))  # [ 8 27 64]
print(np.divide(a, b))    # [2. 3. 4.]
print(np.power(a, b))     # [   16   729 65536]

# Square Root and Cube Root
print(np.sqrt(a))         # [2. 3. 4.]
print(np.cbrt(a))         # [1.58740105 2.08008382 2.5198421 ]

# Absolute Value & Rounding
print(np.abs([-4, -9]))       # [4 9]
print(np.round([2.3, 2.7]))   # [2. 3.]
print(np.floor([2.3, 2.7]))   # [2. 2.]
print(np.ceil([2.3, 2.7]))    # [3. 3.]

# Exponential, Logarithmic & Trigonometric
print(np.exp([1, 2]))     # [2.71828183 7.3890561 ]
print(np.log(a))          # [1.38629436 2.19722458 2.77258872]
print(np.log10(a))        # [0.60205999 0.95424251 1.20411998]
print(np.sin(a))          # [-0.7568025   0.41211849 -0.28790332]
print(np.cos(a))          # [-0.65364362 -0.91113026 -0.95765948]
print(np.tan(a))          # [ 1.15782128 -0.45231566  0.30063224]`,
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'statistical_functions.py',
                  code: `import numpy as np

a = np.array([10, 20, 30, 40, 50])

# Mean and Median
print(np.mean(a))    # 30.0
print(np.median(a))  # 30.0

# Standard Deviation and Variance
print(np.std(a))     # 14.142135623730951
print(np.var(a))     # 200.0

# Sum, Minimum and Maximum
print(np.sum(a))     # 150
print(np.min(a))     # 10
print(np.max(a))     # 50

# Percentile (0-100) & Quantile (0-1)
print(np.percentile(a, 50))  # 30.0
print(np.quantile(a, 0.5))   # 30.0

# Index of Max & Min
print(np.argmax(a))  # 4
print(np.argmin(a))  # 0`,
                },
              ],
            },
            {
              id: 'np-axis-aggregation',
              title: 'Aggregation with Axis (axis=0 vs axis=1)',
              summary:
                'Perform column-wise (axis=0) and row-wise (axis=1) aggregations on 2D arrays.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['axis=0', 'axis=1', 'Aggregation'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Axis Rule',
                  text: '`axis=0` → **Column-wise** aggregation | `axis=1` → **Row-wise** aggregation.',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'axis_aggregation.py',
                  code: `import numpy as np

arr = np.array([[1, 2, 3],
                [4, 5, 6]])

print(np.sum(arr, axis=0))   # [5 7 9]
print(np.sum(arr, axis=1))   # [ 6 15]
print(np.mean(arr, axis=0))  # [2.5 3.5 4.5]
print(np.mean(arr, axis=1))  # [2. 5.]
print(np.min(arr, axis=0))   # [1 2 3]
print(np.max(arr, axis=1))   # [3 6]`,
                },
              ],
            },
            {
              id: 'np-reshape-stack-split-sort',
              title: 'Reshaping, Stacking, Splitting & Sorting',
              summary:
                'Change array dimensions (including automatic -1), vstack/hstack/column_stack, split/vsplit/hsplit, and np.sort / np.unique.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['reshape', 'vstack/hstack', 'split', 'column_stack', 'unique'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Reshaping Arrays (With & Without -1)',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'reshape_arrays.py',
                  code: `import numpy as np

arr = np.array([1, 2, 3, 4, 5, 6])

# A. Reshaping Without -1
print(arr.reshape(2, 3))
# [[1 2 3]
#  [4 5 6]]

print(arr.reshape(3, 2))
# [[1 2]
#  [3 4]
#  [5 6]]

# B. Reshaping With -1 (NumPy calculates the missing dimension: 6 / 2 = 3)
print(arr.reshape(2, -1))
# [[1 2 3]
#  [4 5 6]]

print(arr.reshape(-1, 2))
# [[1 2]
#  [3 4]
#  [5 6]]`,
                },
                {
                  type: 'heading',
                  text: 'Stacking, Column Stack & Splitting',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'stack_and_split.py',
                  code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# 1. Stacking
print(np.vstack((a, b)))  # Vertical Stacking
# [[1 2 3]
#  [4 5 6]]

print(np.hstack((a, b)))  # Horizontal Stacking
# [1 2 3 4 5 6]

# Column Stacking (1D arrays as columns of a 2D array)
print(np.column_stack((a, b)))
# [[1 4]
#  [2 5]
#  [3 6]]

# 2. Splitting
arr1d = np.array([1, 2, 3, 4, 5, 6])
print(np.split(arr1d, 2))
# [array([1, 2, 3]), array([4, 5, 6])]

arr2d = np.array([[1, 2, 3],
                  [4, 5, 6]])
print(np.vsplit(arr2d, 2))
# [array([[1, 2, 3]]), array([[4, 5, 6]])]

print(np.hsplit(arr2d, 3))
# [array([[1], [4]]), array([[2], [5]]), array([[3], [6]])]`,
                },
                {
                  type: 'heading',
                  text: 'Sorting and Unique Counts',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'sort_unique.py',
                  code: `import numpy as np

arr = np.array([4, 2, 7, 2, 9, 4, 2])

print(np.sort(arr))    # [2 2 2 4 4 7 9]
print(np.unique(arr))  # [2 4 7 9]

unq, c = np.unique(arr, return_counts=True)
print("Unique Values:", unq)  # Unique Values: [2 4 7 9]
print("Counts:", c)           # Counts: [3 2 1 1]`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'pandas',
      title: '3. Pandas',
      description:
        'Python data manipulation & analysis: Series, DataFrames, File I/O, data cleaning, IQR/Z-Score outliers, filtering, sorting, GroupBy & correlation.',
      tags: ['Series', 'DataFrame', 'Cleaning', 'Outliers', 'GroupBy'],
      concepts: [],
      subTopics: [
        {
          id: 'pd-intro-series',
          title: '1. Introduction & Pandas Series',
          description:
            'Why Pandas, installation, Series structure, creating/accessing Series, arithmetic operations, attributes, and practice tasks.',
          tags: ['Series', 'Index', 'Attributes', 'Tasks'],
          concepts: [
            {
              id: 'pd-intro-and-setup',
              title: 'Introduction, Data Structures & Installation',
              summary:
                'Series vs DataFrame overview, why Pandas simplifies tabular analysis, and pip install / version check.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Intro', 'Series', 'DataFrame', 'Setup'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Introduction to Pandas',
                  text: '**Pandas** is an open-source Python library used for **data manipulation, data cleaning, data analysis, and data processing**. It makes handling large datasets much easier than raw Python lists and dictionaries.',
                },
                {
                  type: 'table',
                  title: 'Main Data Structures',
                  headers: ['Data Structure', 'Description'],
                  rows: [
                    ['`Series`', '1-Dimensional labeled data'],
                    ['`DataFrame`', '2-Dimensional tabular data'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'pandas_setup.py',
                  code: `# Install Pandas
# pip install pandas

# Load Pandas
import pandas as pd

# Check Pandas Version
print(pd.__version__)`,
                },
              ],
            },
            {
              id: 'pd-series-create-access',
              title: 'Creating & Accessing a Pandas Series',
              summary:
                '1D labeled arrays created from lists, dictionaries, or custom indexes, and accessing values by position or label.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Series', 'Dictionary', 'Custom Index'],
              blocks: [
                {
                  type: 'table',
                  title: 'Series Structure',
                  headers: ['Component', 'Description'],
                  rows: [
                    ['`Index`', 'Labels used to identify values'],
                    ['`Values`', 'Actual data stored in the Series'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'series_creation.py',
                  code: `import pandas as pd

# 1. Creating a Series from a list
s1 = pd.Series([10, 20, 30, 40])
print(s1)
# 0    10
# 1    20
# 2    30
# 3    40
# dtype: int64

# 2. Creating a Series from a Dictionary
s2 = pd.Series({
    "Maths": 90,
    "Science": 85,
    "English": 88
})
print(s2)
# Maths      90
# Science    85
# English    88
# dtype: int64

# 3. Creating a Series with Custom Index
s3 = pd.Series(
    [90, 85, 88],
    index=["Maths", "Science", "English"]
)
print(s3)`,
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'series_access.py',
                  code: `import pandas as pd

# Accessing values using default integer position
s = pd.Series([10, 20, 30, 40, 50])
print(s[0])  # 10 (First value)
print(s[2])  # 30 (Third value)
print(s[4])  # 50 (Fifth value)

# Accessing values using custom index labels
marks = pd.Series([90, 85, 88], index=["Maths", "Science", "English"])
print(marks["Maths"])    # 90
print(marks["Science"])  # 85
print(marks["English"])  # 88`,
                },
              ],
            },
            {
              id: 'pd-series-ops-attrs-tasks',
              title: 'Series Operations, Attributes & Practice Tasks',
              summary:
                'Element-wise arithmetic on Series, inspecting index/values/dtype/shape/size, plus Mini and Challenge practice tasks.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Series Operations', 'Attributes', 'Practice'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'series_ops_and_attrs.py',
                  code: `import pandas as pd

# Basic Operations perform arithmetic on every element
s = pd.Series([10, 20, 30, 40])
print(s + 5)  # 15, 25, 35, 45
print(s - 5)  # 5, 15, 25, 35
print(s * 2)  # 20, 40, 60, 80
print(s / 2)  # 5.0, 10.0, 15.0, 20.0

# Attributes of Series
print(s.index)   # RangeIndex(start=0, stop=4, step=1)
print(s.values)  # [10 20 30 40]
print(s.dtype)   # int64
print(s.shape)   # (4,)
print(s.size)    # 4`,
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'series_practice_tasks.py',
                  code: `import pandas as pd

# Mini Task – Series Practice
marks = pd.Series(
    [85, 90, 78, 92],
    index=["Sai", "Ram", "Krishna", "Ravi"]
)
print(marks)          # 1. Entire Series
print(marks["Ram"])   # 2. Ram's marks -> 90
print(marks + 5)      # 3. Add 5 bonus marks
print(marks.dtype)    # 4. Data type -> int64
print(marks.size)     # 5. Total students -> 4

# Challenge Task – Series Practice
temperature = pd.Series(
    [32, 35, 30, 34],
    index=["Mon", "Tue", "Wed", "Thu"]
)
print(temperature["Wed"])  # 1. Wednesday -> 30
print(temperature + 2)     # 2. Increase all by 2
print(temperature.size)    # 3. Number of days -> 4
print(temperature.dtype)   # 4. Data type -> int64
print(temperature.values)  # 5. Values -> [32 35 30 34]`,
                },
              ],
            },
          ],
        },
        {
          id: 'pd-dataframe-io',
          title: '2. DataFrames & File I/O',
          description:
            '2D DataFrames, attributes, column/row selection (loc/iloc), updating/dropping/sorting, reading CSV/Excel/JSON/Parquet, and inspection.',
          tags: ['DataFrame', 'loc/iloc', 'read_csv', 'Inspection'],
          concepts: [
            {
              id: 'pd-df-create-attributes',
              title: 'Creating a DataFrame & Attributes',
              summary:
                'Build 2D tabular DataFrames from dictionaries and inspect shape, columns, index, values, dtypes, ndim, empty, and size.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['DataFrame', 'Attributes'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'A **DataFrame** is a 2-Dimensional tabular data structure in Pandas consisting of rows and columns (a collection of multiple Series).',
                },
                {
                  type: 'table',
                  title: 'Sample DataFrame',
                  headers: ['Index', 'Name', 'Age'],
                  rows: [
                    ['0', 'Sai', '21'],
                    ['1', 'Ram', '22'],
                    ['2', 'Krishna', '23'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'dataframe_attributes.py',
                  code: `import pandas as pd

df = pd.DataFrame({
    "Name": ["Sai", "Ram", "Krishna"],
    "Age": [21, 22, 23]
})

print(df.shape)    # (3, 2)
print(df.columns)  # Index(['Name', 'Age'], dtype='object')
print(df.index)    # RangeIndex(start=0, stop=3, step=1)
print(df.values)
# [['Sai' 21]
#  ['Ram' 22]
#  ['Krishna' 23]]
print(df.dtypes)
# Name    object
# Age      int64
# dtype: object
print(df.ndim)     # 2
print(df.empty)    # False
print(df.size)     # 6`,
                },
              ],
            },
            {
              id: 'pd-df-operations-and-task',
              title: 'DataFrame Operations (Select, loc/iloc, Update, Drop, Sort)',
              summary:
                'Single/multiple column selection, label vs positional indexing (loc/iloc), adding/updating/deleting columns, filtering, sorting, and conditional updates.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['loc', 'iloc', 'drop', 'sort_values', 'Task'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'dataframe_operations.py',
                  code: `import pandas as pd

# A. Create DataFrame
df = pd.DataFrame({
    "Name": ["Sai", "Ram", "Krishna"],
    "Age": [21, 22, 23]
})

# B. Single Column Selection
print(df["Name"])

# C. Multiple Column Selection
print(df[["Name", "Age"]])

# D. Row Selection: loc[] (label) vs iloc[] (position)
df_labeled = pd.DataFrame({
    "Name": ["Sai", "Ram", "Krishna"],
    "Age": [21, 22, 23]
}, index=["A", "B", "C"])

print(df_labeled.loc["B"])        # Row by label -> Name: Ram, Age: 22
print(df_labeled.iloc[1])         # Row by position -> Name: Ram, Age: 22
print(df_labeled.loc["B", "Age"]) # Specific cell by label -> 22
print(df_labeled.iloc[1, 1])      # Specific cell by position -> 22

# E. Add New Column
df["Marks"] = [85, 90, 95]

# F. Update Value
df.loc[0, "Age"] = 25

# G. Filtering
print(df[df["Age"] > 22])

# H. Delete Column
df = df.drop("Marks", axis=1)

# I. Sorting
print(df.sort_values("Age"))`,
                },
                {
                  type: 'heading',
                  text: 'Conditional Selection & Update Task',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'dataframe_task.py',
                  code: `import pandas as pd

df = pd.DataFrame({
    "Name": ["Sai", "Ram", "Krishna"],
    "Age": [21, 22, 23],
    "Marks": [75, 85, 70]
})

# Entire rows where Marks < 80
print(df.loc[df["Marks"] < 80])
#       Name  Age  Marks
# 0      Sai   21     75
# 2  Krishna   23     70

# One column where Marks < 80
print(df.loc[df["Marks"] < 80, "Name"])
# 0        Sai
# 2    Krishna

# Multiple columns where Marks < 80
print(df.loc[df["Marks"] < 80, ["Name", "Marks"]])

# Specific value using condition
print(df.loc[df["Name"] == "Sai", "Marks"])  # 0 -> 75

# Update one column using condition (Sai: 75->85, Krishna: 70->80)
df.loc[df["Marks"] < 80, "Marks"] += 10

# Update multiple columns where Marks >= 80 (now matches all 3 rows: 85, 85, 80)
df.loc[df["Marks"] >= 80, ["Age", "Marks"]] = [25, 100]
print(df)
#       Name  Age  Marks
# 0      Sai   25    100
# 1      Ram   25    100
# 2  Krishna   25    100`,
                  caption:
                    'Note: Because `+= 10` raises Sai (75 → 85) and Krishna (70 → 80), all three rows satisfy `Marks >= 80` on the next line and update to `[25, 100]`.',
                },
              ],
            },
            {
              id: 'pd-file-io-and-inspection',
              title: 'Reading File Formats & Data Inspection',
              summary:
                'Load CSV, Excel, JSON, Text, and Parquet files (including encoding & separator fixes) and inspect structure with head, tail, info, and describe.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['read_csv', 'head/tail', 'info', 'describe'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'file_io.py',
                  code: `import pandas as pd

# Reading Different File Formats
df_csv = pd.read_csv("data.csv")
df_xlsx = pd.read_excel("data.xlsx")
df_json = pd.read_json("data.json")
df_txt = pd.read_table("data.txt")
df_parquet = pd.read_parquet("data.parquet")

# Practical Fixes for CSV
# If an encoding error occurs:
df = pd.read_csv("data.csv", encoding="latin1")

# If data is not splitting into columns correctly:
df = pd.read_csv("data.csv", sep=";")`,
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'data_inspection.py',
                  code: `import pandas as pd

df = pd.read_csv("data.csv")

print(df.head())      # First 5 rows
print(df.tail())      # Last 5 rows
print(df.shape)       # (Rows, Columns)
print(df.info())      # Dataset summary (non-nulls, dtypes, memory)
print(df.describe())  # Statistical summary
print(df.columns)     # Column names
print(df.dtypes)      # Data types`,
                },
              ],
            },
          ],
        },
        {
          id: 'pd-cleaning-outliers',
          title: '3. Data Cleaning & Outlier Handling',
          description:
            'Handle missing values, duplicates, data type conversion, string cleaning, and detect/remove/cap outliers with IQR and Z-Score.',
          tags: ['Missing Values', 'Duplicates', 'Strings', 'IQR', 'Z-Score'],
          concepts: [
            {
              id: 'pd-data-cleaning',
              title: 'Data Cleaning (Missing Values, Duplicates, Types & Strings)',
              summary:
                'Inspect and impute/drop nulls, remove duplicate rows, cast columns with astype/to_datetime, and clean text with .str methods.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['fillna', 'dropna', 'drop_duplicates', 'astype', '.str'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'data_cleaning.py',
                  code: `import pandas as pd

# A. Handling Missing Values
print(df.isnull())             # True/False matrix
print(df.isnull().sum())       # Missing count per column
print(df.isnull().sum().sum()) # Total missing values

# Fill numerical missing values with mean / median
df["Age"] = df["Age"].fillna(df["Age"].mean())
df["Sal"] = df["Sal"].fillna(df["Sal"].median())

# Fill categorical missing values with mode
df["City"] = df["City"].fillna(df["City"].mode()[0])

# Remove rows or columns with missing values
df.dropna(inplace=True)          # Drop rows with nulls
df.dropna(axis=1, inplace=True)  # Drop columns with nulls

# B. Handling Duplicates
print(df.duplicated())           # True/False per row
print(df.duplicated().sum())     # Count duplicate rows
print(df[df.duplicated()])       # Show duplicate rows
df.drop_duplicates(inplace=True) # Remove duplicates permanently

# C. Data Type Conversion
df["Age"] = df["Age"].astype(int)
df["Sal"] = df["Sal"].astype(float)
df["City"] = df["City"].astype("category")
df["Date"] = pd.to_datetime(df["Date"])
print(df.dtypes)

# D. String Handling
df["Name"] = df["Name"].str.strip()
df["Name"] = df["Name"].str.lower()
df["Name"] = df["Name"].str.upper()
df["Name"] = df["Name"].str.title()
df["City"] = df["City"].str.replace("Hyd", "Hyderabad")
df["Name"] = df["Name"].str.replace("@", "", regex=False)

print(df["City"].unique())        # Unique categories
print(df["City"].value_counts())  # Category counts`,
                  caption:
                    'Fixed typo `df["SaL"]` → `df["Sal"]` so median imputation updates the `Sal` column in place.',
                },
              ],
            },
            {
              id: 'pd-outlier-handling',
              title: 'Outlier Handling (IQR Method & Z-Score Method)',
              summary:
                'Detect, remove, or cap unusual values across single or multiple columns using Interquartile Range (IQR) and Z-Score (> 3).',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Outliers', 'IQR', 'Z-Score', 'Capping'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'What Are Outliers?',
                  text: '**Outliers** are data points significantly different from other values in a dataset. Outlier handling detects, removes, or caps these unusual values.',
                },
                {
                  type: 'heading',
                  text: 'Method 1: IQR (Interquartile Range) Method',
                },
                {
                  type: 'list',
                  items: [
                    '**Q1**: First Quartile (`25th` percentile), **Q3**: Third Quartile (`75th` percentile)',
                    '**IQR** = `Q3 − Q1`',
                    '**Lower Bound** = `Q1 − 1.5 × IQR` | **Upper Bound** = `Q3 + 1.5 × IQR`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'outliers_iqr.py',
                  code: `# 1. Detect Outliers
Q1 = df["Sal"].quantile(0.25)
Q3 = df["Sal"].quantile(0.75)
IQR = Q3 - Q1

lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

outliers = df[(df["Sal"] < lower) | (df["Sal"] > upper)]

# 2. Remove Outliers
df = df[(df["Sal"] >= lower) & (df["Sal"] <= upper)]

# 3. Cap Outliers (Winsorization)
df.loc[df["Sal"] > upper, "Sal"] = upper
df.loc[df["Sal"] < lower, "Sal"] = lower

# Handling Outliers in Multiple Columns (Remove or Cap)
cols = ["Age", "Sal", "Marks"]
for col in cols:
    q1 = df[col].quantile(0.25)
    q3 = df[col].quantile(0.75)
    iqr = q3 - q1
    lower = q1 - 1.5 * iqr
    upper = q3 + 1.5 * iqr
    # Cap Outliers:
    df.loc[df[col] > upper, col] = upper
    df.loc[df[col] < lower, col] = lower`,
                  caption:
                    'Added missing `IQR = Q3 - Q1` calculation and fixed `Upper` / `"sal"` casing bugs.',
                },
                {
                  type: 'heading',
                  text: 'Method 2: Z-Score Method',
                },
                {
                  type: 'list',
                  items: [
                    '**Detect**: `|Z-Score| > 3`',
                    '**Remove**: Keep rows where `|Z-Score| ≤ 3`',
                    '**Cap**: Replace values outside `Mean ± 3 × Std` with the boundary.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'outliers_zscore.py',
                  code: `from scipy.stats import zscore

# 1. Detect Outliers
df["z_score"] = zscore(df["Sal"])
outliers = df[abs(df["z_score"]) > 3]

# 2. Remove Outliers
df = df[abs(df["z_score"]) <= 3]

# 3. Cap Outliers
mean = df["Sal"].mean()
std = df["Sal"].std()
upper = mean + 3 * std
lower = mean - 3 * std

df.loc[df["Sal"] > upper, "Sal"] = upper
df.loc[df["Sal"] < lower, "Sal"] = lower`,
                },
              ],
            },
          ],
        },
        {
          id: 'pd-analysis-stats',
          title: '4. Filtering, Sorting, GroupBy & Statistics',
          description:
            'Boolean filtering (&, |), sorting rows/indexes, multi-agg GroupBy, descriptive statistics, and correlation analysis.',
          tags: ['Filtering', 'Sorting', 'GroupBy', 'Statistics', 'Correlation'],
          concepts: [
            {
              id: 'pd-filtering-sorting-groupby',
              title: 'Filtering, Sorting & GroupBy Aggregation',
              summary:
                'Filter rows with conditions (&, |), sort by values or index, and compute multi-metric aggregations with groupby().agg().',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Filtering', 'sort_values', 'groupby', 'agg'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'filter_sort_groupby.py',
                  code: `import pandas as pd

# Filtering
df[df["Marks"] > 80]                               # Marks > 80
df[df["Age"] < 22]                                 # Age < 22
df[df["City"] == "Hyd"]                            # City == "Hyd"
df[(df["Marks"] > 80) & (df["Age"] > 21)]          # AND
df[(df["Marks"] > 80) | (df["City"] == "Hyd")]     # OR
df.loc[df["Marks"] < 80, ["Name", "Marks"]]        # Filter + Select Columns

# Sorting
df.sort_values("Marks")                   # Ascending
df.sort_values("Marks", ascending=False)  # Descending
df.sort_values(["City", "Marks"])         # Multiple Columns
df.sort_index()                           # Sort by Index

# GroupBy & Aggregation
df_city = pd.DataFrame({
    "Name": ["Sai", "Ram", "Krishna"],
    "City": ["Hyd", "Hyd", "Vizag"],
    "Marks": [75, 85, 70]
})

print(
    df_city.groupby("City")["Marks"].agg([
        "mean",     # Average
        "sum",      # Total
        "count",    # Count
        "max",      # Highest
        "min",      # Lowest
        "median",   # Middle Value
        "std",      # Standard Deviation
        "var",      # Variance
        "nunique"   # Unique Count
    ])
)`,
                },
              ],
            },
            {
              id: 'pd-statistics-and-correlation',
              title: 'Statistics & Correlation Analysis Using Pandas',
              summary:
                'Compute summary statistics (mean, median, mode, std, var, nunique) and pairwise numerical correlations with df.corr().',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Statistics', 'describe', 'corr'],
              blocks: [
                {
                  type: 'code',
                  language: 'python',
                  filename: 'pandas_stats_corr.py',
                  code: `import pandas as pd

# Complete Statistical Summary
print(df.describe())

# Individual Statistics on a Column
print("Mean:", df["Marks"].mean())
print("Median:", df["Marks"].median())
print("Mode:", df["Marks"].mode()[0])
print("Min:", df["Marks"].min())
print("Max:", df["Marks"].max())
print("Count:", df["Marks"].count())
print("Sum:", df["Marks"].sum())
print("Std:", df["Marks"].std())
print("Var:", df["Marks"].var())
print("Unique:", df["Marks"].nunique())

# Correlation Analysis
print(df.corr(numeric_only=True))
print("Age vs Marks:", df["Age"].corr(df["Marks"]))
print("Age vs Salary:", df["Age"].corr(df["Salary"]))
print("Marks vs Salary:", df["Marks"].corr(df["Salary"]))`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'matplotlib',
      title: '4. Matplotlib',
      description:
        'Numerical data visualization in Python: installation, bar & pie charts, histograms, box plots, line & scatter plots, and subplots.',
      tags: ['Pyplot', 'Bar & Pie', 'Histogram & Box', 'Line & Scatter', 'Subplots'],
      concepts: [],
      subTopics: [
        {
          id: 'mpl-intro-summary',
          title: '1. Introduction, Setup & ML Summary',
          description:
            'What Matplotlib does, applications in Data Science/ML/Business, installation & import, 7 common steps, and ML task plot guide.',
          tags: ['Setup', 'Applications', 'ML Task Guide'],
          concepts: [
            {
              id: 'mpl-what-is-and-install',
              title: 'What Is Matplotlib, Applications & Installation',
              summary:
                'Instant visual insights, applications across Data Science, ML, and Business Analytics, plus installation and version verification.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Intro', 'Installation', 'Applications'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Matplotlib',
                  text: '**Matplotlib** converts numerical data into visual graphs that are easier to understand. You can instantly see **Trends**, **Comparisons**, **Relationships**, **Distributions**, and **Outliers**.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Applications of Matplotlib',
                  items: [
                    '**Data Science**: Used to visualize datasets and identify trends, patterns, and outliers.',
                    '**Machine Learning**: Used to visualize model performance, such as accuracy, loss, and predictions.',
                    '**Business Analytics**: Used to create charts and reports for business decision-making.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'setup_matplotlib.py',
                  code: `# 1. Installation
# A. Google Colab:
!pip install matplotlib

# B. Command Prompt (CMD):
python -m pip install matplotlib

# 2. Import Matplotlib
import matplotlib.pyplot as plt
import matplotlib

# 3. Check Installation
print("Matplotlib Version:", matplotlib.__version__)
print("Matplotlib imported successfully!")`,
                },
              ],
            },
            {
              id: 'mpl-ml-summary-and-steps',
              title: 'ML Task Summary & Common Steps',
              summary:
                'Quick reference mapping each plot type to its primary ML task and the 7 common steps to create any graph in Matplotlib.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['ML Tasks', 'Workflow', 'Summary'],
              blocks: [
                {
                  type: 'table',
                  title: 'Plot Name vs Main ML Task & Purpose',
                  headers: ['Plot Name', 'Main ML Task', 'Purpose'],
                  rows: [
                    [
                      '**Line Plot**',
                      'Regression',
                      'Show trends or continuous value changes.',
                    ],
                    [
                      '**Bar Plot**',
                      'Classification',
                      'Compare categories/classes.',
                    ],
                    [
                      '**Scatter Plot**',
                      'Regression',
                      'Show relationship between two numerical variables.',
                    ],
                    [
                      '**Histogram**',
                      'Both (EDA)',
                      'Show distribution of numerical data.',
                    ],
                    [
                      '**Pie Chart**',
                      'Classification (EDA)',
                      'Show percentage/proportion of categories.',
                    ],
                    [
                      '**Box Plot**',
                      'Both (EDA)',
                      'Detect outliers and analyze data distribution.',
                    ],
                    [
                      '**Subplots**',
                      'Both',
                      'Compare multiple graphs in one figure.',
                    ],
                  ],
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Common Steps for Creating Any Graph Using Matplotlib',
                  items: [
                    '**Import Library** – Import Matplotlib (`import matplotlib.pyplot as plt`).',
                    '**Prepare Data** – Define X-axis and Y-axis values.',
                    '**Create Figure** – Create the figure and axes if required (`plt.figure()`).',
                    '**Plot Graph** – Use the appropriate plotting function.',
                    '**Add Labels** – Set graph title (`plt.title()`) and X-axis, Y-axis labels.',
                    '**Customize Graph** – Add colors, legends, grid, etc. (if required).',
                    '**Display Graph** – Use `plt.show()`.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'mpl-categorical',
          title: '2. Categorical Data Visualizations',
          description:
            'Compare categories and proportions using Bar Plot (plt.bar) and Pie Chart (plt.pie).',
          tags: ['Bar Plot', 'Pie Chart', 'Categorical'],
          concepts: [
            {
              id: 'mpl-bar-plot',
              title: 'A. Bar Plot (plt.bar)',
              summary:
                'Use rectangular bars to compare values across categories, with parameters, Product Sales example, output chart, and ML uses.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Bar Plot', 'plt.bar', 'Classification'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'A **Bar Plot** is a graph that uses rectangular bars to compare values between different categories.',
                },
                {
                  type: 'table',
                  title: 'Bar Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'Categories (X-axis)', "`['A', 'B', 'C']`"],
                    ['`height`', 'Bar height (Y-axis)', '`[10, 20, 30]`'],
                    ['`color`', 'Bar color', "`'red'`, `'blue'`, `'green'`"],
                    ['`width`', 'Width of bars', '`0.4`, `0.6`, `0.8`'],
                    ['`label`', 'Legend label', "`'Sales'`"],
                    ['`alpha`', 'Transparency', '`0.0` to `1.0`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'bar_plot_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
products = ['Laptop', 'Mobile', 'Tablet', 'TV']
sales = [120, 200, 150, 180]

# Figure
plt.figure(figsize=(8, 5))

# Bar Plot
plt.bar(products, sales, color='skyblue', width=0.6, label='Sales')

# Title and Labels
plt.title("Product Sales")
plt.xlabel("Products")
plt.ylabel("Units Sold")

# Grid & Legend
plt.grid(True)
plt.legend()

# Display Graph
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/matplotlib/barplot.svg',
                  alt: 'Matplotlib Bar Plot output: Product Sales',
                },
                {
                  type: 'table',
                  title: 'Interpretations',
                  headers: ['Observation', 'Interpretation'],
                  rows: [
                    ['Tallest Bar', 'Highest value'],
                    ['Shortest Bar', 'Lowest value'],
                    ['Equal Bars', 'Equal values'],
                    ['Bigger Difference', 'Greater variation between categories'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Applications in Machine Learning',
                  text: 'Used to compare **class counts**, **model accuracy**, and **performance across categories**.',
                },
              ],
            },
            {
              id: 'mpl-pie-chart',
              title: 'B. Pie Chart (plt.pie)',
              summary:
                'Circular percentage breakdown across categories with autopct, startangle, and explode.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Pie Chart', 'plt.pie', 'Class Distribution'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'A **Pie Chart** is a circular graph that shows how each category contributes to the whole (`100%`).',
                },
                {
                  type: 'list',
                  title: 'Uses',
                  items: [
                    'Compares contributions of different categories.',
                    'Displays percentages.',
                    'Widely used in **classification tasks** to visualize **class distribution**.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Pie Chart Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'Input data values', '`[40, 30, 20, 10]`'],
                    ['`labels`', 'Category names', "`['A', 'B', 'C']`"],
                    ['`colors`', 'Slice colors', "`['red', 'blue', 'green']`"],
                    ['`autopct`', 'Display percentages', "`'%1.1f%%'`"],
                    ['`startangle`', 'Rotate the chart', '`90`, `180`'],
                    ['`explode`', 'Separate a slice', '`[0, 0.1, 0, 0]`'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Important Plot Functions',
                  headers: ['Function', 'Purpose'],
                  rows: [
                    ['`plt.figure()`', 'Create figure / Set figure size'],
                    ['`plt.title()`', 'Add graph title'],
                    ['`plt.legend()`', 'Show legend (Optional)'],
                    ['`plt.show()`', 'Display graph'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'pie_chart_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
market_share = [40, 30, 20, 10]
companies = ['Apple', 'Samsung', 'Xiaomi', 'Others']

# Figure
plt.figure(figsize=(6, 6))

# Pie Chart
plt.pie(
    market_share,
    labels=companies,
    colors=['skyblue', 'orange', 'green', 'red'],
    autopct='%1.1f%%',
    startangle=90,
    explode=[0, 0.1, 0, 0]
)

# Title & Display
plt.title("Mobile Market Share")
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/matplotlib/piechart.svg',
                  alt: 'Matplotlib Pie Chart output: Mobile Market Share',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Pie Chart',
                  points: [
                    '**Larger slice**: Higher percentage, highest contributing category.',
                    '**Smaller slice**: Lower percentage, lowest contributing category.',
                    '**Total**: All slices represent `100%`.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'mpl-numerical',
          title: '3. Numerical Data Visualizations',
          description:
            'Inspect numerical distributions, skewness, quartiles, and outliers using Histogram (plt.hist) and Box Plot (plt.boxplot).',
          tags: ['Histogram', 'Box Plot', 'Skewness', 'Outliers'],
          concepts: [
            {
              id: 'mpl-histogram',
              title: 'A. Histogram (plt.hist)',
              summary:
                'Visualize continuous numerical feature frequencies across bins and identify normal, right-skewed, left-skewed, or uniform distributions.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Histogram', 'plt.hist', 'Bins', 'Skewness'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'What Is a Histogram?',
                  text: 'A **Histogram** is a graph that shows the distribution (frequency) of continuous numerical data by dividing it into intervals called **bins**. Widely used in **regression tasks** for understanding numerical feature distributions.',
                },
                {
                  type: 'list',
                  title: 'Uses',
                  items: [
                    'Understand data distribution.',
                    'Identify skewness.',
                    'Find the frequency of values.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Histogram Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'Input data', '`[10, 20, 30]`'],
                    ['`bins`', 'No. of intervals', '`5`, `10`'],
                    ['`color`', 'Bar color', "`'blue'`, `'green'`, `'red'`"],
                    ['`edgecolor`', 'Border color', "`'black'`"],
                    ['`alpha`', 'Transparency', '`0.0` to `1.0`'],
                    ['`label`', 'Legend label', "`'Marks'`"],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'histogram_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
marks = [45, 50, 55, 60, 62, 65, 68, 70, 72, 75,
         78, 80, 82, 85, 90, 92, 95]

# Figure
plt.figure(figsize=(8, 5))

# Histogram
plt.hist(
    marks,
    bins=5,
    color='skyblue',
    edgecolor='black',
    alpha=0.8,
    label='Marks'
)

# Title and Labels
plt.title("Marks Distribution")
plt.xlabel("Marks")
plt.ylabel("Frequency")

# Grid, Legend & Display
plt.grid(True)
plt.legend()
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/matplotlib/histogram.svg',
                  alt: 'Matplotlib Histogram output: Marks Distribution',
                },
                {
                  type: 'image',
                  title: 'Graph Interpretation (Distribution Shapes)',
                  src: '/images/matplotlib/histogram-interpretations.svg',
                  alt: 'Normal, Right Skewed, Left Skewed, and Uniform distribution shapes',
                },
                {
                  type: 'keyTakeaways',
                  title: 'Histogram Interpretation',
                  points: [
                    '**Bar Height**: Shows frequency of values.',
                    '**Peak**: Most frequent range (bin).',
                    '**Normal Distribution**: Symmetrical bell-shaped curve.',
                    '**Right-Skewed**: Tail extends to the right.',
                    '**Left-Skewed**: Tail extends to the left.',
                    '**Uniform Distribution**: Bars have nearly equal heights.',
                    '**Spread**: Shows data variation.',
                  ],
                },
              ],
            },
            {
              id: 'mpl-box-plot',
              title: 'B. Box Plot (plt.boxplot)',
              summary:
                'Summarize numerical spread via min, Q1, median, Q3, max, IQR, and detect outliers.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Box Plot', 'plt.boxplot', 'IQR', 'Outliers'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'A **Box Plot** summarizes the distribution of numerical data and identifies **outliers**. Widely used in **EDA, classification, and regression tasks**.',
                },
                {
                  type: 'table',
                  title: 'Parameters of a Box Plot',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'Input data', '`[10, 20, 30]`'],
                    ['`labels`', 'Box labels', "`['Marks']`"],
                    ['`showmeans`', 'Show mean', '`True`, `False`'],
                    ['`showfliers`', 'Show outliers', '`True`, `False`'],
                    ['`showmedians`', 'Show median', '`True`, `False`'],
                    ['`patch_artist`', 'Fill box with color', '`True`, `False`'],
                    ['`widths`', 'Width of box', '`0.3`, `0.5`, `0.8`'],
                  ],
                },
                {
                  type: 'image',
                  title: 'Box Plot Structure',
                  src: '/images/matplotlib/boxplot-structure.svg',
                  alt: 'Box Plot Anatomy: min, Q1, median, Q3, max, whiskers, and IQR',
                },
                {
                  type: 'list',
                  title: 'Structure Elements',
                  items: [
                    '**Middle Line** – Median (Middle Value)',
                    '**Box (Q1–Q3)** – Middle `50%` of the data',
                    '**Whiskers** – Minimum and Maximum values (excluding outliers)',
                    '**Dot(s)** – Outliers (unusual values)',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'boxplot_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
marks = [45, 50, 55, 60, 62, 65, 68, 70, 72,
         75, 78, 80, 82, 85, 90, 95, 150]

# Figure
plt.figure(figsize=(6, 5))

# Box Plot
plt.boxplot(
    marks,
    labels=['Marks'],
    showmeans=True,
    showfliers=True,
    patch_artist=True,
    widths=0.5
)

# Title and Labels
plt.title("Marks Distribution")
plt.xlabel("Students")
plt.ylabel("Marks")

# Grid & Display
plt.grid(True)
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/matplotlib/boxplot-output.svg',
                  alt: 'Matplotlib Box Plot output: Marks Distribution with outlier at 150',
                },
                {
                  type: 'keyTakeaways',
                  title: 'Box Plot Interpretation',
                  points: [
                    '**Median Line**: Shows the middle value.',
                    '**Box**: Represents the middle `50%` of data.',
                    '**Whiskers**: Show data spread.',
                    '**Outliers**: Points outside the whiskers.',
                    '**Larger Box**: Indicates greater data variation.',
                    '**Unequal Whiskers**: May indicate skewness.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'mpl-num-cat',
          title: '4. Numerical & Categorical Visualizations',
          description:
            'Track trends over sequences with Line Plot (plt.plot) and inspect variable relationships with Scatter Plot (plt.scatter).',
          tags: ['Line Plot', 'Scatter Plot', 'Plot Functions'],
          concepts: [
            {
              id: 'mpl-line-plot',
              title: 'A. Line Plot (plt.plot)',
              summary:
                'Connect ordered data points to reveal trends over time, plus key plt.* customization functions.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Line Plot', 'plt.plot', 'Time Series', 'Plot Functions'],
              blocks: [
                {
                  type: 'list',
                  title: 'When to Use a Line Plot',
                  items: [
                    '**Time-Based Changes**: Data changes over days, months, or years.',
                    '**Trend Analysis**: Identify increasing or decreasing trends.',
                    '**Comparison**: Compare two or more trends.',
                    '**Sequential Data**: The order of data points matters.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Parameters of a Line Plot',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'X-axis values', '`[1, 2, 3, 4]`'],
                    ['`y`', 'Y-axis values', '`[10, 20, 30, 40]`'],
                    ['`color (c)`', 'Line color', "`'red'`, `'blue'`, `'green'`"],
                    ['`linewidth (lw)`', 'Line thickness', '`1`, `2`, `3`, `5`'],
                    ['`linestyle (ls)`', 'Line style', "`'-'`, `'--'`, `':'`, `'-.'`"],
                    ['`marker`', 'Marker shape', "`'o'`, `'*'`, `'s'`, `'D'`, `'x'`, `'+'`"],
                    ['`markersize (ms)`', 'Marker size', '`5`, `8`, `10`'],
                    ['`label`', 'Legend label', "`'Sales'`, `'Profit'`"],
                    ['`alpha`', 'Transparency', '`0.0` to `1.0`'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Plot Functions & Important Parameters',
                  headers: ['Function', 'Purpose', 'Important Parameters'],
                  rows: [
                    ['`plt.title()`', 'Add graph title', '`label`, `fontsize`, `color`, `fontweight`'],
                    ['`plt.xlabel()`', 'Add X-axis label', '`xlabel`, `fontsize`, `color`'],
                    ['`plt.ylabel()`', 'Add Y-axis label', '`ylabel`, `fontsize`, `color`'],
                    ['`plt.legend()`', 'Display legend', '`loc`, `fontsize`, `title`'],
                    ['`plt.grid()`', 'Show or hide grid', '`True`, `False`'],
                    ['`plt.figure()`', 'Set figure size', '`figsize=(width, height)`'],
                    ['`plt.show()`', 'Display graph', '—'],
                    ['`plt.savefig()`', 'Save graph', '`"graph.png"`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'line_plot_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
x = [1, 2, 3, 4, 5]
y = [10, 25, 15, 30, 20]

# Figure
plt.figure(figsize=(8, 5))

# Line Plot
plt.plot(
    x, y,
    color='blue',
    linewidth=2,
    linestyle='--',
    marker='o',
    markersize=8,
    label='Sales'
)

# Title and Labels
plt.title("Monthly Sales")
plt.xlabel("Month")
plt.ylabel("Sales")

# Grid, Legend & Display
plt.grid(True)
plt.legend()
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Line Plot Anatomy',
                  src: '/images/matplotlib/lineplot-concept.svg',
                  alt: 'Line Plot anatomy showing Line, Point, Labels, Parameter 1, Parameter 2, and Axis',
                },
                {
                  type: 'keyTakeaways',
                  title: 'Line Plot Interpretation',
                  points: [
                    '**Upward Trend**: Values increase.',
                    '**Downward Trend**: Values decrease.',
                    '**Flat Line**: Values remain constant.',
                    '**Steep Line**: Rapid change in values.',
                    '**Fluctuations**: Values increase and decrease.',
                    '**Multiple Lines**: Compare trends across categories.',
                  ],
                },
              ],
            },
            {
              id: 'mpl-scatter-plot',
              title: 'B. Scatter Plot (plt.scatter)',
              summary:
                'Plot individual data points between two numerical variables to uncover correlation, clusters, and outliers.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Scatter Plot', 'plt.scatter', 'Correlation', 'Outliers'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'A **Scatter Plot** displays individual data points to show the relationship between **two numerical variables**.',
                },
                {
                  type: 'list',
                  title: 'Uses',
                  items: [
                    'Identifying relationships between variables.',
                    'Understanding trends.',
                    'Detecting outliers.',
                    'Visualizing regression data.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Parameters of a Scatter Plot',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`x`', 'X-axis values', '`[1, 2, 3, 4]`'],
                    ['`y`', 'Y-axis values', '`[10, 20, 30, 40]`'],
                    ['`color (c)`', 'Point color', "`'red'`, `'blue'`, `'green'`"],
                    ['`s`', 'Marker size', '`20`, `50`, `100`'],
                    ['`marker`', 'Marker shape', "`'o'`, `'*'`, `'s'`, `'D'`, `'x'`"],
                    ['`label`', 'Legend label', "`'Data'`"],
                    ['`alpha`', 'Transparency', '`0.0` to `1.0`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'scatter_plot_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
study_hours = [1, 2, 3, 4, 5]
marks = [35, 45, 55, 70, 90]

# Figure
plt.figure(figsize=(8, 5))

# Scatter Plot
plt.scatter(
    study_hours,
    marks,
    color='blue',
    s=100,
    marker='o',
    label='Students'
)

# Title and Labels
plt.title("Study Hours vs Marks")
plt.xlabel("Study Hours")
plt.ylabel("Marks")

# Grid, Legend & Display
plt.grid(True)
plt.legend()
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Sample Output',
                  src: '/images/matplotlib/scatterplot-output.svg',
                  alt: 'Matplotlib Scatter Plot output: Study Hours vs Marks',
                },
                {
                  type: 'image',
                  title: 'Graph Interpretation',
                  src: '/images/matplotlib/scatter-interpretations.svg',
                  alt: 'Scatter Plot interpretations: Positive, Negative, No Correlation, and Outliers',
                },
                {
                  type: 'keyTakeaways',
                  title: 'Scatter Plot Interpretation',
                  points: [
                    '**Positive Correlation**: Both variables increase together.',
                    '**Negative Correlation**: One variable increases while the other decreases.',
                    '**No Correlation**: No clear relationship between variables.',
                    '**Strong Correlation**: Points are closely grouped around a pattern.',
                    '**Weak Correlation**: Points are widely scattered.',
                    '**Clusters**: Groups of closely located points.',
                    '**Outliers**: Points far away from the general pattern.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'mpl-subplots',
          title: '5. Multiple Plots (Subplots)',
          description:
            'Display and compare multiple charts side-by-side inside a single figure window using plt.subplot() and plt.tight_layout().',
          tags: ['Subplots', 'plt.subplot', 'tight_layout'],
          concepts: [
            {
              id: 'mpl-subplots-guide',
              title: 'A. Subplots (plt.subplot)',
              summary:
                'Grid layout (rows, columns, index), 2×2 structure diagram, and side-by-side Sales & Profit comparison example.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Subplots', 'Multi-Plot', 'tight_layout'],
              blocks: [
                {
                  type: 'paragraph',
                  text: '**Subplots** allow you to display multiple graphs in a single figure (window) so you can compare them side by side.',
                },
                {
                  type: 'table',
                  title: 'Parameters of Subplot',
                  headers: ['Parameter', 'Purpose', 'Example Values'],
                  rows: [
                    ['`rows`', 'Number of rows', '`1`, `2`, `3`'],
                    ['`columns`', 'Number of columns', '`1`, `2`, `3`'],
                    ['`index`', 'Position of the current plot', '`1`, `2`, `3`, `4`'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Example: plt.subplot(2, 2, 1)',
                  text: 'Meaning: **2** – 2 Rows, **2** – 2 Columns, **1** – 1st Position.',
                },
                {
                  type: 'image',
                  title: '2×2 Subplot Grid Structure',
                  src: '/images/matplotlib/subplot-structure.svg',
                  alt: 'Figure showing 2x2 grid of Subplot 1, Subplot 2, Subplot 3, and Subplot 4',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'subplots_example.py',
                  code: `import matplotlib.pyplot as plt

# Data
months = [1, 2, 3, 4]
sales = [100, 150, 120, 180]
profit = [20, 40, 30, 50]

# Figure
plt.figure(figsize=(10, 4))

# First Graph
plt.subplot(1, 2, 1)
plt.plot(months, sales, marker='o')
plt.title("Sales")

# Second Graph
plt.subplot(1, 2, 2)
plt.bar(months, profit)
plt.title("Profit")

# Adjust spacing
plt.tight_layout()

# Display Graphs
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Sample Output',
                  src: '/images/matplotlib/subplots-output.svg',
                  alt: 'Side-by-side Sales line plot and Profit bar plot using plt.subplot',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'seaborn',
      title: '5. Seaborn',
      description:
        'High-level statistical visualization in Python: themes, distribution plots, categorical plots, relationship plots, and correlation heatmaps.',
      tags: ['Themes', 'Distribution', 'Categorical', 'Relationship', 'Heatmap'],
      concepts: [],
      subTopics: [
        {
          id: 'sb-intro-setup',
          title: '1. Introduction, Setup & Themes',
          description:
            'Why Seaborn, installation & imports, theme customization (sns.set_theme), and the standard workflow for creating graphs.',
          tags: ['Setup', 'sns.set_theme', 'Workflow'],
          concepts: [
            {
              id: 'sb-what-is-and-install',
              title: 'Introduction, Installation & Importing',
              summary:
                'What Seaborn is, why use it over Matplotlib, and how to install, import, and check its version.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Intro', 'Installation', 'Import'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is Seaborn?',
                  text: '**Seaborn** is a high-level Python data visualization library built on Matplotlib, used to create attractive statistical graphs easily.',
                },
                {
                  type: 'list',
                  title: 'Core Highlights',
                  items: [
                    '**High-level**: Simple and easy coding.',
                    '**Data Visualization**: Converts data into graphs.',
                    '**Built on Matplotlib**: Uses Matplotlib internally.',
                    '**Statistical Graphics**: Useful for EDA and ML.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Why Seaborn When Matplotlib Already Exists?',
                  text: 'Seaborn provides **easier coding**, **better-looking graphs**, **built-in statistical plots**, and direct **Pandas integration**.',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'setup_seaborn.py',
                  code: `# Install (CMD / Terminal)
pip install seaborn

# Install (Google Colab)
!pip install seaborn

# Import Seaborn
import seaborn as sns

# Check Version
print(sns.__version__)`,
                },
              ],
            },
            {
              id: 'sb-theme-and-steps',
              title: 'Theme Customization & Steps to Create a Graph',
              summary:
                'Configuring global style, context, and color palette with sns.set_theme(), plus the 9-step plotting workflow.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['sns.set_theme', 'Styling', 'Workflow'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Seaborn Theme Customization',
                },
                {
                  type: 'paragraph',
                  text: 'Sets the overall appearance of Seaborn plots by configuring **style**, **context**, and **color palette**.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.set_theme(
    style="value",
    context="value",
    palette="value"
)`,
                },
                {
                  type: 'table',
                  title: 'Theme Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    [
                      '`style`',
                      'Background style',
                      '`"darkgrid"`, `"whitegrid"`, `"dark"`, `"white"`, `"ticks"`',
                    ],
                    [
                      '`context`',
                      'Text and element size',
                      '`"paper"`, `"notebook"`, `"talk"`, `"poster"`',
                    ],
                    [
                      '`palette`',
                      'Default plot colors',
                      '`"deep"`, `"muted"`, `"bright"`, `"pastel"`, `"dark"`, `"colorblind"`',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Steps to Create a Graph in Seaborn',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Import Libraries**: Import Seaborn (`sns`) and Matplotlib (`plt`).',
                    '**Load Dataset**: Load or create the dataset.',
                    '**Set Theme**: Customize the graph appearance using `sns.set_theme()`.',
                    '**Create Plot**: Choose a suitable Seaborn plotting function.',
                    '**Specify Data**: Select X-axis, Y-axis, and other parameters.',
                    '**Add Title**: Set the graph title using `plt.title()`.',
                    '**Label Axes**: Add X-axis and Y-axis labels.',
                    '**Customize Plot**: Add colors, legends, and other styles.',
                    '**Display Plot**: Display using `plt.show()`.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sb-distribution-plots',
          title: '2. Distribution Plots',
          description:
            'Visualize how numerical data values are spread across ranges using Histplot, KDE Plot, and figure-level Displot.',
          tags: ['histplot', 'kdeplot', 'displot', 'Distribution'],
          concepts: [
            {
              id: 'sb-histplot',
              title: 'A. Histplot (sns.histplot)',
              summary:
                'Visualize numerical data distribution using frequency bars (bins) with an optional KDE density curve.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Distribution', 'histplot', 'Bins', 'KDE'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'What Is Distribution?',
                  text: '**Distribution** describes how data values are spread across different ranges. **Distribution Plots** visualize the spread and frequency of data values.',
                },
                {
                  type: 'list',
                  title: 'Histplot Key Points',
                  items: [
                    'Visualizes the distribution of **numerical data** using bars.',
                    '**X-axis**: Numerical values (bins), **Y-axis**: Frequency (count).',
                    'Groups values into intervals called **bins**.',
                    'Helps identify **concentration, skewness, outliers, and gaps**.',
                    'Supports a smooth density curve using `kde=True` (commonly used in EDA before ML).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Histplot Parameters',
                  headers: ['Parameter', 'Purpose'],
                  rows: [
                    ['`x`', 'Numerical column'],
                    ['`bins`', 'Number of intervals'],
                    ['`kde`', 'Displays density curve'],
                    ['`hue`', 'Groups data by category'],
                    ['`color`', 'Sets bar color'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.histplot(
    data=df,
    x="column",
    bins=20,
    kde=True,
    color="skyblue"
)`,
                  caption: 'Syntax for sns.histplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'histplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Histogram
sns.histplot(
    data=tips,
    x="total_bill",
    bins=20,
    kde=True,
    color="skyblue"
)

# Add Labels
plt.title("Distribution of Total Bill")
plt.xlabel("Total Bill")
plt.ylabel("Frequency")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/histplot.svg',
                  alt: 'Histplot output: Distribution of Total Bill with KDE curve',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Histplot',
                  points: [
                    '**Tall bars**: Higher frequency.',
                    '**Short bars**: Lower frequency.',
                    '**Peak**: Most frequent values.',
                    '**Spread**: Distribution range.',
                    '**Skewness**: Indicates data asymmetry.',
                  ],
                },
              ],
            },
            {
              id: 'sb-kdeplot',
              title: 'B. KDE Plot (sns.kdeplot)',
              summary:
                'Visualize numerical distributions using a smooth probability density curve instead of bars.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Distribution', 'kdeplot', 'Density'],
              blocks: [
                {
                  type: 'list',
                  title: 'KDE Plot Key Points',
                  items: [
                    'Visualizes the distribution of **numerical data** using a **smooth density curve** (no bars).',
                    '**X-axis**: Numerical values, **Y-axis**: **Density** (not frequency).',
                    'Helps identify concentration, peaks, skewness, and distribution shape.',
                    'Commonly used in EDA.',
                  ],
                },
                {
                  type: 'table',
                  title: 'KDE Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Numerical column', '`"age"`, `"sal"`'],
                    ['`fill`', 'Fills area under curve', '`True`, `False`'],
                    ['`color`', 'Sets curve color', '`"blue"`, `"red"`'],
                    ['`hue`', 'Separate curves by category', '`"sex"`, `"day"`'],
                    ['`linewidth`', 'Sets curve thickness', '`1`, `2`, `3`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.kdeplot(
    data=df,
    x="column",
    fill=True,
    color="blue"
)`,
                  caption: 'Syntax for sns.kdeplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'kdeplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create KDE Plot
sns.kdeplot(
    data=tips,
    x="total_bill",
    fill=True,
    color="blue"
)

# Add Labels
plt.title("Distribution of Total Bill")
plt.xlabel("Total Bill")
plt.ylabel("Density")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/kdeplot.svg',
                  alt: 'KDE Plot output: Distribution of Total Bill density curve',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret KDE Plot',
                  points: [
                    '**Higher peak**: Higher data density.',
                    '**Lower peak**: Lower data density.',
                    '**Wider curve**: Greater data spread.',
                    '**Narrower curve**: Less data spread.',
                  ],
                },
              ],
            },
            {
              id: 'sb-displot',
              title: 'C. Displot (sns.displot)',
              summary:
                'Figure-level distribution function supporting Histogram, KDE, ECDF, and multi-panel faceting.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Distribution', 'displot', 'Figure-Level'],
              blocks: [
                {
                  type: 'list',
                  title: 'Displot Key Points',
                  items: [
                    'A **figure-level** Seaborn function (creates its own figure) to visualize numerical data distribution.',
                    'Supports **Histogram**, **KDE**, and **ECDF** plots via `kind`.',
                    'Helps compare distributions across categories using `hue`, `col`, and `row`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Displot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Numerical column', '`"age"`, `"salary"`'],
                    ['`kind`', 'Type of distribution plot', '`"hist"`, `"kde"`, `"ecdf"`'],
                    ['`bins`', 'Number of histogram bins', '`5`, `10`, `20`'],
                    ['`kde`', 'Adds KDE curve to histogram', '`True`, `False`'],
                    ['`hue`', 'Separates data by category', '`"sex"`, `"day"`'],
                    ['`color`', 'Sets plot color', '`"blue"`, `"red"`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.displot(
    data=df,
    x="column",
    kind="hist",
    bins=20,
    kde=True
)`,
                  caption: 'Syntax for sns.displot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'displot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Distribution Plot
sns.displot(
    data=tips,
    x="total_bill",
    kind="hist",
    bins=20,
    kde=True
)

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/displot.svg',
                  alt: 'Displot output: total_bill histogram with KDE curve',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Displot',
                  points: [
                    '**Tall bars**: Higher frequency.',
                    '**Peaks**: Concentration of values.',
                    '**Wider spread**: Greater data variation.',
                    '**Skewness**: Indicates data asymmetry.',
                    '**KDE curve**: Shows data density.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sb-categorical-plots',
          title: '3. Categorical Plots',
          description:
            'Compare counts, summary statistics, quartiles, outliers, and densities across categories with Count, Bar, Box, and Violin plots.',
          tags: ['countplot', 'barplot', 'boxplot', 'violinplot'],
          concepts: [
            {
              id: 'sb-countplot',
              title: 'A. Count Plot (sns.countplot)',
              summary:
                'Display the frequency (count) of each category using bars.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Categorical', 'countplot', 'Frequency'],
              blocks: [
                {
                  type: 'list',
                  title: 'Count Plot Key Points',
                  items: [
                    'Used for **categorical data** to display the count (frequency) of each category using bars.',
                    '**X-axis**: Categories, **Y-axis**: Count (frequency).',
                    'Helps identify the most and least frequent categories.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Count Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Categorical column', '`"sex"`, `"day"`'],
                    ['`hue`', 'Separates bars by category', '`"sex"`, `"time"`'],
                    ['`palette`', 'Sets bar color palette', '`"deep"`, `"Set1"`, `"pastel"`'],
                    ['`order`', 'Specifies category order', '`["Sun", "Sat", "Fri"]`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.countplot(
    data=df,
    x="column",
    hue="category",
    palette="Set2"
)`,
                  caption: 'Syntax for sns.countplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'countplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Count Plot
sns.countplot(
    data=tips,
    x="day",
    hue="sex",
    palette="Set2"
)

# Add Labels
plt.title("Count of Customers by Day")
plt.xlabel("Day")
plt.ylabel("Count")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/countplot.svg',
                  alt: 'Count Plot output: Count of Customers by Day grouped by sex',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Count Plot',
                  points: [
                    '**Taller bars**: Higher category frequency.',
                    '**Shorter bars**: Lower category frequency.',
                    '**Highest bar**: Most frequent category.',
                    '**Lowest bar**: Least frequent category.',
                  ],
                },
              ],
            },
            {
              id: 'sb-barplot',
              title: 'B. Bar Plot (sns.barplot)',
              summary:
                'Compare the mean (or custom estimator) of a numerical variable across different categories with error bars.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Categorical', 'barplot', 'Estimator'],
              blocks: [
                {
                  type: 'list',
                  title: 'Bar Plot Key Points',
                  items: [
                    'Used for **categorical and numerical data** to compare an aggregate statistic across categories.',
                    'Displays the **mean** by default (customizable via `estimator`).',
                    '**X-axis**: Categories, **Y-axis**: Numerical values.',
                    'Includes **error bars** showing uncertainty or variation.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Bar Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Categorical column', '`"day"`, `"sex"`'],
                    ['`y`', 'Numerical column', '`"total_bill"`, `"tip"`'],
                    ['`hue`', 'Compares another category', '`"sex"`, `"smoker"`'],
                    ['`palette`', 'Sets bar colors', '`"deep"`, `"Set1"`, `"pastel"`'],
                    ['`estimator`', 'Statistical function', '`mean`, `median`, `sum`, `max`, `min`'],
                    ['`color`', 'Sets a single bar color', '`"blue"`, `"red"`, `"green"`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.barplot(
    data=df,
    x="category",
    y="value",
    hue="group",
    palette="Set2"
)`,
                  caption: 'Syntax for sns.barplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'barplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Bar Plot
sns.barplot(
    data=tips,
    x="day",
    y="total_bill",
    hue="sex",
    palette="Set2"
)

# Add Labels
plt.title("Average Total Bill by Day")
plt.xlabel("Day")
plt.ylabel("Average Total Bill")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/barplot.svg',
                  alt: 'Bar Plot output: Average Total Bill by Day grouped by sex',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Bar Plot',
                  points: [
                    '**Taller bars**: Higher average values.',
                    '**Shorter bars**: Lower average values.',
                    '**Compare bars**: Identify differences between categories.',
                    '**Error bars**: Show uncertainty or variation.',
                  ],
                },
              ],
            },
            {
              id: 'sb-boxplot',
              title: 'C. Box Plot (sns.boxplot)',
              summary:
                'Visualize five-number summary (min, Q1, median, Q3, max), spread, and outliers across categories.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Categorical', 'boxplot', 'Outliers', 'Quartiles'],
              blocks: [
                {
                  type: 'list',
                  title: 'Box Plot Key Points',
                  items: [
                    'Visualizes **numerical data distribution across categories** and identifies **outliers**.',
                    'Displays **minimum, Q1, median, Q3, and maximum**.',
                    'Helps compare data spread and detect outliers quickly.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Box Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Categorical column', '`"day"`, `"sex"`, `"smoker"`'],
                    ['`y`', 'Numerical column', '`"total_bill"`, `"tip"`, `"salary"`'],
                    ['`hue`', 'Compares another category', '`"sex"`, `"smoker"`'],
                    ['`palette`', 'Sets box colors', '`"Set2"`, `"deep"`, `"pastel"`'],
                    ['`orient`', 'Sets box orientation', '`"v"`, `"h"`'],
                    ['`showfliers`', 'Shows or hides outliers', '`True`, `False`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.boxplot(
    data=df,
    x="categorical_column",
    y="numerical_column"
)`,
                  caption: 'Syntax for sns.boxplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'boxplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Box Plot
sns.boxplot(
    data=tips,
    x="day",
    y="total_bill",
    hue="sex",
    palette="Set2"
)

# Add Labels
plt.title("Total Bill by Day")
plt.xlabel("Day")
plt.ylabel("Total Bill")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/boxplot.svg',
                  alt: 'Box Plot output: Total Bill by Day grouped by sex with outliers',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Box Plot',
                  points: [
                    '**Median line**: Middle value.',
                    '**Box**: Middle 50% of data (IQR: Q1 to Q3).',
                    '**Whiskers**: Data spread.',
                    '**Points outside whiskers**: Outliers.',
                    '**Larger box**: Greater data variation.',
                  ],
                },
              ],
            },
            {
              id: 'sb-violinplot',
              title: 'D. Violin Plot (sns.violinplot)',
              summary:
                'Combine Box Plot and KDE density curves to visualize distribution shape, spread, and median across categories.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Categorical', 'violinplot', 'Density + Boxplot'],
              blocks: [
                {
                  type: 'list',
                  title: 'Violin Plot Key Points',
                  items: [
                    'Visualizes the distribution of **numerical data across categories** using **density shapes**.',
                    'Combines **Boxplot + KDE (Density Plot)**.',
                    'Shows distribution, density, median, and spread.',
                    '**Wider parts** indicate more data points; **narrower parts** indicate fewer data points.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Violin Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies DataFrame', '`tips`, `df`'],
                    ['`x`', 'Categorical column', '`"day"`, `"sex"`'],
                    ['`y`', 'Numerical column', '`"total_bill"`, `"sal"`'],
                    ['`hue`', 'Compares another category', '`"sex"`, `"smoker"`'],
                    ['`palette`', 'Sets color palette', '`"Set2"`, `"deep"`'],
                    ['`split`', 'Splits violin by hue', '`True`, `False`'],
                    [
                      '`inner`',
                      'Controls inside display',
                      '`"box"`, `"quartile"`, `"point"`, `"stick"`, `None`',
                    ],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.violinplot(
    data=df,
    x="categorical_column",
    y="numerical_column"
)`,
                  caption: 'Syntax for sns.violinplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'violinplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Create Violin Plot
sns.violinplot(
    data=tips,
    x="day",
    y="total_bill",
    hue="sex",
    split=True,
    palette="Set2"
)

# Add Labels
plt.title("Distribution of Total Bill by Day")
plt.xlabel("Day")
plt.ylabel("Total Bill")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/violinplot.svg',
                  alt: 'Violin Plot output: Distribution of Total Bill by Day split by sex',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Violin Plot',
                  points: [
                    '**Wider section**: More observations (higher density).',
                    '**Narrow section**: Fewer observations (lower density).',
                    '**Long violin**: Greater data spread.',
                    '**Short violin**: Less data spread.',
                    '**Median line**: Middle value of the data.',
                    '**Compare violins**: Identify differences in density, spread, and median across categories.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sb-relationship-plots',
          title: '4. Relationship Plots',
          description:
            'Explore relationships, trends, clusters, and patterns between two or more variables using Scatter Plot and Line Plot.',
          tags: ['scatterplot', 'lineplot', 'Trends', 'Correlations'],
          concepts: [
            {
              id: 'sb-scatterplot',
              title: 'A. Scatter Plot (sns.scatterplot)',
              summary:
                'Plot individual observations between two numerical variables, encoding extra dimensions via hue, style, and size.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Relationship', 'scatterplot', 'Clusters', 'Outliers'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Relationship Plots',
                  text: '**Relationship Plots** visualize how one variable changes with another — identifying **positive, negative, or no relationship**, **patterns, clusters, and outliers** (mostly with numerical data).',
                },
                {
                  type: 'list',
                  title: 'Scatter Plot Key Points',
                  items: [
                    '`scatterplot()` visualizes the relationship between **two numerical variables** using individual data points (each dot = one row).',
                    'Helps identify **Positive relationship, Negative relationship, No relationship, Clusters, and Outliers**.',
                    'One of the most commonly used plots in EDA.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Scatter Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies dataset', '`tips`, `iris`, `df`'],
                    ['`x`', 'X-axis numerical column', '`"total_bill"`, `"age"`'],
                    ['`y`', 'Y-axis numerical column', '`"tip"`, `"sal"`'],
                    ['`hue`', 'Different colors for categories', '`"sex"`, `"smoker"`, `"species"`'],
                    ['`style`', 'Different marker shapes', '`"sex"`, `"day"`'],
                    ['`size`', 'Different point sizes', '`"size"`'],
                    ['`color`', 'Single color for all points', '`"blue"`, `"red"`'],
                    ['`marker`', 'Sets point shape', '`"o"`, `"s"`, `"^"`, `"x"`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.scatterplot(
    data=<DataFrame>,
    x="<Numerical Column>",
    y="<Numerical Column>",
    hue=None,
    style=None,
    size=None,
    color=None
)`,
                  caption: 'Syntax for sns.scatterplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'scatterplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load dataset
tips = sns.load_dataset("tips")

# Scatter Plot
sns.scatterplot(
    data=tips,
    x="total_bill",
    y="tip",
    hue="sex",
    style="smoker",
    size="size",
    alpha=0.8,
    marker="o"
)

plt.title("Relationship Between Total Bill and Tip")
plt.xlabel("Total Bill")
plt.ylabel("Tip")
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/scatterplot.svg',
                  alt: 'Scatter Plot output: Relationship Between Total Bill and Tip',
                },
                {
                  type: 'image',
                  title: 'Interpretations of Scatter Plot',
                  src: '/images/seaborn/scatter-interpretations.svg',
                  alt: '6-panel guide: Positive, Negative, No, Strong, Weak relationships, and Outliers & Clusters',
                },
                {
                  type: 'table',
                  title: '6 Interpretations of Scatter Plot',
                  headers: ['Pattern', 'What It Shows'],
                  rows: [
                    ['1. Positive Relationship', 'As X increases, Y increases (upward slope).'],
                    ['2. Negative Relationship', 'As X increases, Y decreases (downward slope).'],
                    ['3. No Relationship', 'Points scattered randomly with no clear slope.'],
                    ['4. Strong Relationship', 'Points tightly packed along a clear line/curve.'],
                    ['5. Weak Relationship', 'Loose general trend with wide spread.'],
                    ['6. Outliers & Clusters', 'Isolated points far from the main group (outliers) or distinct grouped clouds (clusters).'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Key Takeaway',
                  text: 'Look at the **direction**, **strength**, **outliers**, **clusters**, and **overall pattern** to understand the relationship between variables.',
                },
              ],
            },
            {
              id: 'sb-lineplot',
              title: 'B. Line Plot (sns.lineplot)',
              summary:
                'Connect ordered or time-series data points to visualize trends, rates of change, and group comparisons.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Relationship', 'lineplot', 'Time Series', 'Trends'],
              blocks: [
                {
                  type: 'list',
                  title: 'Line Plot Key Points',
                  items: [
                    'Visualizes **trends or relationships** by connecting data points with lines.',
                    'Shows **trends over time** or ordered data (useful for time-series).',
                    'Identifies patterns and direction of change; compares multiple categories using `hue`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Line Plot Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Specifies dataset', '`fmri`, `tips`, `df`'],
                    ['`x`', 'X-axis column', '`"timepoint"`, `"day"`'],
                    ['`y`', 'Y-axis column', '`"signal"`, `"sales"`'],
                    ['`hue`', 'Different colored lines', '`"event"`, `"sex"`'],
                    ['`style`', 'Different line styles', '`"event"`, `"type"`'],
                    ['`markers`', 'Displays markers on points', '`True`, `False`'],
                    ['`dashes`', 'Displays dashed lines', '`True`, `False`'],
                    ['`color`', 'Sets a single line color', '`"blue"`, `"red"`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.lineplot(
    data=df,
    x="column",
    y="column",
    hue="category",
    style="category",
    markers=True,
    dashes=True,
    color="blue"
)`,
                  caption: 'Syntax for sns.lineplot()',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'lineplot_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
fmri = sns.load_dataset("fmri")

# Create Line Plot
sns.lineplot(
    data=fmri,
    x="timepoint",
    y="signal",
    hue="event",
    markers=True
)

# Add Labels
plt.title("Signal Over Time")
plt.xlabel("Time Point")
plt.ylabel("Signal")
plt.legend(title="Event")

# Display Plot
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/lineplot.svg',
                  alt: 'Line Plot output: Signal Over Time across events',
                },
                {
                  type: 'table',
                  title: 'Line Plot Interpretation',
                  headers: ['Pattern', 'Interpretation'],
                  rows: [
                    ['Upward Trend', 'Values increase over time.'],
                    ['Downward Trend', 'Values decrease over time.'],
                    ['Flat Trend', 'No significant change in values.'],
                    ['Steep Line', 'Rapid change in values.'],
                    ['Multiple Lines', 'Compares different categories or groups.'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sb-correlation-plots',
          title: '5. Correlation Plots & Heatmaps',
          description:
            'Measure numerical correlation strength (-1 to +1), build correlation matrices, and visualize them with sns.heatmap().',
          tags: ['Correlation', 'Correlation Matrix', 'heatmap'],
          concepts: [
            {
              id: 'sb-correlation-matrix',
              title: 'Correlation Values & Correlation Matrix',
              summary:
                'Understanding correlation strength from -1 to +1 and how correlation matrices summarize pairwise numerical relationships.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Correlation', 'Matrix', 'EDA'],
              blocks: [
                {
                  type: 'list',
                  title: 'Correlation Plots Overview',
                  items: [
                    'Visualizes the **strength and direction** of relationships between **numerical variables**.',
                    'Correlation values range from **-1 to +1**.',
                    'Identifies strong, weak, positive, and negative relationships before ML model building.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Correlation Value Scale',
                  headers: ['Correlation', 'Meaning'],
                  rows: [
                    ['`+1`', 'Perfect Positive Correlation'],
                    ['`+0.7 to +0.99`', 'Strong Positive'],
                    ['`+0.3 to +0.69`', 'Moderate Positive'],
                    ['`0 to +0.29`', 'Weak Positive'],
                    ['`0`', 'No Correlation'],
                    ['`-0.29 to 0`', 'Weak Negative'],
                    ['`-0.69 to -0.3`', 'Moderate Negative'],
                    ['`-0.99 to -0.7`', 'Strong Negative'],
                    ['`-1`', 'Perfect Negative'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Correlation Matrix',
                  text: 'A **Correlation Matrix** is a table showing pairwise correlations between multiple numerical variables (`-1` to `+1`), commonly visualized using a **Heatmap**.',
                },
              ],
            },
            {
              id: 'sb-heatmap',
              title: 'A. Heatmap (sns.heatmap)',
              summary:
                'Represent numerical matrices and correlation tables using color gradients, annotations, and colorbars.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['heatmap', 'Correlation Matrix', 'annot', 'cmap'],
              blocks: [
                {
                  type: 'list',
                  title: 'Heatmap Key Points',
                  items: [
                    'Represents **numerical data using colors**.',
                    'Commonly used to visualize **correlation matrices**.',
                    'Shows positive and negative correlations and helps identify strong vs weak relationships before ML model building.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `sns.heatmap(
    data,
    annot=True,
    cmap="coolwarm",
    linewidths=0.5
)`,
                  caption: 'Syntax for sns.heatmap()',
                },
                {
                  type: 'table',
                  title: 'Heatmap Parameters',
                  headers: ['Parameter', 'Purpose', 'Common Values'],
                  rows: [
                    ['`data`', 'Numerical data or correlation matrix', '`df`, `corr`'],
                    ['`annot`', 'Displays values inside cells', '`True`, `False`'],
                    ['`cmap`', 'Sets color palette', '`"coolwarm"`, `"viridis"`, `"Blues"`'],
                    ['`linewidths`', 'Space between cells', '`0.5`, `1`'],
                    ['`fmt`', 'Formats displayed values', '`".2f"`, `"d"`'],
                    ['`cbar`', 'Shows or hides color bar', '`True`, `False`'],
                    ['`vmin`', 'Sets minimum color value', '`-1`, `0`'],
                    ['`vmax`', 'Sets maximum color value', '`1`, `100`'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'heatmap_example.py',
                  code: `import seaborn as sns
import matplotlib.pyplot as plt

# Load Dataset
tips = sns.load_dataset("tips")

# Calculate Correlation
corr = tips[["total_bill", "tip", "size"]].corr()

# Create Heatmap
sns.heatmap(
    corr,
    annot=True,
    cmap="coolwarm",
    linewidths=0.5,
    fmt=".2f"
)

# Add Title
plt.title("Correlation Heatmap")
plt.show()`,
                },
                {
                  type: 'image',
                  title: 'Output',
                  src: '/images/seaborn/heatmap.svg',
                  alt: 'Correlation Heatmap - Tips Dataset showing correlations for total_bill, tip, and size',
                },
                {
                  type: 'keyTakeaways',
                  title: 'How to Interpret Heatmap',
                  points: [
                    '**Dark shades**: Stronger values.',
                    '**Light shades**: Weaker values.',
                    '**Positive values**: Positive relationship.',
                    '**Negative values**: Negative relationship.',
                    '**Values near 0**: Weak or no correlation.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'eda',
      title: '6. EDA',
      description:
        'Exploratory Data Analysis workflows: univariate, bivariate, multivariate analysis, outliers, and data profiling.',
      tags: ['Univariate', 'Bivariate', 'Outliers'],
      concepts: [],
    },
    {
      id: 'feature-engineering',
      title: '7. Feature Engineering',
      description:
        'Imputation, encoding categorical features, scaling, transformations, feature creation, and selection.',
      tags: ['Encoding', 'Scaling', 'Imputation', 'Selection'],
      concepts: [],
    },
    {
      id: 'machine-learning',
      title: '8. Machine Learning',
      description:
        'ML components & workflow, Supervised/Unsupervised/Reinforcement Learning, Linear Regression (Gradient Descent & Normal Equation), and Multiple Linear Regression.',
      tags: ['ML Workflow', 'Supervised/Unsupervised/RL', 'Linear Regression', 'MLR'],
      concepts: [],
      subTopics: [
        {
          id: 'ml-intro-workflow',
          title: '1. Introduction & ML Workflow',
          description:
            'What Machine Learning is, why ML is needed, core ML components, and the 6-step end-to-end Machine Learning workflow.',
          tags: ['Intro', 'Components', 'Workflow'],
          concepts: [
            {
              id: 'ml-what-is-and-components',
              title: 'What Is Machine Learning, Why ML & Components',
              summary:
                'Core ML definition, why hand-written rules fail on complex tasks, and the 7 building blocks (Data, X, Y, Algorithm, Training, Model, Prediction).',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['ML Basics', 'Features', 'Target', 'Model'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Machine Learning',
                  text: '**Machine Learning** is a branch of AI that enables computers to learn from data and make predictions **without explicit programming**.',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Why ML?',
                  text: 'Some problems are too complex to solve with hand-written rules. **Examples:** Spam detection, face recognition, speech recognition.',
                },
                {
                  type: 'table',
                  title: 'Components of Machine Learning',
                  headers: ['Component', 'Meaning'],
                  rows: [
                    ['**Data**', 'Information used for learning'],
                    ['**Features (X)**', 'Input variables'],
                    ['**Target / Label (Y)**', 'Output to be predicted'],
                    ['**Algorithm**', 'Learning method'],
                    ['**Training**', 'Learning from data'],
                    ['**Model**', 'Result obtained after training'],
                    ['**Prediction**', 'Output for new data'],
                  ],
                },
                {
                  type: 'image',
                  title: 'Machine Learning Workflow',
                  src: '/images/ml/ml-workflow.svg',
                  alt: '6-step Machine Learning Workflow: Collect Data, Preprocess Data, Select Model, Train Model, Evaluate Model, Deploy & Predict',
                },
              ],
            },
          ],
        },
        {
          id: 'ml-types',
          title: '2. Types of Machine Learning',
          description:
            'Supervised Learning (Classification & Regression), Unsupervised Learning (Clustering, Dimensionality Reduction, Association), and Reinforcement Learning.',
          tags: ['Supervised', 'Unsupervised', 'Reinforcement Learning'],
          concepts: [
            {
              id: 'ml-supervised',
              title: 'A. Supervised Machine Learning',
              summary:
                'Train on labeled data (X, Y) to learn input–output mappings for Classification and Regression tasks.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Supervised', 'Classification', 'Regression'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Definition',
                  text: '**Supervised Learning** trains a model using **labeled data** (input + correct output) to learn input–output mappings and make predictions on unseen data.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'How It Works',
                  items: [
                    '**Training Data**: Input + Correct Output.',
                    '**Algorithm**: Learns from the data.',
                    '**Model**: Learns mapping (`input → output`).',
                    '**Prediction**: Predicts output for new data.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Supervised Learning Examples',
                  headers: ['Use Case', 'Input → Output'],
                  rows: [
                    ['Email Spam Detection', 'Email Text → Spam / Not Spam'],
                    ['House Price Prediction', 'House Details → Price'],
                    ['Disease Prediction', 'Symptoms → Disease / No Disease'],
                    ['Credit Score Prediction', 'Financial Details → Credit Score'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    '**Labeled Data**: Trained using input data with correct outputs.',
                    '**Learning**: Learns the relationship between inputs and outputs.',
                    '**Prediction**: Predicts outputs for new, unseen data.',
                    '**Evaluation**: Uses metrics like Accuracy, Precision, Recall, F1-score, RMSE.',
                    '**Goal**: Minimize errors and improve generalization.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Types of Supervised Learning',
                  headers: ['Type', 'What It Predicts', 'Examples'],
                  rows: [
                    [
                      '**1. Classification**',
                      'Discrete (categorical) outputs',
                      'Spam / Not Spam, Disease / No Disease, Cat / Dog, Yes / No',
                    ],
                    [
                      '**2. Regression**',
                      'Continuous (numerical) outputs',
                      'House Price, Stock Price, Temperature, Sales',
                    ],
                  ],
                },
                {
                  type: 'list',
                  title: 'Applications of Supervised Learning',
                  items: [
                    '**Spam Detection**: Classifies emails as spam or not spam.',
                    '**Recommendation Systems**: Predicts user preferences and suggests items.',
                    '**Finance**: Credit scoring, loan approval, fraud detection.',
                    '**Healthcare**: Disease prediction and patient risk assessment.',
                    '**Sales & Marketing**: Sales forecasting and customer churn prediction.',
                  ],
                },
              ],
            },
            {
              id: 'ml-unsupervised',
              title: 'B. Unsupervised Machine Learning',
              summary:
                'Discover hidden patterns and structure from unlabeled data through Clustering, Dimensionality Reduction, and Association Rules.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Unsupervised', 'Clustering', 'PCA', 'Association'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Definition',
                  text: '**Unsupervised Learning** learns from **unlabeled data** — no target labels or correct answers are provided. The algorithm automatically discovers patterns and groups similar data.',
                },
                {
                  type: 'table',
                  title: 'Example Training Data (Unlabeled — No Target Column)',
                  headers: ['Age', 'Salary (₹)'],
                  rows: [
                    ['23', '80,000'],
                    ['25', '85,000'],
                    ['55', '90,000'],
                    ['60', '95,000'],
                  ],
                },
                {
                  type: 'image',
                  title: 'Working of Unsupervised Machine Learning',
                  src: '/images/ml/unsupervised-workflow.svg',
                  alt: 'Unlabeled Data -> Algorithm finds patterns -> Groups/Structures -> Useful Insights',
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    '**Uses Unlabeled Data**: No target or output labels are provided.',
                    '**Finds Patterns Automatically**: Discovers hidden structure or patterns.',
                    '**Outputs Groups or Relationships**: Provides insights instead of predictions.',
                    '**Exploratory in Nature**: Useful for understanding data better.',
                    '**Common Techniques**: Clustering, Dimensionality Reduction, Association Rule Learning.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Main Tasks of Unsupervised Learning',
                  headers: ['Task', 'Description', 'Example'],
                  rows: [
                    ['**1. Clustering**', 'Groups similar data points', 'Customer Segmentation'],
                    ['**2. Dimensionality Reduction**', 'Reduces features while preserving important info', 'PCA, t-SNE'],
                    ['**3. Association Rule Learning**', 'Finds relationships between variables', 'Market Basket Analysis'],
                  ],
                },
              ],
            },
            {
              id: 'ml-reinforcement-learning',
              title: 'C. Reinforcement Learning (RL)',
              summary:
                'Agent–Environment trial-and-error learning using rewards and penalties, plus Model-Free vs Model-Based RL.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['RL', 'Agent', 'Reward', 'Q-Learning'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Definition',
                  text: '**Reinforcement Learning** is a type of ML where an **agent** learns by interacting with an **environment** and receiving **rewards or penalties** for its actions.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'How It Works',
                  items: [
                    '**Agent**: Learner or decision maker.',
                    '**Action**: Agent chooses an action.',
                    '**Environment**: Responds to the action.',
                    '**Reward / Penalty**: Receives positive (`+`) or negative (`−`) feedback.',
                    '**Learn**: Improves actions to maximize total reward.',
                  ],
                },
                {
                  type: 'image',
                  title: 'Reinforcement Learning Feedback Loop',
                  src: '/images/ml/rl-loop.svg',
                  alt: 'RL feedback loop: Agent -> Choose Action -> Environment -> Reward/Penalty -> Learn -> Agent',
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    '**Learns by Trial and Error**: Tries actions and learns from results.',
                    '**Reward Signal**: Positive reward for good actions, penalty for bad actions.',
                    '**Sequential Decision Making**: Current action affects future rewards.',
                    '**Exploration vs Exploitation**: Balance trying new actions (explore) vs using known good actions (exploit).',
                    '**Goal**: Maximize cumulative (total) reward over time.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Types of Reinforcement Learning',
                  headers: ['Type', 'How It Learns', 'Examples'],
                  rows: [
                    [
                      '**1. Model-Free RL**',
                      'Learns directly from experience without an environment model',
                      'Q-Learning, SARSA, DQN, Policy Gradient',
                    ],
                    [
                      '**2. Model-Based RL**',
                      'Uses an environment model to predict outcomes and plan actions',
                      'Dyna-Q, Model Predictive Control (MPC)',
                    ],
                  ],
                },
                {
                  type: 'list',
                  title: 'Applications & Examples',
                  items: [
                    '**Robotics**: Learning to move objects.',
                    '**Gaming**: Learning winning strategies.',
                    '**Self-Driving Cars**: Learning safe driving.',
                    '**Trading**: Bots learn trading strategies to maximize profits.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ml-linear-regression',
          title: '3. Simple Linear Regression',
          description:
            'Supervised algorithm for continuous targets: y = mx + c intuition, MSE cost & Gradient Descent derivation, Normal Equation, and scikit-learn code.',
          tags: ['Linear Regression', 'Gradient Descent', 'Normal Equation', 'sklearn'],
          concepts: [
            {
              id: 'ml-lr-intuition-assumptions',
              title: 'Intuition, Flow, Applications & Assumptions',
              summary:
                'Best-fit line y = mx + c, training process, house price prediction example, applications, and the 5 assumptions of Linear Regression.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['y = mx + c', 'Residuals', 'Assumptions'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is Linear Regression?',
                  text: '**Linear Regression** is a supervised learning algorithm used to predict a **continuous numerical output** by finding the **best-fit straight line** describing the relationship between input (independent) and output (dependent) variables.',
                },
                {
                  type: 'formula',
                  label: 'Linear Regression Equation',
                  expression: 'y = mx + c',
                  explanation:
                    'Where **y** = Predicted output (Dependent), **x** = Input feature (Independent), **m** = Slope (Weight), and **c** = Intercept (Bias).',
                },
                {
                  type: 'image',
                  title: 'How Linear Regression Works',
                  src: '/images/ml/linear-regression-flow.svg',
                  alt: 'Training Data -> Best-Fit Line -> Trained Model y = mx + c -> Prediction y_new',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Training Process',
                  items: [
                    '**Collect Data**: Gather training data `(X, Y)`.',
                    '**Choose Model**: Use a linear equation.',
                    '**Train Model**: Find best slope & intercept by minimizing error (**Residual** = difference between actual and predicted values).',
                    '**Prediction**: Predict values for new inputs.',
                    '**Evaluation**: Measure performance using `MSE`, `MAE`, `R²`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example: House Price Prediction (Learned Model: y = 0.05x + 0)',
                  headers: ['Size (X) sq.ft', 'Price (Y) ₹ Lakhs'],
                  rows: [
                    ['1000', '50'],
                    ['1500', '75'],
                    ['2000', '100'],
                    ['2500', '125'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Prediction Ex',
                  question:
                    'Using the learned model y = 0.05x + 0, predict the price for a new house of size 1800 sq.ft.',
                  steps: ['y = 0.05(1800) + 0 = 90'],
                  answer: '90 (₹ Lakhs)',
                },
                {
                  type: 'list',
                  title: 'Applications',
                  items: [
                    '**House Price Prediction**: Predicts prices using house features.',
                    '**Salary Prediction**: Estimates salary based on experience and skills.',
                    '**Demand Forecasting**: Predicts future product demand.',
                    '**Sales Forecasting**: Estimates future sales.',
                  ],
                },
                {
                  type: 'list',
                  ordered: true,
                  title: '5 Assumptions of Linear Regression',
                  items: [
                    '**Linearity**: Relationship between `X` and `Y` is linear.',
                    '**Independence**: Observations are independent of each other.',
                    '**Homoscedasticity**: Constant variance of errors (residuals).',
                    '**No Multicollinearity**: Independent variables are not highly correlated.',
                    '**Normality**: Residuals (errors) are normally distributed.',
                  ],
                },
              ],
            },
            {
              id: 'ml-lr-math-gradient-descent',
              title: 'Mathematical Working (MSE Cost & Gradient Descent)',
              summary:
                'Hypothesis ŷ = θ₀ + θ₁x, MSE cost function J(θ₀, θ₁), partial derivatives, and a complete worked Gradient Descent update.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Cost Function', 'MSE', 'Gradient Descent'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Hypothesis (Prediction Equation)',
                  expression: 'ŷ = θ_{0} + θ_{1}x',
                  explanation:
                    'Where **θ₀** = Intercept (Bias) and **θ₁** = Slope (Weight). Residual error: $e_{i} = y_{i} − ŷ_{i}$.',
                },
                {
                  type: 'formula',
                  label: 'Cost Function (MSE)',
                  expression: 'J(θ_{0}, θ_{1}) = \\frac{1}{2m} ∑(y_{i} − ŷ_{i})^2',
                  explanation:
                    'Measures average squared prediction error over `m` examples. **Objective:** Find $\\theta_{0}, \\theta_{1}$ that minimize $J$.',
                },
                {
                  type: 'table',
                  title: 'Notations Used',
                  headers: ['Symbol', 'Meaning'],
                  rows: [
                    ['$m$', 'Number of training examples'],
                    ['$x_{i}$', 'Input value of the $i$-th example'],
                    ['$y_{i}$', 'Actual output value of the $i$-th example'],
                    ['$ŷ_{i}$', 'Predicted output value of the $i$-th example'],
                    ['$e_{i}$', 'Error of the $i$-th example'],
                    ['$J(θ_{0}, θ_{1})$', 'Cost function'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Worked GD',
                  question:
                    'Given data (1, 3) and (2, 5) with m = 2, θ₀ = 0, θ₁ = 1, and learning rate α = 0.01, perform one Gradient Descent step.',
                  steps: [
                    'Step 1 (Init): θ_{0} = 0, θ_{1} = 1',
                    'Step 2 (Predict): For x = 1: ŷ = 0 + 1(1) = 1  |  For x = 2: ŷ = 0 + 1(2) = 2',
                    'Step 3 (Errors): e_{1} = 3 − 1 = 2  |  e_{2} = 5 − 2 = 3',
                    'Step 4 (Cost): J = \\frac{1}{2(2)}((3 − 1)^2 + (5 − 2)^2) = \\frac{4 + 9}{4} = 3.25',
                    'Step 5 (Gradients): \\frac{∂J}{∂θ_{0}} = \\frac{1}{m}∑(ŷ_{i} − y_{i}) = \\frac{−2 + (−3)}{2} = −2.5  |  \\frac{∂J}{∂θ_{1}} = \\frac{1}{m}∑(ŷ_{i} − y_{i})x_{i} = \\frac{−2(1) + (−3)(2)}{2} = −4',
                    'Step 6 (Update, α = 0.01): θ_{0}^{new} = 0 − 0.01(−2.5) = 0.025  |  θ_{1}^{new} = 1 − 0.01(−4) = 1.04',
                    'Step 7 (Updated Equation): ŷ = 0.025 + 1.04x (repeat until convergence)',
                  ],
                  answer: 'ŷ = 0.025 + 1.04x',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Note on Step 7 Fix',
                  text: 'Corrected the updated equation from `0.25 + 1.4x` in the raw sheet to `0.025 + 1.04x` to match the exact Step 6 updates (`θ₀ = 0.025`, `θ₁ = 1.04`).',
                },
              ],
            },
            {
              id: 'ml-lr-normal-equation-and-code',
              title: 'Normal Equation & Scikit-Learn Code',
              summary:
                'Closed-form Normal Equation θ = (XᵀX)⁻¹Xᵀy with step-by-step matrix solution and LinearRegression Python code.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Normal Equation', 'Matrices', 'scikit-learn'],
              blocks: [
                {
                  type: 'formula',
                  label: 'Normal Equation (Closed-Form Solution)',
                  expression: 'θ = (X^{T}X)^{−1}X^{T}y',
                  explanation:
                    'Calculates optimal parameters directly in one step without Gradient Descent iterations.',
                },
                {
                  type: 'table',
                  title: 'Matrix Notations',
                  headers: ['Symbol', 'Meaning'],
                  rows: [
                    ['$X$', 'Feature matrix ($m × n$), with bias column of 1s'],
                    ['$y$', 'Target value vector ($m × 1$)'],
                    ['$θ$', 'Parameter vector ($n × 1$)'],
                    ['$m$', 'Number of training examples'],
                    ['$n$', 'Number of features (including bias)'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Given Data (Normal Equation Example)',
                  headers: ['Size (x₁)', 'Bedrooms (x₂)', 'Price (y)'],
                  rows: [
                    ['1000', '2', '50'],
                    ['1200', '3', '60'],
                    ['1500', '3', '75'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  filename: 'normal_equation_matrices.txt',
                  code: `1. Create X (with bias column of 1s) and y:
   X = [[1, 1000, 2],       y = [[50],
        [1, 1200, 3],            [60],
        [1, 1500, 3]]            [75]]

2. Compute X^T:
   X^T = [[   1,    1,    1],
          [1000, 1200, 1500],
          [   2,    3,    3]]

3. Compute X^T X and X^T y:
   X^T X = [[   3,    3700,     8],      X^T y = [[   185],
            [3700, 4690000, 10100],               [234500],
            [   8,   10100,    22]]               [   505]]

4. Solve θ = (X^T X)^(-1) X^T y:
   θ = [[0], [0.05], [0]]   =>   y = 0 + 0.05*x1 + 0*x2

   For size = 1100, bedrooms = 2:
   y = 0.05(1100) = 55`,
                  caption:
                    'Corrected matrix products (`XᵀX[1,2] = 10100`, `Xᵀy = [185, 234500, 505]ᵀ`) so the exact closed-form solution matches `y = 0.05 * Size`.',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'linear_regression_sklearn.py',
                  code: `# Import libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

# Load dataset
df = pd.read_csv('data.csv')

# Separate input and output
X = df[['feature']]
y = df['target']

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict & Evaluate
y_pred = model.predict(X_test)
print("Slope:", model.coef_)
print("Bias:", model.intercept_)
print("R2:", model.score(X_test, y_test))

# New prediction
print(model.predict([[value]]))`,
                },
              ],
            },
          ],
        },
        {
          id: 'ml-multiple-linear-regression',
          title: '4. Multiple Linear Regression (MLR)',
          description:
            'Predict continuous targets using multiple features via hyperplane equations, matrix form y = Xθ, numerical example, and Python code.',
          tags: ['MLR', 'Hyperplane', 'Matrix Form', 'sklearn'],
          concepts: [
            {
              id: 'ml-mlr-formula-and-process',
              title: 'MLR Formula, Matrix Form & 5-Step Process',
              summary:
                'Model multiple independent variables with y = θ₀ + θ₁x₁ + ... + θₙxₙ, matrix notation y = Xθ, and the 5-step workflow.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['MLR Formula', 'y = Xθ', 'Process'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is Multiple Linear Regression?',
                  text: '**Multiple Linear Regression** is a supervised ML algorithm used to predict a **continuous value** using **two or more input features** by fitting the best **hyperplane** that minimizes prediction errors.',
                },
                {
                  type: 'formula',
                  label: 'MLR Equation & Matrix Form',
                  expression:
                    'y = θ_{0} + θ_{1}x_{1} + θ_{2}x_{2} + ⋯ + θ_{n}x_{n}     |     y = Xθ',
                  explanation:
                    'Closed-form Normal Equation: $θ = (X^{T}X)^{−1}X^{T}y$, where $X$ is $m × (n + 1)$ (including bias column) and $θ$ is $(n + 1) × 1$.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: '5-Step MLR Process',
                  items: [
                    '**Collect Data**: Gather `m` training examples `(x₁, x₂, …, y)`.',
                    '**Create Matrices**: Add a bias column of `1`s to feature matrix `X`.',
                    '**Compute Parameters**: Solve `θ = (XᵀX)⁻¹Xᵀy` to obtain `[θ₀, θ₁, θ₂, …]ᵀ`.',
                    '**Predict**: For a new input `X_new = [1, x₁, x₂]`, compute `y = X_new θ`.',
                    '**Evaluate**: Compute error using `MSE`, `RMSE`, `MAE`, and `R² Score`.',
                  ],
                },
              ],
            },
            {
              id: 'ml-mlr-example-and-code',
              title: 'Numerical Example & Python Implementation',
              summary:
                'Worked house price prediction using Size (x₁) & Bedrooms (x₂) and full scikit-learn MLR implementation.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['MLR Example', 'scikit-learn', 'Code'],
              blocks: [
                {
                  type: 'table',
                  title: 'Given Data (House Price Prediction)',
                  headers: ['Size (x₁ sq.ft)', 'Bedrooms (x₂)', 'Price (y in lakhs)'],
                  rows: [
                    ['1000', '1', '50'],
                    ['1200', '2', '60'],
                    ['1500', '3', '75'],
                    ['1800', '4', '90'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'MLR Ex',
                  question:
                    'Using the Normal Equation on the above data, find θ and predict the price for Size = 1600 sq.ft and Bedrooms = 3.',
                  steps: [
                    'Feature matrix X (with bias 1s): [[1, 1000, 1], [1, 1200, 2], [1, 1500, 3], [1, 1800, 4]]',
                    'Target vector y: [50, 60, 75, 90]ᵀ',
                    'Solving Normal Equation: θ = [0, 0.05, 0]ᵀ',
                    'Final Model: y = 0 + 0.05(Size) + 0(Bedrooms)',
                    'Prediction for (1600, 3): y = 0 + 0.05(1600) + 0(3) = 80',
                  ],
                  answer: '80 lakhs',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'multiple_linear_regression.py',
                  code: `# Import libraries
import pandas as pd
from sklearn.linear_model import LinearRegression

# Create dataset
df = pd.DataFrame({
    'Size': [1000, 1200, 1500, 1800],
    'Bedrooms': [1, 2, 3, 4],
    'Price': [50, 60, 75, 90]
})

# Separate features and target
X = df[['Size', 'Bedrooms']]
y = df['Price']

# Train model
model = LinearRegression()
model.fit(X, y)

# Predict & Evaluate
y_pred = model.predict(X)
print("Coefficients:", model.coef_)       # [0.05 0.  ]
print("Intercept:", model.intercept_)     # 0.0
print("R2 Score:", model.score(X, y))     # 1.0

# New prediction
new_house = pd.DataFrame({'Size': [1600], 'Bedrooms': [3]})
print(model.predict(new_house))           # [80.]`,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'deep-learning',
      title: '9. Deep Learning',
      description:
        'Neural networks, perceptron learning rule, ANN architectures, activation functions, backpropagation, CNNs (convolution, stride, padding, pooling, dense/output), and RNNs (BPTT & sequence modeling).',
      tags: ['ANN', 'Perceptron', 'Backpropagation', 'CNN', 'RNN'],
      concepts: [],
      subTopics: [
        {
          id: 'dl-intro-nn',
          title: '1. Introduction & Neural Networks',
          description:
            'What Deep Learning is, how it differs from classical Machine Learning, and how artificial neurons transform inputs through weights, bias, and activation functions.',
          concepts: [
            {
              id: 'dl-intro-ml-vs-dl',
              title: 'Introduction to Deep Learning & ML vs DL',
              tags: ['Deep Learning', 'Feature Extraction', 'ML vs DL'],
              summary:
                'Deep Learning uses multi-layered artificial neural networks to learn hierarchical representations directly from raw data without manual feature engineering.',
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Deep Learning?',
                },
                {
                  type: 'paragraph',
                  text: '**Deep Learning (DL)** is a subfield of Machine Learning inspired by the structure and function of the human brain. Instead of relying on hand-crafted features, deep neural networks learn hierarchical representations automatically across multiple hidden layers — from simple edges or patterns in early layers to complex high-level concepts in deeper layers.',
                },
                {
                  type: 'table',
                  title: 'Machine Learning vs Deep Learning',
                  headers: ['Aspect', 'Machine Learning (ML)', 'Deep Learning (DL)'],
                  rows: [
                    [
                      'Data Requirement',
                      'Works well on small to medium datasets',
                      'Excels on large-scale datasets (images, audio, text)',
                    ],
                    [
                      'Feature Engineering',
                      'Manual domain-driven feature extraction required',
                      'Automatic hierarchical feature extraction across layers',
                    ],
                    [
                      'Hardware',
                      'Runs efficiently on CPUs',
                      'Requires GPUs / TPUs for matrix-heavy training',
                    ],
                    [
                      'Training Time',
                      'Fast (seconds to minutes)',
                      'Longer (minutes to days depending on depth)',
                    ],
                    [
                      'Interpretability',
                      'Often interpretable (trees, linear weights)',
                      'Lower (black-box representations without attribution tools)',
                    ],
                    [
                      'Typical Use Cases',
                      'Tabular prediction, customer churn, credit scoring',
                      'Computer vision, NLP, speech recognition, generative AI',
                    ],
                  ],
                },
                {
                  type: 'keyTakeaways',
                  points: [
                    'DL replaces manual feature engineering with **end-to-end representation learning**.',
                    'Performance keeps scaling with more data and compute, unlike classical ML which often plateaus.',
                  ],
                },
              ],
            },
            {
              id: 'dl-nn-structure-math',
              title: 'Neural Network Structure, Neuron Math & Training',
              tags: ['Neuron', 'Weights', 'Bias', 'Forward Pass'],
              summary:
                'How a neural network organizes Input, Hidden, and Output layers, computes weighted sums plus bias, and adjusts weights through iterative training.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Core Building Blocks of a Neural Network',
                },
                {
                  type: 'list',
                  items: [
                    '**Input Layer**: Receives raw features ($x_{1}, x_{2}, ..., x_{n}$) — one node per feature (or pixel/token).',
                    '**Hidden Layers**: One or more intermediate layers ($h_{1}, h_{2}, ...$) that apply linear combinations followed by non-linear activation functions to capture complex relationships.',
                    '**Output Layer**: Produces the final prediction ($ŷ$) — e.g., a continuous value (regression), probability (binary classification), or class distribution (multi-class classification).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/nn-structure.svg',
                  alt: 'Neural network architecture showing Input, Hidden, and Output layers with single neuron weighted sum and activation',
                  title: 'Neural Network Structure & Single Neuron Computation',
                  caption:
                    'Each neuron multiplies inputs by learnable weights, adds a bias term, and passes the result z through an activation function σ(z).',
                },
                {
                  type: 'formula',
                  label: 'Single Neuron Computation',
                  expression: 'z = ∑_{i=1}^{n} w_{i}x_{i} + b     |     ŷ = σ(z)',
                  explanation:
                    'Where **$x_{i}$** = inputs, **$w_{i}$** = weights, **$b$** = bias, and **$σ$** = activation function.',
                },
                {
                  type: 'heading',
                  text: 'How Training Works (High-Level Loop)',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Initialize** weights ($w$) and biases ($b$) randomly (small values).',
                    '**Forward Propagation**: Pass inputs through layers to compute predicted output $ŷ$.',
                    '**Compute Loss**: Measure discrepancy between $ŷ$ and true target $y$ via a loss function $L(y, ŷ)$.',
                    '**Backpropagation**: Compute gradients $\\frac{∂L}{∂w}$ and $\\frac{∂L}{∂b}$ using the chain rule.',
                    '**Update Parameters**: Adjust weights opposite to the gradient using an optimizer (e.g., Gradient Descent / Adam).',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Why Bias Matters',
                  text: 'Without a bias term $b$, a neuron hyperplane is forced to pass through the origin $(0, 0)$. Bias shifts the activation threshold left or right independently of the input scale.',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-perceptron',
          title: '2. Perceptron & Learning Rule',
          description:
            'The single-layer binary linear classifier invented by Frank Rosenblatt, its step activation, update equations, and a complete 1-epoch OR-gate walkthrough.',
          concepts: [
            {
              id: 'dl-perceptron-model',
              title: 'Perceptron Model, Components & Weight Updates',
              tags: ['Perceptron', 'Step Function', 'Linear Classifier'],
              summary:
                'Mathematical formulation of a single perceptron, its step activation rule, and the Perceptron Learning Rule for updating weights on misclassified samples.',
              blocks: [
                {
                  type: 'heading',
                  text: 'What is a Perceptron?',
                },
                {
                  type: 'paragraph',
                  text: 'A **Perceptron** is the simplest type of artificial neural network — a **single-layer binary linear classifier**. Given input features, it computes a weighted sum plus bias and applies a **step (threshold) function** to output $1$ or $0$.',
                },
                {
                  type: 'image',
                  src: '/images/dl/perceptron-model.svg',
                  alt: 'Perceptron diagram showing inputs x_i, weights w_i, bias b, summation z, and step activation output',
                  title: 'Single-Layer Perceptron Model',
                  caption:
                    'A perceptron forms a linear decision boundary ∑ w_i x_i + b = 0 separating linearly separable classes.',
                },
                {
                  type: 'formula',
                  label: 'Perceptron Decision Rule',
                  expression: 'z = ∑_{i=1}^{n} w_{i}x_{i} + b',
                  explanation: 'Linear combination of inputs $x_{i}$, weights $w_{i}$, and bias $b$.',
                },
                {
                  type: 'formula',
                  label: 'Step Activation Function',
                  expression: 'ŷ = f(z) = 1   (if z ≥ 0)     |     0   (if z < 0)',
                  explanation:
                    'Outputs $1$ when $z ≥ 0$ and $0$ when $z < 0$ (binary threshold).',
                },
                {
                  type: 'heading',
                  text: 'Perceptron Learning Rule',
                },
                {
                  type: 'paragraph',
                  text: 'Whenever the predicted class $ŷ$ differs from the true label $y$, the weights and bias are nudged proportionally to the error $e = y − ŷ$ and learning rate $η$:',
                },
                {
                  type: 'formula',
                  label: 'Perceptron Weight & Bias Update',
                  expression: 'w_{i}^{new} = w_{i}^{old} + η(y − ŷ)x_{i}     |     b^{new} = b^{old} + η(y − ŷ)',
                  explanation:
                    'If $ŷ = y$, error is $0$ and no update occurs. If $y = 1$ and $ŷ = 0$, weights move toward $x$; if $y = 0$ and $ŷ = 1$, weights move away from $x$.',
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'Linear Separability Limitation',
                  text: 'A single perceptron can learn linearly separable gates like **AND**, **OR**, and **NOT**, but **cannot learn XOR** because no single straight line can separate $(0,1), (1,0)$ from $(0,0), (1,1)$. Solving XOR requires at least one hidden layer (MLP / ANN).',
                },
              ],
            },
            {
              id: 'dl-perceptron-or-example',
              title: 'Worked Example — OR Function (1 Epoch)',
              tags: ['Perceptron', 'OR Gate', 'Worked Example'],
              summary:
                'Step-by-step trace of training a perceptron on the 2-input OR truth table for 1 full epoch starting from zero weights and bias.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Setup',
                },
                {
                  type: 'paragraph',
                  text: 'Initialize weights $w_{1} = 0$, $w_{2} = 0$, bias $b = 0$, and learning rate $η = 1$. Decision rule: $ŷ = 1$ if $z ≥ 0$, else $0$.',
                },
                {
                  type: 'table',
                  title: 'OR Gate Training Trace (Epoch 1)',
                  headers: ['Sample', '$(x_{1}, x_{2})$', 'Target $y$', '$z = w_{1}x_{1} + w_{2}x_{2} + b$', 'Pred $ŷ$', 'Error $(y − ŷ)$', 'Updated $(w_{1}, w_{2}, b)$'],
                  rows: [
                    ['1', '$(0, 0)$', '$0$', '$0(0) + 0(0) + 0 = 0$', '$1$', '$0 − 1 = −1$', '$w_{1} = 0, w_{2} = 0, b = −1$'],
                    ['2', '$(0, 1)$', '$1$', '$0(0) + 0(1) − 1 = −1$', '$0$', '$1 − 0 = +1$', '$w_{1} = 0, w_{2} = 1, b = 0$'],
                    ['3', '$(1, 0)$', '$1$', '$0(1) + 1(0) + 0 = 0$', '$1$', '$1 − 1 = 0$', '$w_{1} = 0, w_{2} = 1, b = 0$ (no change)'],
                    ['4', '$(1, 1)$', '$1$', '$0(1) + 1(1) + 0 = 1$', '$1$', '$1 − 1 = 0$', '$w_{1} = 0, w_{2} = 1, b = 0$ (no change)'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'Using the Perceptron Learning Rule with $w_{1} = 0$, $w_{2} = 0$, $b = 0$, and $η = 1$, show the step-by-step updates on Sample 1 $(0, 0) → y = 0$ and Sample 2 $(0, 1) → y = 1$, then check Sample 1 again after Epoch 1.',
                  steps: [
                    'Sample 1, x = (0, 0), y = 0:   z = 0(0) + 0(0) + 0 = 0   ⇒   ŷ = 1   ⇒   e = 0 − 1 = −1',
                    'Update: w_{1}^{new} = 0 + 1(−1)(0) = 0,   w_{2}^{new} = 0 + 1(−1)(0) = 0,   b^{new} = 0 + 1(−1) = −1',
                    'Sample 2, x = (0, 1), y = 1:   z = 0(0) + 0(1) − 1 = −1   ⇒   ŷ = 0   ⇒   e = 1 − 0 = +1',
                    'Update: w_{1}^{new} = 0 + 1(1)(0) = 0,   w_{2}^{new} = 0 + 1(1)(1) = 1,   b^{new} = −1 + 1(1) = 0',
                    'Samples 3 & 4 produce e = 0, so Epoch 1 ends at (w_{1}, w_{2}, b) = (0, 1, 0).',
                    'Re-test Sample 1 (0, 0): z = 0(0) + 1(0) + 0 = 0 ⇒ ŷ = 1 ≠ 0, so Epoch 2 updates b → −1 and w_{1} → 1.',
                  ],
                  answer: 'After Epoch 1: w_{1} = 0, w_{2} = 1, b = 0   (converges in Epoch 2 to w_{1} = 1, w_{2} = 1, b = −1)',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-ann',
          title: '3. Artificial Neural Networks (ANN)',
          description:
            'Multi-Layer Perceptrons (MLP), forward and backward pass workflows, all 6 core activation functions, and exact loss/activation derivatives for backpropagation.',
          concepts: [
            {
              id: 'dl-ann-architecture-loop',
              title: 'ANN Architecture & Working Loop',
              tags: ['ANN', 'MLP', 'Forward Pass', 'Training Loop'],
              summary:
                'How Multi-Layer Perceptrons stack dense hidden layers and iterate over Forward Pass, Loss, Backpropagation, and Parameter Updates.',
              blocks: [
                {
                  type: 'heading',
                  text: 'What is an Artificial Neural Network (ANN)?',
                },
                {
                  type: 'paragraph',
                  text: 'An **Artificial Neural Network (ANN)** — often called a **Multi-Layer Perceptron (MLP)** when fully connected — stacks an **Input Layer**, one or more **Hidden Layers**, and an **Output Layer**. Unlike a single perceptron, stacked non-linear hidden layers act as universal function approximators capable of learning non-linear boundaries like XOR.',
                },
                {
                  type: 'image',
                  src: '/images/dl/ann-architecture.svg',
                  alt: 'Multi-layer Artificial Neural Network diagram showing dense connections between Input, two Hidden layers, and Output layer',
                  title: 'Multi-Layer ANN (Dense / Fully Connected) Architecture',
                  caption:
                    'Every neuron in layer l connects to every neuron in layer l−1 via learnable weight matrices W^(l) and biases b^(l).',
                },
                {
                  type: 'image',
                  src: '/images/dl/ann-training-loop.svg',
                  alt: 'ANN training workflow flowchart: Initialize Weights -> Forward Propagation -> Loss Function -> Backpropagation -> Weight Update',
                  title: 'Iterative ANN Training Workflow',
                  caption:
                    'Each epoch/batch cycles through forward prediction, loss evaluation, gradient calculation (backprop), and optimizer weight updates until convergence.',
                },
                {
                  type: 'formula',
                  label: 'Layer-Wise Matrix Forward Equation',
                  expression: 'Z^{(l)} = W^{(l)} A^{(l−1)} + b^{(l)}     |     A^{(l)} = g^{(l)}(Z^{(l)})',
                  explanation:
                    'Where **$W^{(l)}$** is the weight matrix for layer $l$, **$A^{(l−1)}$** are activations from layer $l − 1$ (with $A^{(0)} = X$), and **$g^{(l)}$** is the activation function.',
                },
              ],
            },
            {
              id: 'dl-activation-functions',
              title: 'Types of Activation Functions (All 6)',
              tags: ['Sigmoid', 'Tanh', 'ReLU', 'Leaky ReLU', 'Softmax', 'Linear'],
              summary:
                'Comparison of Linear, Sigmoid, Tanh, ReLU, Leaky ReLU, and Softmax — formulas, ranges, use cases, and vanishing gradient behavior.',
              blocks: [
                {
                  type: 'paragraph',
                  text: 'Activation functions introduce **non-linearity** into neural networks. Without them, any stack of linear layers collapses mathematically into a single linear transformation.',
                },
                {
                  type: 'image',
                  src: '/images/dl/activations-grid.svg',
                  alt: '6-panel plot comparing Linear, Sigmoid, Tanh, ReLU, Leaky ReLU, and Softmax curves and ranges',
                  title: 'The 6 Essential Activation Functions',
                  caption:
                    'Visual shapes and output ranges of Linear, Sigmoid, Tanh, ReLU, Leaky ReLU, and Softmax.',
                },
                {
                  type: 'table',
                  title: 'Activation Functions Reference',
                  headers: ['Function', 'Formula', 'Output Range', 'Where Used & Key Notes'],
                  rows: [
                    [
                      'Linear (Identity)',
                      '$f(z) = z$',
                      '$(−∞, +∞)$',
                      'Output layer for **regression** problems',
                    ],
                    [
                      'Sigmoid',
                      '$σ(z) = \\frac{1}{1 + e^{−z}}$',
                      '$(0, 1)$',
                      'Output layer for **binary classification**; suffers from vanishing gradients when $|z|$ is large',
                    ],
                    [
                      'Tanh',
                      '$tanh(z) = \\frac{e^{z} − e^{−z}}{e^{z} + e^{−z}}$',
                      '$(−1, 1)$',
                      'Zero-centered (often better than sigmoid in hidden layers), but still saturates at extremes',
                    ],
                    [
                      'ReLU',
                      '$f(z) = max(0, z)$',
                      '$[0, +∞)$',
                      'Default for **hidden layers** in ANN/CNN; fast and avoids saturation for $z > 0$, can suffer "dying ReLU"',
                    ],
                    [
                      'Leaky ReLU',
                      '$f(z) = max(αz, z),  α ≈ 0.01$',
                      '$(−∞, +∞)$',
                      'Fixes dying ReLU by allowing a small non-zero slope for $z < 0$',
                    ],
                    [
                      'Softmax',
                      '$softmax(z_{i}) = \\frac{e^{z_{i}}}{∑_{j} e^{z_{j}}}$',
                      '$(0, 1)$, sums to $1$',
                      'Output layer for **multi-class classification** (outputs valid probability distribution)',
                    ],
                  ],
                },
              ],
            },
            {
              id: 'dl-backprop-derivatives',
              title: 'Backpropagation, Loss Derivatives & Activation Derivatives',
              tags: ['Backpropagation', 'Chain Rule', 'MSE', 'BCE', 'Gradients'],
              summary:
                'How Backpropagation applies the chain rule from output loss backward to weights, plus exact derivatives for common loss and activation functions.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Chain Rule in Backpropagation',
                },
                {
                  type: 'paragraph',
                  text: 'To update a weight $w_{ij}^{(l)}$, Backpropagation applies the calculus **chain rule** backward from the scalar loss $L$:',
                },
                {
                  type: 'formula',
                  label: 'Weight Gradient via Chain Rule',
                  expression: '\\frac{∂L}{∂w} = \\frac{∂L}{∂ŷ} × \\frac{∂ŷ}{∂z} × \\frac{∂z}{∂w}',
                  explanation:
                    'Combines loss gradient ($\\frac{∂L}{∂ŷ}$), activation derivative ($\\frac{∂ŷ}{∂z}$), and linear input factor ($\\frac{∂z}{∂w} = x$).',
                },
                {
                  type: 'formula',
                  label: 'Gradient Descent Update Step',
                  expression: 'w^{new} = w^{old} − η \\frac{∂L}{∂w}     |     b^{new} = b^{old} − η \\frac{∂L}{∂b}',
                  explanation: 'Where **$η$** is the learning rate controlling step size.',
                },
                {
                  type: 'heading',
                  text: 'Common Loss Functions & Their Derivatives',
                },
                {
                  type: 'formula',
                  label: 'MSE (Mean Squared Error)',
                  expression: 'L = \\frac{1}{n} ∑_{i=1}^{n} (y_{i} − ŷ_{i})^{2}     ⇒     \\frac{∂L}{∂ŷ_{i}} = \\frac{2}{n}(ŷ_{i} − y_{i})',
                  explanation: 'Penalizes large errors quadratically; standard for regression.',
                },
                {
                  type: 'formula',
                  label: 'RMSE (Root Mean Squared Error)',
                  expression: 'L = \\sqrt{\\frac{1}{n} ∑_{i=1}^{n} (y_{i} − ŷ_{i})^{2}}     ⇒     \\frac{∂L}{∂ŷ_{i}} = \\frac{ŷ_{i} − y_{i}}{n · L}',
                  explanation: 'Same units as the target variable $y$; derivative scales inversely by $L$ (RMSE).',
                },
                {
                  type: 'formula',
                  label: 'MAE (Mean Absolute Error)',
                  expression: 'L = \\frac{1}{n} ∑_{i=1}^{n} |y_{i} − ŷ_{i}|     ⇒     \\frac{∂L}{∂ŷ_{i}} = \\frac{1}{n} sign(ŷ_{i} − y_{i})',
                  explanation: 'Robust to outliers; constant-magnitude gradient ($+\\frac{1}{n}$ or $−\\frac{1}{n}$ except at $y_{i} = ŷ_{i}$).',
                },
                {
                  type: 'formula',
                  label: 'Binary Cross-Entropy (Log Loss)',
                  expression: 'L = −[y log(ŷ) + (1 − y) log(1 − ŷ)]     ⇒     \\frac{∂L}{∂ŷ} = \\frac{ŷ − y}{ŷ(1 − ŷ)}',
                  explanation:
                    'When paired with a Sigmoid output $σ(z)$, the denominator cancels neatly so $\\frac{∂L}{∂z} = ŷ − y$.',
                },
                {
                  type: 'heading',
                  text: 'Activation Function Derivatives',
                },
                {
                  type: 'table',
                  title: 'Activation Derivatives Used in Backpropagation',
                  headers: ['Activation', 'Function $σ(z)$', 'Derivative $σ′(z)$'],
                  rows: [
                    ['Linear', '$z$', '$1$'],
                    ['Sigmoid', '$σ(z) = \\frac{1}{1 + e^{−z}}$', '$σ(z)(1 − σ(z))$'],
                    ['Tanh', '$tanh(z)$', '$1 − tanh^{2}(z)$'],
                    ['ReLU', '$max(0, z)$', '$1$ if $z > 0$, else $0$'],
                    ['Leaky ReLU', '$max(αz, z)$', '$1$ if $z > 0$, else $α$'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Vanishing Gradient Intuition',
                  text: 'Notice that the maximum value of Sigmoid derivative $σ(z)(1 − σ(z))$ is $0.25$ (at $z = 0$). Multiplying many factors $≤ 0.25$ across deep layers shrinks gradients exponentially toward zero — which is why **ReLU** (derivative $1$ for $z > 0$) revolutionized deep networks.',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-cnn',
          title: '4. Convolutional Neural Networks (CNN)',
          description:
            'Grid/image feature extractors using Convolution layers, kernels, Stride, Padding, ReLU, Pooling, Flatten, Dense layers, and Sigmoid/Softmax classification.',
          concepts: [
            {
              id: 'dl-cnn-architecture-phases',
              title: 'CNN Overview, Architecture & Training Phase',
              tags: ['CNN', 'Feature Extraction', 'Classification', 'Training Phase'],
              summary:
                'End-to-end CNN pipeline separating spatial Feature Extraction (Conv + ReLU + Pool) from Classification (Flatten + Dense + Sigmoid/Softmax).',
              blocks: [
                {
                  type: 'heading',
                  text: 'Why CNNs for Images?',
                },
                {
                  type: 'paragraph',
                  text: 'A **Convolutional Neural Network (CNN)** is designed for grid-structured data such as images. Instead of connecting every pixel to every neuron (which explodes parameters and ignores spatial locality), CNNs slide small **weight-shared filters (kernels)** across the image to detect local edges, textures, shapes, and objects while preserving spatial structure.',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-architecture.svg',
                  alt: 'CNN architecture diagram showing Input Image -> Convolution -> ReLU -> Pooling -> Flatten -> Dense -> Output',
                  title: 'CNN End-to-End Architecture',
                  caption:
                    'Left stage extracts spatial feature maps via Convolution and Pooling; right stage flattens features into a Dense classifier.',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-training-phase.svg',
                  alt: 'CNN Training Phase diagram illustrating Forward Pass, Loss, Backpropagation updating filter weights, and Optimizer step',
                  title: 'CNN Training Phase Loop',
                  caption:
                    'Unlike fixed hand-crafted filters (e.g., Sobel), CNN kernel weights are learned automatically via backpropagation.',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-pipeline-summary.svg',
                  alt: 'Compact visual summary of the full CNN layer sequence and tensor transformations',
                  title: 'CNN Layer-by-Layer Summary',
                  caption:
                    'Spatial dimensions shrink while channel depth grows across Conv/Pool blocks before flattening to class probabilities.',
                },
              ],
            },
            {
              id: 'dl-cnn-conv-stride-padding',
              title: 'Convolution Layer, Filters, Stride & Padding',
              tags: ['Convolution', 'Kernel', 'Stride', 'Padding', 'Feature Map'],
              summary:
                'Exact output dimension formula, sliding dot-product mechanics, Stride step sizes, Valid vs Same Padding, and verified numerical matrix examples.',
              blocks: [
                {
                  type: 'heading',
                  text: 'How Convolution Works',
                },
                {
                  type: 'paragraph',
                  text: 'A **Filter (Kernel)** is a small learnable matrix (e.g., $2×2$ or $3×3$) that slides over the input image/feature map. At each position, it computes the **element-wise dot product** (plus optional bias) to produce one cell of the output **Feature Map**.',
                },
                {
                  type: 'formula',
                  label: 'CNN Output Feature Map Dimension',
                  expression: 'O = \\frac{N − F + 2P}{S} + 1',
                  explanation:
                    'Where **$N$** = input size (height/width), **$F$** = filter size, **$P$** = zero-padding size, **$S$** = stride step (take floor $⌊ · ⌋$ if non-integer).',
                },
                {
                  type: 'heading',
                  text: 'Stride (Step Size)',
                },
                {
                  type: 'paragraph',
                  text: '**Stride ($S$)** controls how many pixels the filter jumps at each step. Larger stride reduces output spatial size and computation.',
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'Given input matrix $I = \\matrix{1 & 2 & 3 & 4 ; 5 & 6 & 7 & 8 ; 9 & 10 & 11 & 12 ; 13 & 14 & 15 & 16}$, filter $F = \\matrix{1 & 0 ; 0 & 1}$, and Padding $P = 0$, compute the output feature maps for Stride $S = 1$, $S = 2$, and $S = 3$.',
                  steps: [
                    'Top-left 2×2 window:   \\matrix{1 & 2 ; 5 & 6} · \\matrix{1 & 0 ; 0 & 1} = 1(1) + 2(0) + 5(0) + 6(1) = 7',
                    'For S = 1:   O = \\frac{4 − 2 + 2(0)}{1} + 1 = 3   ⇒   3×3 feature map:   \\matrix{7 & 9 & 11 ; 15 & 17 & 19 ; 23 & 25 & 27}',
                    'For S = 2:   O = \\frac{4 − 2 + 2(0)}{2} + 1 = 2   ⇒   2×2 feature map:   \\matrix{7 & 11 ; 23 & 27}',
                    'For S = 3:   O = \\frac{4 − 2 + 2(0)}{3} + 1 = 1.67 → floor = 1   ⇒   1×1 feature map:   \\matrix{7}',
                  ],
                  answer:
                    'S = 1: \\matrix{7 & 9 & 11 ; 15 & 17 & 19 ; 23 & 25 & 27}   |   S = 2: \\matrix{7 & 11 ; 23 & 27}   |   S = 3: \\matrix{7}',
                },
                {
                  type: 'heading',
                  text: 'Padding (Valid vs Same)',
                },
                {
                  type: 'list',
                  items: [
                    '**Valid Padding ($P = 0$)**: No border zeros added; spatial dimensions shrink after each convolution and edge pixels participate fewer times.',
                    '**Same Padding ($P = \\frac{F − 1}{2}$ for $S = 1$)**: Adds zero border rings so the output feature map keeps the exact same height and width as the input ($O = N$).',
                  ],
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'Given $3×3$ input matrix $I = \\matrix{1 & 2 & 3 ; 4 & 5 & 6 ; 7 & 8 & 9}$ and vertical-edge filter $F = \\matrix{1 & 0 & −1 ; 1 & 0 & −1 ; 1 & 0 & −1}$ with Stride $S = 1$, compute the output for $P = 0$ (Valid) and $P = 1$ (Same).',
                  steps: [
                    'For P = 0 (Valid):   O = \\frac{3 − 3 + 2(0)}{1} + 1 = 1   (1×1 output)',
                    'Dot product:   (1 − 3) + (4 − 6) + (7 − 9) = (−2) + (−2) + (−2) = −6   ⇒   \\matrix{−6}',
                    'For P = 1 (Same):   O = \\frac{3 − 3 + 2(1)}{1} + 1 = 3   (zero-padded 5×5 input → 3×3 output)',
                    'Top-left cell:   0(1)+0(0)+0(−1) + 0(1)+1(0)+2(−1) + 0(1)+4(0)+5(−1) = −2 − 5 = −7',
                    'Evaluating all 9 sliding windows gives:   \\matrix{−7 & −4 & 7 ; −15 & −6 & 15 ; −13 & −4 & 13}',
                  ],
                  answer:
                    'P = 0: \\matrix{−6}   |   P = 1: \\matrix{−7 & −4 & 7 ; −15 & −6 & 15 ; −13 & −4 & 13}',
                },
              ],
            },
            {
              id: 'dl-cnn-pool-flatten-output',
              title: 'ReLU, Pooling, Flatten, Dense & Output Layer',
              tags: ['ReLU', 'Max Pooling', 'Average Pooling', 'Flatten', 'Softmax'],
              summary:
                'Non-linearity after convolution, spatial downsampling via Max/Average Pooling, flattening into Dense layers, and Sigmoid vs Softmax probability outputs.',
              blocks: [
                {
                  type: 'heading',
                  text: '1. ReLU Layer',
                },
                {
                  type: 'paragraph',
                  text: 'Immediately after each Convolution, **ReLU ($f(x) = max(0, x)$)** clamps negative feature-map values to $0$ while keeping positive activations unchanged, introducing non-linearity and sparsity.',
                },
                {
                  type: 'heading',
                  text: '2. Pooling Layer (Max vs Average)',
                },
                {
                  type: 'paragraph',
                  text: '**Pooling** downsamples each feature map spatially (reducing parameters and adding local translation invariance) without adding learnable weights.',
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'Apply $2×2$ Max Pooling and $2×2$ Average Pooling ($S = 2$) to the $4×4$ feature map $\\matrix{4 & 2 & 1 & 0 ; 6 & 8 & 3 & 2 ; 1 & 5 & 7 & 4 ; 2 & 3 & 6 & 9}$.',
                  steps: [
                    'Top-left \\matrix{4 & 2 ; 6 & 8}:   Max = 8,   Avg = \\frac{4 + 2 + 6 + 8}{4} = \\frac{20}{4} = 5',
                    'Top-right \\matrix{1 & 0 ; 3 & 2}:   Max = 3,   Avg = \\frac{1 + 0 + 3 + 2}{4} = \\frac{6}{4} = 1.5',
                    'Bottom-left \\matrix{1 & 5 ; 2 & 3}:   Max = 5,   Avg = \\frac{1 + 5 + 2 + 3}{4} = \\frac{11}{4} = 2.75',
                    'Bottom-right \\matrix{7 & 4 ; 6 & 9}:   Max = 9,   Avg = \\frac{7 + 4 + 6 + 9}{4} = \\frac{26}{4} = 6.5',
                  ],
                  answer:
                    'Max Pooling: \\matrix{8 & 3 ; 5 & 9}   |   Average Pooling: \\matrix{5 & 1.5 ; 2.75 & 6.5}',
                },
                {
                  type: 'heading',
                  text: '3. Flatten & Dense (Fully Connected) Layers',
                },
                {
                  type: 'paragraph',
                  text: '**Flatten** reshapes the final multi-channel 2D feature maps (e.g., $H × W × C$) into a single 1D feature vector. That vector feeds into one or more **Dense (Fully Connected)** hidden layers that combine extracted spatial features for global classification.',
                },
                {
                  type: 'heading',
                  text: '4. Output Layer (Sigmoid vs Softmax)',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-output-layer.svg',
                  alt: 'CNN Output Layer diagram comparing Binary Sigmoid and Multi-Class Softmax probability computation',
                  title: 'CNN Output Layer: Binary vs Multi-Class',
                  caption:
                    'Binary tasks use 1 output unit with Sigmoid; C-class tasks use C output units with Softmax.',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'Compute the output probabilities for (a) a binary classifier with logit $z = 2.5$ using Sigmoid, and (b) a 3-class classifier with logits $z = \\matrix{2.5 & 1.2 & 4.0}$ using Softmax.',
                  steps: [
                    '(a) Sigmoid:   σ(2.5) = \\frac{1}{1 + e^{−2.5}} ≈ \\frac{1}{1 + 0.0821} = \\frac{1}{1.0821} ≈ 0.924   (92.4%)',
                    '(b) Exponentials:   e^{2.5} ≈ 12.182,   e^{1.2} ≈ 3.320,   e^{4.0} ≈ 54.598',
                    'Sum of exponentials:   ∑_{j=1}^{3} e^{z_{j}} = 12.182 + 3.320 + 54.598 = 70.100',
                    'p_{1} = \\frac{12.182}{70.100} ≈ 0.17,   p_{2} = \\frac{3.320}{70.100} ≈ 0.05,   p_{3} = \\frac{54.598}{70.100} ≈ 0.78   (∑ p_{i} = 1.00)',
                  ],
                  answer:
                    'Sigmoid: σ(2.5) = 0.924   |   Softmax: \\matrix{0.17 & 0.05 & 0.78}   (Predicted Class: 3)',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-rnn',
          title: '5. Recurrent Neural Networks (RNN)',
          description:
            'Sequence modeling with recurrent hidden state memory, unrolled through time, Backpropagation Through Time (BPTT), vanishing gradients, and real-world applications.',
          concepts: [
            {
              id: 'dl-rnn-architecture-math',
              title: 'RNN Architecture, Equations & Hidden State',
              tags: ['RNN', 'Sequence Data', 'Hidden State', 'Unrolled RNN'],
              summary:
                'How RNNs process sequential tokens step by step using a recurrent hidden state h_t that carries memory across time steps.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Why RNNs for Sequential Data?',
                },
                {
                  type: 'paragraph',
                  text: 'Standard ANNs and CNNs assume fixed-size independent inputs and have no built-in memory of previous steps. **Recurrent Neural Networks (RNNs)** introduce a **feedback loop** so the output at time step $t$ depends on both the current input $x_{t}$ and the previous hidden state $h_{t−1}$ — making them natural for text, time series, audio, and video.',
                },
                {
                  type: 'image',
                  src: '/images/dl/rnn-architecture.svg',
                  alt: 'RNN rolled loop and unrolled-through-time sequence diagram showing W_xh, W_hh, and W_hy across time steps',
                  title: 'RNN Rolled & Unrolled Architecture',
                  caption:
                    'The same weight matrices (W_xh, W_hh, W_hy) are shared across every time step t = 1, 2, ..., T.',
                },
                {
                  type: 'formula',
                  label: 'Hidden State Update Equation',
                  expression: 'h_{t} = tanh(W_{hh} h_{t−1} + W_{xh} x_{t} + b_{h})',
                  explanation:
                    'Combines previous memory $h_{t−1}$ and current input $x_{t}$ using shared recurrent/input weights $W_{hh}$ and $W_{xh}$.',
                },
                {
                  type: 'formula',
                  label: 'RNN Output Equation',
                  expression: 'ŷ_{t} = g(W_{hy} h_{t} + b_{y})',
                  explanation:
                    'Maps hidden state $h_{t}$ to prediction $ŷ_{t}$ using task activation $g$ (e.g., Softmax for word prediction, Linear for forecasting).',
                },
                {
                  type: 'keyTakeaways',
                  points: [
                    '**Parameter Sharing**: Reusing $W_{xh}$, $W_{hh}$, and $W_{hy}$ at every step allows RNNs to handle variable-length sequences.',
                    '**Hidden State ($h_{t}$)**: Acts as a compressed summary of everything seen up to step $t$.',
                  ],
                },
              ],
            },
            {
              id: 'dl-rnn-bptt-applications',
              title: 'Training (BPTT) vs Inference, Activations & Applications',
              tags: ['BPTT', 'Vanishing Gradient', 'LSTM', 'GRU', 'Sequence Modeling'],
              summary:
                'Comparison of Training (Backpropagation Through Time) vs Inference, why tanh/ReLU are chosen, vanishing/exploding gradient challenges, and sequence applications.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Training (BPTT) vs Inference',
                },
                {
                  type: 'image',
                  src: '/images/dl/rnn-training-inference.svg',
                  alt: 'Comparison diagram showing RNN Training with Backpropagation Through Time vs sequential forward Inference',
                  title: 'RNN Training (BPTT) vs Inference',
                  caption:
                    'Training unrolls the sequence and propagates gradients backward across time steps; inference runs purely forward with frozen weights.',
                },
                {
                  type: 'table',
                  title: 'Training Phase vs Inference Phase',
                  headers: ['Phase', 'Direction', 'What Happens'],
                  rows: [
                    [
                      'Training (BPTT)',
                      'Forward then Backward through time',
                      'Unrolls sequence $t = 1..T$, computes total loss $∑_{t=1}^{T} L_{t}$, and propagates gradients backward across all time steps to update $W_{xh}, W_{hh}, W_{hy}$',
                    ],
                    [
                      'Inference',
                      'Forward only',
                      'Weights stay frozen; feeds tokens one by one updating $h_{t}$ and emitting predictions $ŷ_{t}$',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Challenges & Common Sequence Architectures',
                },
                {
                  type: 'list',
                  items: [
                    '**Activation Choice**: $tanh$ is standard for recurrent hidden states because it is zero-centered in $(−1, 1)$ and prevents state magnitudes from blowing up unchecked; output layers use **Softmax**, **Sigmoid**, or **Linear** depending on the task.',
                    '**Vanishing / Exploding Gradients**: Repeatedly multiplying by $W_{hh}$ across many time steps in BPTT causes long-range gradients to vanish (forgetting early context) or explode (handled via **Gradient Clipping**).',
                    '**Solutions for Long-Term Memory**: **LSTM (Long Short-Term Memory)** and **GRU (Gated Recurrent Unit)** add gating mechanisms (forget/input/output or reset/update gates) to preserve long-range dependencies.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Applications of RNNs',
                  items: [
                    '**Many-to-One**: Sentiment analysis, spam/intent classification.',
                    '**One-to-Many**: Image captioning, music/text generation.',
                    '**Many-to-Many**: Named Entity Recognition (POS tagging), machine translation (Seq2Seq), speech recognition, stock/weather time-series forecasting.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'gen-ai',
      title: '10. Gen AI',
      description:
        'Transformers, attention mechanisms, LLMs, prompting, embeddings, RAG, fine-tuning, and AI agents.',
      tags: ['Transformers', 'LLMs', 'RAG', 'Agents'],
      concepts: [],
    },
  ],
};
