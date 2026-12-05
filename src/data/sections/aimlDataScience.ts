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
        'ML workflow, Regression (Linear/MLR/Polynomial), Classification (Logistic, KNN, Trees, Random Forest, SVM, Naive Bayes, Boosting/XGBoost/AdaBoost), Clustering (K-Means, Hierarchical, DBSCAN), PCA/LDA, Association Rules, Optimization & Evaluation.',
      tags: ['Regression', 'Classification', 'Boosting', 'Clustering', 'PCA/LDA', 'Optimization', 'Metrics'],
      concepts: [],
      subTopics: [
        {
          id: 'ml-intro-workflow',
          title: '1. Introduction & ML Workflow',
          description:
            'What Machine Learning is, why Machine Learning is needed, Components of Machine Learning, and the 6-step Machine Learning Workflow.',
          tags: ['Intro', 'Components', 'Workflow'],
          concepts: [
            {
              id: 'ml-what-is-and-components',
              title: 'What Is Machine Learning, Why ML & Components',
              summary:
                'Definition of Machine Learning, why hand-written rules fail on complex problems, 7 core ML components, and the 6-step ML Workflow diagram.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Machine Learning', 'Feature (X)', 'Target (y)', 'Workflow'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What Is Machine Learning?',
                },
                {
                  type: 'paragraph',
                  text: '**Machine Learning** is a branch of Artificial Intelligence that enables computers to learn patterns from data and make predictions or decisions without being explicitly programmed.',
                },
                {
                  type: 'heading',
                  text: 'Why Machine Learning?',
                },
                {
                  type: 'list',
                  items: [
                    'Some problems are too complex to solve using hand-written rules.',
                    'Machine Learning learns patterns directly from data to solve such problems.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Email spam detection',
                    'Face recognition',
                    'Speech recognition',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Components of Machine Learning',
                },
                {
                  type: 'table',
                  title: 'Core ML Building Blocks',
                  headers: ['Component', 'Meaning'],
                  rows: [
                    ['**Data**', 'Information used for learning.'],
                    ['**Feature (`X`)**', 'Input variable used for prediction.'],
                    ['**Target / Label (`y`)**', 'Output to be predicted.'],
                    ['**Algorithm**', 'Learning method used to identify patterns.'],
                    ['**Training**', 'Process of learning patterns from data.'],
                    ['**Model**', 'Learned representation after training.'],
                    ['**Prediction**', 'Output generated for new data.'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Machine Learning Workflow',
                },
                {
                  type: 'image',
                  src: '/images/ml/ml-workflow.svg',
                  alt: 'Machine Learning Workflow: 1. Collect Data -> 2. Preprocess Data -> 3. Select Model -> 4. Train Model -> 5. Evaluate Model -> 6. Deploy & Predict',
                  title: 'Machine Learning Workflow',
                  caption:
                    'End-to-end 6-step ML lifecycle from collecting data to deploying predictions.',
                },
              ],
            },
          ],
        },
        {
          id: 'ml-types',
          title: '2. Types of Machine Learning',
          description:
            'Supervised Learning (Classification & Regression), Unsupervised Learning (Clustering, Dimensionality Reduction, Association Rule Learning), and Reinforcement Learning (Model-Free & Model-Based RL).',
          tags: ['Supervised', 'Unsupervised', 'Reinforcement Learning'],
          concepts: [
            {
              id: 'ml-supervised',
              title: 'A. Supervised Machine Learning',
              summary:
                'Learning from labeled training data (Input + Output), worked examples, characteristics, Classification vs Regression with scatter plots, and real-world applications.',
              difficulty: 'Beginner',
              estimatedMinutes: 7,
              tags: ['Supervised Learning', 'Classification', 'Regression', 'Labeled Data'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Supervised Machine Learning',
                },
                {
                  type: 'paragraph',
                  text: '**Supervised Machine Learning** is a type of machine learning where the model is trained on **labeled data** (input with correct output) to learn the mapping between inputs and outputs. The model uses this knowledge to make predictions on new, unseen data.',
                },
                {
                  type: 'image',
                  src: '/images/ml/supervised-workflow.svg',
                  alt: 'How Supervised Learning Works: Labeled Training Data (Input + Output) -> Learning Algorithm -> Model (Learned Mapping Input -> Output) -> Predictions on New Data',
                  title: 'How Supervised Learning Works',
                  caption:
                    'A learning algorithm maps labeled inputs to outputs to build a model that predicts on new unseen data.',
                },
                {
                  type: 'table',
                  title: 'Examples of Supervised Learning',
                  headers: ['Problem', 'Type', 'Input (X)', 'Output (y)'],
                  rows: [
                    ['**1. Email Spam Detection**', 'Classification', 'Email text', 'Spam / Not Spam'],
                    ['**2. House Price Prediction**', 'Regression', 'Size, Location, Rooms, etc.', 'House Price'],
                    ['**3. Disease Prediction**', 'Classification', 'Symptoms, Age, Test Results, etc.', 'Disease / No Disease'],
                    ['**4. Credit Score Prediction**', 'Classification', 'Income, Spending, Credit History, etc.', 'Good / Bad Credit Score'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Characteristics of Supervised Learning',
                  items: [
                    '**Uses Labeled Data**: Trained on data that already contains the correct output.',
                    '**Learns Mapping**: Model learns the relationship between input features (`X`) and output labels (`y`).',
                    '**Prediction**: Predicts outputs for new, unseen data after training.',
                    '**Evaluation**: Performance is measured using metrics like Accuracy, Precision, Recall, F1-score, RMSE, etc.',
                    '**Goal**: Minimize prediction error and improve generalization to unseen data.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Types of Supervised Learning',
                },
                {
                  type: 'heading',
                  text: '1. Classification',
                },
                {
                  type: 'paragraph',
                  text: 'Predicts a **discrete (categorical)** output.',
                },
                {
                  type: 'list',
                  title: 'Classification Examples',
                  items: [
                    'Spam / Not Spam',
                    'Disease / No Disease',
                    'Cat / Dog',
                    'Yes / No',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/supervised-classification.svg',
                  alt: 'Classification scatter plot showing discrete classes separated by a green linear decision boundary',
                  title: 'Classification Decision Boundary',
                  caption:
                    'Separates data points into distinct discrete categories using a decision boundary.',
                },
                {
                  type: 'heading',
                  text: '2. Regression',
                },
                {
                  type: 'paragraph',
                  text: 'Predicts a **continuous (numeric)** output.',
                },
                {
                  type: 'list',
                  title: 'Regression Examples',
                  items: [
                    'House Price Prediction',
                    'Stock Price Prediction',
                    'Temperature Prediction',
                    'Sales Prediction',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/supervised-regression.svg',
                  alt: 'Regression scatter plot showing blue training data points fitted with a red continuous regression line',
                  title: 'Regression Best-Fit Line',
                  caption:
                    'Models a continuous numerical relationship between input features and output targets.',
                },
                {
                  type: 'list',
                  title: 'Applications of Supervised Learning',
                  items: [
                    '**Spam Detection**: Classifies emails as spam or not spam.',
                    '**Recommendation Systems**: Predicts user preferences and suggests relevant items.',
                    '**Finance**: Credit scoring, loan approval and fraud detection.',
                    '**Healthcare**: Disease prediction and patient risk assessment.',
                    '**Sales & Marketing**: Sales forecasting and customer churn prediction.',
                    '**Autonomous Vehicles**: Object detection, lane detection and traffic sign recognition.',
                  ],
                },
              ],
            },
            {
              id: 'ml-unsupervised',
              title: 'B. Unsupervised Learning',
              summary:
                'Learning patterns from unlabeled data without predefined outputs, training data example, workflow diagram, and Clustering, Dimensionality Reduction & Association Rule Learning.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Unsupervised Learning', 'Clustering', 'Dimensionality Reduction', 'Association Rule Learning'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Unsupervised Learning',
                },
                {
                  type: 'paragraph',
                  text: '**Unsupervised Learning** is a type of Machine Learning where the model learns patterns from **unlabeled data** without predefined correct outputs.',
                },
                {
                  type: 'table',
                  title: 'Training Data (Unlabeled)',
                  headers: ['Salary (₹)', 'Age'],
                  rows: [
                    ['80,000', '23'],
                    ['85,000', '25'],
                    ['90,000', '55'],
                    ['95,000', '60'],
                    ['...', '...'],
                  ],
                },
                {
                  type: 'list',
                  items: [
                    'No target labels like "Customer Type" are provided.',
                    'The algorithm automatically discovers patterns and groups similar data points.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Characteristics',
                  items: [
                    '**Uses Unlabeled Data**: No target or output labels are provided.',
                    '**Finds Patterns Automatically**: Discovers hidden structures or patterns in data.',
                    '**Outputs Groups or Relationships**: Provides insights instead of predefined target predictions.',
                    '**Exploratory in Nature**: Helps understand data and discover hidden information.',
                    '**Common Techniques**: Clustering, Dimensionality Reduction and Association Rule Learning.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/unsupervised-workflow.svg',
                  alt: 'How Unsupervised Learning Works: Unlabeled Data -> Algorithm automatically finds patterns -> Groups / Patterns / Structures -> Useful Insights & Understanding',
                  title: 'How Unsupervised Learning Works',
                  caption:
                    'Discovers natural groupings, structures, and insights directly from unlabeled data.',
                },
                {
                  type: 'heading',
                  text: 'Main Tasks of Unsupervised Learning',
                },
                {
                  type: 'table',
                  title: 'Core Unsupervised Learning Tasks',
                  headers: ['Task', 'Description', 'Example / Algorithms'],
                  rows: [
                    ['**1. Clustering**', 'Groups similar data points together based on their characteristics.', 'Customer Segmentation'],
                    ['**2. Dimensionality Reduction**', 'Reduces the number of features while preserving important information.', '`PCA`, `t-SNE`'],
                    ['**3. Association Rule Learning**', 'Identifies interesting relationships or patterns between items or variables.', 'Market Basket Analysis'],
                  ],
                },
              ],
            },
            {
              id: 'ml-reinforcement-learning',
              title: 'C. Reinforcement Learning',
              summary:
                'Agent-environment interaction loop with rewards and penalties, key RL characteristics, Model-Free vs Model-Based RL, and real-world applications.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Reinforcement Learning', 'Agent', 'Reward', 'Model-Free RL', 'Model-Based RL'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Reinforcement Learning',
                },
                {
                  type: 'paragraph',
                  text: '**Reinforcement Learning** is a type of machine learning where an agent learns by interacting with an environment and receives rewards or penalties for its actions.',
                },
                {
                  type: 'image',
                  src: '/images/ml/rl-loop.svg',
                  alt: 'Reinforcement Learning Working Loop: Agent -> Choose Action -> Environment -> Reward / Penalty -> Learn -> repeats back to Agent',
                  title: 'Working of Reinforcement Learning',
                  caption:
                    'Agent chooses actions, observes environment responses and reward (+)/penalty (−) signals, and learns to maximize cumulative reward.',
                },
                {
                  type: 'list',
                  title: 'Key Characteristics of Reinforcement Learning',
                  items: [
                    '**Learns by Trial and Error**: Agent tries different actions and learns from their results.',
                    '**Reward Signal**: Receives positive rewards for good actions and negative rewards (penalties) for bad actions.',
                    '**Sequential Decision Making**: Current actions can affect future rewards.',
                    '**Exploration vs Exploitation**: Balances trying new actions (exploration) and using known good actions (exploitation).',
                    '**Goal**: Maximize cumulative (total) reward over time.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Types of Reinforcement Learning',
                },
                {
                  type: 'heading',
                  text: '1. Model-Free RL',
                },
                {
                  type: 'list',
                  items: [
                    'Does not use a model of the environment.',
                    'Learns directly from experience through trial and error.',
                    'Learns which actions give better rewards.',
                    '**Example Algorithms**: `Q-Learning`, `SARSA`, `Deep Q-Network (DQN)`, `Policy Gradient`.',
                  ],
                },
                {
                  type: 'heading',
                  text: '2. Model-Based RL',
                },
                {
                  type: 'list',
                  items: [
                    'Uses a model of the environment to predict possible outcomes.',
                    'Plans ahead before taking actions.',
                    'Learns or uses how the environment behaves to make decisions.',
                    '**Example Algorithms / Methods**: `Dyna-Q`, `Model Predictive Control (MPC)`.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Examples of Reinforcement Learning',
                  items: [
                    '**Robotics**: Robot learns to move and handle objects.',
                    '**Game Playing**: Game AI learns the best moves to win.',
                    '**Self-Driving Cars**: Learns safe driving policies.',
                    '**Trading Bots**: Learns strategies to maximize rewards or returns.',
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
          concepts: [],
        },
        {
          id: 'ml-multiple-linear-regression',
          title: '4. Multiple Linear Regression (MLR)',
          description:
            'Predict continuous targets using multiple features via hyperplane equations, matrix form y = Xθ, numerical example, and Python code.',
          tags: ['MLR', 'Hyperplane', 'Matrix Form', 'sklearn'],
          concepts: [],
        },
        {
          id: 'ml-polynomial-regression',
          title: '5. Polynomial Regression',
          description: 'Polynomial Regression.',
          tags: ['Polynomial Regression'],
          concepts: [],
        },
        {
          id: 'ml-logistic-regression',
          title: '6. Logistic Regression',
          description: 'Logistic Regression.',
          tags: ['Logistic Regression'],
          concepts: [],
        },
        {
          id: 'ml-knn',
          title: '7. K-Nearest Neighbors (KNN)',
          description: 'K-Nearest Neighbors (KNN).',
          tags: ['KNN'],
          concepts: [],
        },
        {
          id: 'ml-decision-tree',
          title: '8. Decision Tree',
          description: 'Decision Tree.',
          tags: ['Decision Tree'],
          concepts: [],
        },
        {
          id: 'ml-random-forest',
          title: '9. Random Forest',
          description: 'Random Forest.',
          tags: ['Random Forest'],
          concepts: [],
        },
        {
          id: 'ml-svm',
          title: '10. Support Vector Machine',
          description: 'Support Vector Machine (SVM).',
          tags: ['SVM'],
          concepts: [],
        },
        {
          id: 'ml-naive-bayes',
          title: '11. Naive Bayes',
          description: 'Naive Bayes.',
          tags: ['Naive Bayes'],
          concepts: [],
        },
        {
          id: 'ml-gradient-boosting',
          title: '12. Gradient Boosting',
          description: 'Gradient Boosting.',
          tags: ['Gradient Boosting'],
          concepts: [],
        },
        {
          id: 'ml-xgboost',
          title: '13. XGBoost',
          description: 'XGBoost.',
          tags: ['XGBoost'],
          concepts: [],
        },
        {
          id: 'ml-adaboost',
          title: '14. AdaBoost',
          description: 'AdaBoost.',
          tags: ['AdaBoost'],
          concepts: [],
        },
        {
          id: 'ml-kmeans',
          title: '15. K-Means Clustering',
          description: 'K-Means Clustering.',
          tags: ['K-Means Clustering'],
          concepts: [],
        },
        {
          id: 'ml-hierarchical-clustering',
          title: '16. Hierarchical Clustering',
          description: 'Hierarchical Clustering.',
          tags: ['Hierarchical Clustering'],
          concepts: [],
        },
        {
          id: 'ml-dbscan',
          title: '17. DBSCAN',
          description: 'DBSCAN.',
          tags: ['DBSCAN'],
          concepts: [],
        },
        {
          id: 'ml-dimensionality-reduction',
          title: '18. Dimensionality Reduction',
          description: 'Principal Component Analysis (PCA) and Linear Discriminant Analysis (LDA).',
          tags: ['PCA', 'LDA'],
          concepts: [],
        },
        {
          id: 'ml-association-rules',
          title: '19. Association Rule Learning',
          description: 'Association Rule Learning.',
          tags: ['Association Rule Learning'],
          concepts: [],
        },
        {
          id: 'ml-model-optimization',
          title: '20. Model Optimization',
          description: 'Overfitting, Underfitting, Bias-Variance Tradeoff, Regularization (L1 Lasso, L2 Ridge), Cross-Validation, Hyperparameter Tuning (Grid Search, Random Search), and Ensemble Learning (Bagging, Boosting, Stacking).',
          tags: ['Overfitting', 'Underfitting', 'Bias-Variance Tradeoff', 'L1 Lasso', 'L2 Ridge', 'Cross-Validation', 'Grid Search', 'Random Search', 'Bagging', 'Boosting', 'Stacking'],
          concepts: [],
        },
        {
          id: 'ml-model-evaluation',
          title: '21. Model Evaluation',
          description: 'A. Regression Metrics (MAE, MSE, RMSE, R² Score), B. Classification Metrics (Confusion Matrix, Accuracy, Precision, Recall, F1 Score, ROC Curve, AUC), and C. Clustering Evaluation (Elbow Method, Silhouette Score).',
          tags: ['MAE', 'MSE', 'RMSE', 'R2 Score', 'Confusion Matrix', 'Precision', 'Recall', 'F1 Score', 'ROC AUC', 'Elbow Method', 'Silhouette Score'],
          concepts: [],
        },
      ],
    },
    {
      id: 'deep-learning',
      title: '9. Deep Learning',
      description:
        'Introduction to Deep Learning, Neural Networks, Perceptron & OR Example, ANN & Backpropagation Derivatives, CNN Layers, RNN, LSTM, GRU, Bidirectional RNN, Transformers, Deep Learning Frameworks, VAE, and GAN.',
      tags: ['ANN', 'CNN', 'RNN/LSTM/GRU', 'Transformers', 'Frameworks', 'VAE & GAN'],
      concepts: [],
      subTopics: [
        {
          id: 'dl-intro-nn',
          title: '1. Introduction & Neural Networks',
          description:
            'Introduction to Deep Learning, why Deep Learning, applications, ML vs DL comparison, Neuron math, Neural Network Structure, Training, and Types of Neural Networks.',
          concepts: [
            {
              id: 'dl-intro-ml-vs-dl',
              title: 'Introduction to Deep Learning, Applications & ML vs DL',
              tags: ['Deep Learning', 'Applications', 'ML vs DL'],
              summary:
                'What Deep Learning is, why it is needed for complex data, real-world applications, and Difference between Deep Learning and Machine Learning.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Introduction to Deep Learning',
                },
                {
                  type: 'paragraph',
                  text: '**Deep Learning** is a subset of Machine Learning that uses multi-layer neural networks to learn complex patterns from data.',
                },
                {
                  type: 'heading',
                  text: 'Why Deep Learning?',
                },
                {
                  type: 'paragraph',
                  text: 'Machine Learning works well for small and structured data, but it has limitations when handling large, complex, or unstructured data (such as images, audio, and text). Deep Learning overcomes this by learning hierarchical features automatically.',
                },
                {
                  type: 'list',
                  title: 'Applications of Deep Learning',
                  items: [
                    '**Mobile**: Face locks, Camera enhancement',
                    '**Healthcare**: Disease detection',
                    '**Banking**: Fraud detection',
                    '**Self-driving cars**: Object detection like cars, roads',
                    '**Voice assistants**: Speech recognition and generating responses',
                  ],
                },
                {
                  type: 'table',
                  title: 'Difference Between Machine Learning and Deep Learning',
                  headers: ['Machine Learning (ML)', 'Deep Learning (DL)'],
                  rows: [
                    ['Manual feature extraction', 'Automatic feature learning'],
                    ['Works well for small datasets and structured data', 'Works well on large datasets and unstructured data'],
                    ['Uses simple models', 'Uses multi-layer neural networks'],
                  ],
                },
              ],
            },
            {
              id: 'dl-nn-structure-math',
              title: 'Neural Network, Neuron Math, Structure & Training',
              tags: ['Neuron', 'Weights', 'Bias', 'Neural Network Structure', 'Types of NN'],
              summary:
                'Interconnected neurons, neuron math notation (z = ∑ x_i w_i + b, a = f(z)), Input/Hidden/Output layers, training phases, and Types of Neural Networks.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Neural Network',
                },
                {
                  type: 'paragraph',
                  text: 'A **Neural Network** is a network of interconnected neurons (nodes) that process inputs and learn relationships to produce an output. It is used for **classification, prediction, and recognition** tasks.',
                },
                {
                  type: 'heading',
                  text: 'Neuron (Node)',
                },
                {
                  type: 'paragraph',
                  text: 'Basic processing unit of a neural network. It takes inputs, applies weights and bias, then passes the result through an activation function to produce output.',
                },
                {
                  type: 'formula',
                  label: 'Mathematical Notation',
                  expression: 'z = ∑ x_{i} w_{i} + b     |     a = f(z)',
                  explanation:
                    'Where **$X$** = inputs, **$w_{i}$** = weights, **$b$** = bias, **$Z$** = weighted sum, **$a$** = output, and **$f$** = activation function.',
                },
                {
                  type: 'heading',
                  text: 'Neural Network Structure',
                },
                {
                  type: 'list',
                  items: [
                    '**Input Layer**: Receives input data.',
                    '**Hidden Layer**: Learns complex patterns and features from the data.',
                    '**Output Layer**: Produces the final result.',
                    'Learning happens by adjusting weights and biases to minimize error.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/nn-structure.svg',
                  alt: 'Neural Network Structure showing Input Layer (x_1..x_n), Hidden Layer(s), and Output Layer (y_1..y_m)',
                  title: 'Neural Network Structure',
                  caption:
                    'Interconnected Input, Hidden, and Output layers transform input signals into predictions.',
                },
                {
                  type: 'list',
                  title: 'Neural Network Training',
                  items: [
                    '**Forward Pass** – Generates prediction.',
                    '**Loss** – Calculates error.',
                    '**Backpropagation** – Updates weights and biases.',
                    '**Epochs** – Repeats training to reduce error.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Types of Neural Networks',
                  items: [
                    '**FNN** – Feedforward Neural Network',
                    '**CNN** – Convolutional Neural Network',
                    '**RNN** – Recurrent Neural Network',
                    '**LSTM** – Long Short-Term Memory',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dl-perceptron',
          title: '2. Perceptron & Learning Rule',
          description:
            'Perceptron model, components, step activation, weight/bias update rules, final learned model, applications, and worked OR-function example.',
          concepts: [
            {
              id: 'dl-perceptron-model',
              title: 'Perceptron Model, Components & Working',
              tags: ['Perceptron', 'Step Function', 'Binary Classification', 'Update Rule'],
              summary:
                'Linear binary classifier fundamentals, components (x, w, b, z, f), step activation, error calculation, update formulas, and applications.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Perceptron and Related Concepts',
                },
                {
                  type: 'list',
                  items: [
                    'Perceptron is the simplest form of neural network.',
                    'It makes decisions by combining inputs with weights and applying an activation function.',
                    'It is a **linear model** useful for linearly separable data.',
                    'Mainly used for **binary classification** problems.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/perceptron-model.svg',
                  alt: 'Perceptron Model diagram showing inputs x_i, weights w_i, bias b, summation Σ, activation ∫, and output ŷ',
                  title: 'Perceptron Model',
                  caption:
                    'Perceptron combines weighted inputs with bias b and passes the sum through an activation function.',
                },
                {
                  type: 'list',
                  title: 'Components of Perceptron',
                  items: [
                    '**Input ($x$)**: Input data.',
                    '**Weight ($w$)**: Determines the importance of each input.',
                    '**Bias ($b$)**: Adjusts/shifts the decision boundary.',
                    '**Weighted Sum ($z$)**: Sum of (inputs × weights) + bias.',
                    '**Activation Function**: Decides the final output.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Working of Perceptron',
                },
                {
                  type: 'list',
                  items: [
                    'Takes input values, multiplies inputs by weights, and adds bias to get the weighted sum.',
                    'Applies step activation function to produce output (`1: Yes`, `0: No`).',
                    'Compares prediction with actual output (`Error = y − ŷ`).',
                    'Updates weights and bias using learning rate $η$ and repeats for multiple epochs until the model learns or reaches maximum epochs.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Weighted Sum & Step Activation Function',
                  expression: 'z = ∑_{i=1}^{n} w_{i}x_{i} + b     |     f(z) = 1   (z ≥ 0)   or   0   (z < 0)',
                  explanation: 'Outputs **$1$** (Yes) if $z ≥ 0$, and **$0$** (No) if $z < 0$.',
                },
                {
                  type: 'formula',
                  label: 'Error & Update Weights and Bias',
                  expression: 'Error = y − ŷ     |     w_{i} = w_{i} + η(y − ŷ)x_{i}     |     b = b + η(y − ŷ)',
                  explanation:
                    'Where **$y$** = Actual output, **$ŷ$** = Predicted output, and **$η$** = Learning rate.',
                },
                {
                  type: 'formula',
                  label: 'Final Learned Model',
                  expression: 'y = step(w^{T}x + b)',
                  explanation: 'Uses the final learned weights and bias to predict output.',
                },
                {
                  type: 'list',
                  title: 'Applications of Perceptron',
                  items: [
                    'Spam / Ham detection',
                    'Pass / Fail prediction',
                    'Fraud detection',
                  ],
                },
              ],
            },
            {
              id: 'dl-perceptron-or-example',
              title: 'Perceptron Example — OR Function',
              tags: ['Perceptron', 'OR Function', 'Worked Example'],
              summary:
                'Complete 1-epoch OR-gate training trace starting from w1=0, w2=0, b=0, η=1 showing all 4 samples and weight/bias updates.',
              blocks: [
                {
                  type: 'table',
                  title: 'Training Data (OR Function)',
                  headers: ['$X_{1}$', '$X_{2}$', 'Target ($y$)'],
                  rows: [
                    ['0', '0', '0'],
                    ['0', '1', '1'],
                    ['1', '0', '1'],
                    ['1', '1', '1'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Initial Values**: $w_{1} = 0$, $w_{2} = 0$, $b = 0$, $η = 1$.',
                },
                {
                  type: 'problem',
                  number: 'Q1',
                  question:
                    'Trace 1 epoch of Perceptron training on the OR Function starting from $w_{1} = 0, w_{2} = 0, b = 0, η = 1$.',
                  steps: [
                    'Sample 1: (0, 0), Target = 0   ⇒   z = 0(0) + 0(0) + 0 = 0   ⇒   Prediction: y = 1 (Wrong)',
                    'Update: w_{1} = 0 + 1(−1)(0) = 0,   w_{2} = 0 + 1(−1)(0) = 0,   b = 0 + 1(−1) = −1   ⇒   New values: w_{1} = 0, w_{2} = 0, b = −1',
                    'Sample 2: (0, 1), Target = 1   ⇒   z = 0(0) + 0(1) − 1 = −1   ⇒   Prediction: y = 0 (Wrong),   Error: 1 − 0 = 1',
                    'Update: w_{1} = 0 + 1(1)(0) = 0,   w_{2} = 0 + 1(1)(1) = 1,   b = −1 + 1(1) = 0   ⇒   New values: w_{1} = 0, w_{2} = 1, b = 0',
                    'Sample 3: (1, 0), Target = 1   ⇒   z = 0(1) + 1(0) + 0 = 0   ⇒   Prediction: y = 1,   Error: 1 − 1 = 0   ⇒   Correct – No Update',
                    'Sample 4: (1, 1), Target = 1   ⇒   z = 0(1) + 1(1) + 0 = 1   ⇒   Prediction: y = 1,   Error: 1 − 1 = 0   ⇒   Correct – No Update',
                  ],
                  answer: 'Final Learned Values after 1 epoch: w_{1} = 0, w_{2} = 1, b = 0',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Epoch Note',
                  text: 'These are the values after **one epoch** ($w_{1} = 0, w_{2} = 1, b = 0$). The perceptron may need more epochs to learn all samples correctly.',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-ann',
          title: '3. Artificial Neural Networks (ANN)',
          description:
            'ANN components and 5-step working loop, all 6 Types of Activation Functions, Backpropagation update equations, and Loss & Activation Function Derivatives.',
          concepts: [
            {
              id: 'dl-ann-architecture-loop',
              title: 'ANN Components & Working Loop',
              tags: ['ANN', 'Input Layer', 'Hidden Layer', 'Output Layer', 'Working of ANN'],
              summary:
                'Artificial Neural Network building blocks (Input, Hidden, Output layers) and 5-step iterative working flow across epochs.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Artificial Neural Network (ANN)',
                },
                {
                  type: 'paragraph',
                  text: 'ANN is the **fundamental building block of deep learning systems**. An **ANN** is a network of interconnected artificial neurons arranged in layers that learns patterns and relationships from data to make predictions.',
                },
                {
                  type: 'image',
                  src: '/images/dl/ann-architecture.svg',
                  alt: 'ANN diagram showing Input Layer (x_1..x_n), Hidden Layer(s), and Output Layer (Output 1..Output m)',
                  title: 'Artificial Neural Network Architecture',
                  caption:
                    'Multiple interconnected hidden layers allow ANNs to learn complex non-linear relationships.',
                },
                {
                  type: 'list',
                  title: 'Components of ANN',
                  items: [
                    '**Input Layer**: Receives input data (features).',
                    '**Hidden Layer**: Performs computations on inputs using neurons and learns patterns and relationships. An ANN can have multiple hidden layers/neurons, and the output of one layer becomes the input for upcoming layers.',
                    '**Output Layer**: Produces the final prediction — gives **class/probability** for Classification, and **continuous values** for Regression.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Working of ANN',
                  items: [
                    '**Forward Propagation**: Passes input through layers to generate prediction.',
                    '**Compute Loss**: Calculates prediction error.',
                    '**Backpropagation**: Calculates gradients.',
                    '**Update Weights & Bias**: Adjusts weights and bias to reduce error.',
                    '**Repeat**: Continues for multiple epochs until the model learns.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/ann-training-loop.svg',
                  alt: 'Working of ANN flowchart: Input -> Forward Propagation -> Compute Loss -> Backpropagation -> Update Weights & Bias -> Repeat for many epochs',
                  title: 'Working of ANN Training Cycle',
                  caption:
                    'Training repeats forward pass, loss computation, backpropagation, and parameter updates across epochs.',
                },
              ],
            },
            {
              id: 'dl-activation-functions',
              title: 'Types of Activation Functions (All 6)',
              tags: ['Linear', 'Sigmoid', 'Tanh', 'ReLU', 'Leaky ReLU', 'Softmax'],
              summary:
                'Linear (Identity), Sigmoid (Logistic), Tanh, ReLU, Leaky ReLU, and Softmax — definitions, formulas, ranges, and layer usage.',
              blocks: [
                {
                  type: 'image',
                  src: '/images/dl/activations-grid.svg',
                  alt: 'Comparison plots of Linear, Sigmoid, Tanh, ReLU, Leaky ReLU, and Softmax activation functions',
                  title: 'Types of Activation Functions',
                  caption:
                    'Shapes and output behavior across Linear, Sigmoid, Tanh, ReLU, Leaky ReLU, and Softmax.',
                },
                {
                  type: 'table',
                  title: 'Activation Functions Reference',
                  headers: ['Activation Function', 'Formula', 'Output Range', 'Key Notes & Usage'],
                  rows: [
                    [
                      'Linear (Identity)',
                      '$f(x) = x$',
                      '$(−∞, +∞)$',
                      'Returns the input value as it is; mostly used in **regression problems**.',
                    ],
                    [
                      'Sigmoid (Logistic)',
                      '$f(x) = \\frac{1}{1 + e^{−x}}$',
                      '$(0, 1)$',
                      'Squashes input into $(0, 1)$; used for **binary classification**.',
                    ],
                    [
                      'Tanh (Hyperbolic Tangent)',
                      '$f(x) = \\frac{e^{x} − e^{−x}}{e^{x} + e^{−x}}$',
                      '$(−1, 1)$',
                      'Squashes input into $(−1, 1)$; used in **hidden layers**.',
                    ],
                    [
                      'ReLU (Rectified Linear Unit)',
                      '$f(x) = max(0, x)$',
                      '$[0, +∞)$',
                      'Returns $x$ if $x ≥ 0$, otherwise $0$; used in **hidden layers**.',
                    ],
                    [
                      'Leaky ReLU',
                      '$f(x) = x$ ($x ≥ 0$), $ax$ ($x < 0$), $0 < a < 1$',
                      '$(−∞, +∞)$',
                      'Allows a small non-zero gradient when $x < 0$; helps prevent the **dying ReLU problem**.',
                    ],
                    [
                      'Softmax',
                      '$f_{i}(z) = \\frac{e^{z_{i}}}{∑_{j=1}^{K} e^{z_{j}}}$',
                      '$(0, 1)$, $∑_{i=1}^{K} f_{i}(z) = 1$',
                      'Converts a vector $z = (z_{1}, z_{2}, …, z_{K})$ of real numbers into probabilities; used in **multi-class classification (output layer)**.',
                    ],
                  ],
                },
              ],
            },
            {
              id: 'dl-backprop-derivatives',
              title: 'Backpropagation – Gradients, Loss & Activation Derivatives',
              tags: ['Backpropagation', 'Weight Update', 'Bias Update', 'MSE', 'RMSE', 'MAE', 'BCE'],
              summary:
                'Parameter update equations for weights and bias plus exact derivative tables for MSE, RMSE, MAE, BCE, Linear, Sigmoid, Tanh, ReLU, and Leaky ReLU.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Backpropagation – Gradients and Parameter Update Formulas',
                },
                {
                  type: 'formula',
                  label: 'Weight Update',
                  expression: 'W_{new} = W_{old} − η \\frac{∂L}{∂W}     |     \\frac{∂L}{∂W} = \\frac{∂L}{∂y} × \\frac{∂y}{∂z} × \\frac{∂z}{∂W}',
                  explanation: 'Here **$\\frac{∂z}{∂W} = x$** every time.',
                },
                {
                  type: 'formula',
                  label: 'Bias Update',
                  expression: 'b_{new} = b_{old} − η \\frac{∂L}{∂b}     |     \\frac{∂L}{∂b} = \\frac{∂L}{∂y} × \\frac{∂y}{∂z} × \\frac{∂z}{∂b}',
                  explanation: 'Here **$\\frac{∂z}{∂b} = 1$** every time.',
                },
                {
                  type: 'table',
                  title: 'Loss Function Derivatives',
                  headers: ['Loss Function', 'Formula', 'Derivative'],
                  rows: [
                    ['MSE', '$\\frac{1}{n}∑(y − ŷ)^{2}$', '$\\frac{2}{n}(ŷ − y)$'],
                    ['RMSE', '$\\sqrt{\\frac{1}{n}∑(y − ŷ)^{2}}$', '$\\frac{ŷ − y}{n · RMSE}$'],
                    ['MAE', '$L = \\frac{1}{n}∑_{i=1}^{n} |y_{i} − ŷ_{i}|$', '$\\frac{∂L}{∂ŷ} = \\frac{1}{n} sign(ŷ − y) = +\\frac{1}{n} (ŷ > y), 0 (ŷ = y), −\\frac{1}{n} (ŷ < y)$'],
                    ['BCE', '$L = −[y log(ŷ) + (1 − y) log(1 − ŷ)]$', '$\\frac{∂L}{∂ŷ} = \\frac{ŷ − y}{ŷ(1 − ŷ)}$'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Activation Function Derivatives',
                  headers: ['Activation Function', 'Derivative'],
                  rows: [
                    ['Linear', "$f'(z) = 1$"],
                    ['Sigmoid', "$f'(z) = y(1 − y)$"],
                    ['Tanh', "$f'(z) = 1 − y^{2}$"],
                    ['ReLU', "$f'(z) = 1$ ($z > 0$), $0$ ($z ≤ 0$)"],
                    ['Leaky ReLU', "$f'(z) = 1$ ($z > 0$), $a$ ($z < 0$)"],
                  ],
                },
                {
                  type: 'list',
                  title: 'Notation',
                  items: [
                    '$z$ = input to activation function',
                    '$y$ = activation output',
                    '$0 < a < 1$ = Leaky ReLU constant',
                    '$η$ = learning rate',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dl-cnn',
          title: '4. Convolutional Neural Networks (CNN)',
          description:
            'CNN overview, hierarchical feature learning, architecture, training phase, Convolution Layer (3×3 example, Feature Map, Stride, Padding), ReLU, Pooling, Flatten, Dense Layers, and Output Layer.',
          concepts: [
            {
              id: 'dl-cnn-architecture-phases',
              title: 'CNN Overview, Architecture & Training Phase',
              tags: ['CNN', 'Applications', 'CNN Architecture', 'Training Phase'],
              summary:
                'How CNN extracts edges, shapes, and objects hierarchically, real-world CNN applications, end-to-end architecture, and the 11-step CNN training loop.',
              blocks: [
                {
                  type: 'heading',
                  text: 'CNN (Convolutional Neural Network)',
                },
                {
                  type: 'paragraph',
                  text: '**CNN** is a deep learning neural network used to automatically extract features from images for tasks like classification, detection, and recognition.',
                },
                {
                  type: 'list',
                  title: 'How CNN Learns (Example: Cat)',
                  items: [
                    'Detects edges.',
                    'Combines edges to form shapes.',
                    'Identifies parts like eyes and ears.',
                    'Recognizes the complete object (Cat).',
                  ],
                },
                {
                  type: 'list',
                  title: 'Applications of CNN',
                  items: [
                    'Image Classification',
                    'Face Recognition',
                    'OCR (Reading text from images)',
                    'Object Detection (like road, vehicles, trees, etc.)',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-architecture.svg',
                  alt: 'CNN Architecture: New Image -> Convolution -> ReLU -> Pooling -> Flatten -> Dense Layers -> Output Layer -> prediction',
                  title: 'CNN Architecture',
                  caption:
                    'Feature extraction stages (Convolution, ReLU, Pooling) followed by Flatten, Dense Layers, and Output Layer.',
                },
                {
                  type: 'list',
                  title: 'CNN Training Phase',
                  items: [
                    '**Training Images**: Input images with known labels',
                    '**Convolution**: Extracts features using filters',
                    '**ReLU**: Introduces non-linearity',
                    '**Pooling**: Reduces feature map size',
                    '**Flatten**: Converts feature maps into a 1D vector',
                    '**Dense Layers**: Learns patterns for classification',
                    '**Output Layer**: Produces final prediction',
                    '**Loss Function**: Measures prediction error',
                    '**Backpropagation**: Calculates gradients',
                    '**Update Filters & Weights**: Adjusts parameters to reduce loss',
                    '**Next Epoch**: Repeats training to improve accuracy',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-training-phase.svg',
                  alt: 'CNN Training Phase diagram showing forward flow through CNN layers, loss, backpropagation, and updating filters and weights',
                  title: 'CNN Training Phase',
                  caption:
                    'Backpropagation updates both dense weights and convolutional filter values across epochs.',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-pipeline-summary.svg',
                  alt: 'Summary diagram of the 7 CNN topics: Image Representation, Convolution, ReLU, Pooling, Flatten, Dense, Output Layer',
                  title: 'CNN Layer-by-Layer Summary',
                  caption:
                    'Overview of the 7 CNN building blocks from pixel representation to class probabilities.',
                },
              ],
            },
            {
              id: 'dl-cnn-conv-stride-padding',
              title: 'Image Representation, Convolution Layer, Stride & Padding',
              tags: ['Pixel Matrix', 'Filter', 'Feature Map', 'Stride', 'Padding'],
              summary:
                'Pixel image representation, 3×3 convolution step-by-step trace, Feature Maps & filter updates, Stride (1/2/3), and Valid vs Same Zero Padding.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Image Representation',
                },
                {
                  type: 'paragraph',
                  text: 'An image is converted into numbers (pixel values). This numerical form is called **image representation**. A **pixel** is the smallest unit of an image.',
                },
                {
                  type: 'heading',
                  text: 'A. Convolution Layer',
                },
                {
                  type: 'paragraph',
                  text: 'The convolution layer is the core of CNN, responsible for extracting useful features. **Convolution** is the process of moving a small matrix called a **filter (kernel)** over an image to extract features.',
                },
                {
                  type: 'list',
                  title: 'Main Components',
                  items: [
                    'Input Image',
                    'Filter (Kernel) — common sizes: $3×3$, $5×5$, $7×7$ (values are learned during training)',
                    'Convolution Operation',
                    'Feature Map',
                  ],
                },
                {
                  type: 'problem',
                  number: 'Q2',
                  question:
                    'Given the $3×3$ pixel matrix $I = \\matrix{1 & 2 & 3 ; 4 & 5 & 6 ; 7 & 8 & 9}$ and $2×2$ filter $F = \\matrix{1 & 0 ; 0 & 1}$, compute the Feature Map step-by-step (`s1` to `s4`).',
                  steps: [
                    '(s1) Place filter on top-left corner \\matrix{1 & 2 ; 4 & 5}:   1×1 + 2×0 + 4×0 + 5×1 = 1 + 5 = 6',
                    '(s2) Move the filter one step to the right \\matrix{2 & 3 ; 5 & 6}:   2×1 + 3×0 + 5×0 + 6×1 = 8',
                    '(s3) Move downward \\matrix{4 & 5 ; 7 & 8}:   4×1 + 5×0 + 7×0 + 8×1 = 12',
                    '(s4) Move right \\matrix{5 & 6 ; 8 & 9}:   5×1 + 6×0 + 8×0 + 9×1 = 14',
                    'Final Output – Feature Map:   \\matrix{6 & 8 ; 12 & 14}',
                  ],
                  answer: 'Feature Map = \\matrix{6 & 8 ; 12 & 14}',
                },
                {
                  type: 'heading',
                  text: 'Feature Map & Do Filters Change?',
                },
                {
                  type: 'list',
                  items: [
                    '**Feature Map**: The output produced after applying a filter to an image. Multiple filters are used because each filter detects a different feature: Filter 1 → Vertical edges, Filter 2 → Horizontal edges, Filter 3 → Corners, Filter 4 → Curves, Filter 5 → Textures.',
                    '**Number of Feature Maps**: Each filter produces one Feature Map ($32$ filters → $32$ Feature Maps, $64$ → $64$, $128$ → $128$).',
                    '**Do Filters Change?**: **Yes.** Initially, filter values are random. During training, backpropagation updates filter values so filters learn to detect useful features.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Stride',
                },
                {
                  type: 'paragraph',
                  text: '**Stride ($S$)** is the number of pixels the filter moves at a time (applied in both height and width). Larger stride produces a smaller output size and fewer computations ($S = 1$ gives the most overlap and largest output).',
                },
                {
                  type: 'formula',
                  label: 'Output Size Formula',
                  expression: 'O = \\frac{N + 2P − F}{S} + 1',
                  explanation: 'Where **$N$** = Input size, **$F$** = Filter size, **$P$** = Padding, and **$S$** = Stride.',
                },
                {
                  type: 'problem',
                  number: 'Q3',
                  question:
                    'Given Input ($4×4$) $I = \\matrix{1 & 2 & 3 & 4 ; 5 & 6 & 7 & 8 ; 9 & 10 & 11 & 12 ; 13 & 14 & 15 & 16}$, Filter ($2×2$) $F = \\matrix{1 & 0 ; 0 & 1}$, and Padding $P = 0$, compute the outputs for Stride $S = 1$, $S = 2$, and $S = 3$, and verify the output size for $S = 2$.',
                  steps: [
                    'Top-left calculation:   \\matrix{1 & 2 ; 5 & 6} * \\matrix{1 & 0 ; 0 & 1} = 1×1 + 0×2 + 0×5 + 1×6 = 1 + 6 = 7',
                    '(a) Stride = 1 → Output (3×3):   \\matrix{7 & 9 & 11 ; 15 & 17 & 19 ; 23 & 25 & 27}',
                    '(b) Stride = 2 (moves 2 pixels each time) → Output (2×2):   \\matrix{7 & 11 ; 23 & 27}',
                    '(c) Stride = 3 (moves 3 pixels each time) → Output (1×1):   \\matrix{7}',
                    'Output Size Check (for Stride = 2):   O = \\frac{4 + 2(0) − 2}{2} + 1 = \\frac{2}{2} + 1 = 1 + 1 = 2',
                  ],
                  answer: 'Stride 1: 3×3 \\matrix{7 & 9 & 11 ; 15 & 17 & 19 ; 23 & 25 & 27} | Stride 2: 2×2 \\matrix{7 & 11 ; 23 & 27} | Stride 3: 1×1 \\matrix{7}',
                },
                {
                  type: 'heading',
                  text: 'Padding',
                },
                {
                  type: 'list',
                  items: [
                    '**Padding** adds extra pixels (usually zeros) around the border of an image.',
                    'Helps to: **control output size**, **preserve border information**, and **prevent shrinking of feature maps**.',
                  ],
                },
                {
                  type: 'problem',
                  number: 'Q4',
                  question:
                    'Given Input ($3×3$) $I = \\matrix{1 & 2 & 3 ; 4 & 5 & 6 ; 7 & 8 & 9}$ and Filter $F = \\matrix{1 & 0 & −1 ; 1 & 0 & −1 ; 1 & 0 & −1}$ with Stride $S = 1$, compute the output for (a) No Padding ($P = 0$) and (b) Padding = $1$ (Zero Padding).',
                  steps: [
                    '(a) No Padding (P = 0):   O = \\frac{3 + 2(0) − 3}{1} + 1 = 1   (1×1 output)',
                    'Calculation:   (1 − 3) + (4 − 6) + (7 − 9) = −2 − 2 − 2 = −6   ⇒   Output (1×1): \\matrix{−6}',
                    '(b) Padding = 1 (adds a 1-pixel border of zeros around the image) → Padded Input (5×5), Output Size: O = \\frac{3 + 2(1) − 3}{1} + 1 = 3',
                    'Output (3×3):   \\matrix{−7 & −4 & 7 ; −15 & −6 & 15 ; −13 & −4 & 13}',
                  ],
                  answer: 'P = 0: \\matrix{−6} (1×1)   |   P = 1: \\matrix{−7 & −4 & 7 ; −15 & −6 & 15 ; −13 & −4 & 13} (3×3)',
                },
              ],
            },
            {
              id: 'dl-cnn-pool-flatten-output',
              title: 'ReLU, Pooling, Flatten, Dense & Output Layer',
              tags: ['ReLU', 'Max Pooling', 'Average Pooling', 'Flatten', 'Dense Layer', 'Output Layer'],
              summary:
                'ReLU negative clamping example, Max & Average Pooling, Flatten transformation, Dense layer comparison, and Sigmoid vs Softmax Output Layer.',
              blocks: [
                {
                  type: 'heading',
                  text: 'B. ReLU (Rectified Linear Unit)',
                },
                {
                  type: 'paragraph',
                  text: 'ReLU is an activation function used after convolution or fully connected layers. It introduces non-linearity by replacing negative values with $0$ and keeping positive values unchanged: **$f(x) = max(0, x)$**.',
                },
                {
                  type: 'problem',
                  number: 'Q5',
                  question:
                    'Apply ReLU ($f(x) = max(0, x)$) to the Input Feature Map $\\matrix{−4 & 3 & −1 & 2 ; −2 & 0 & 5 & −3 ; 1 & −6 & 2 & −8}$.',
                  steps: [
                    'Replace every negative value (< 0) with 0 and keep every value ≥ 0 unchanged:',
                    'Output after ReLU:   \\matrix{0 & 3 & 0 & 2 ; 0 & 0 & 5 & 0 ; 1 & 0 & 2 & 0}',
                  ],
                  answer: '\\matrix{0 & 3 & 0 & 2 ; 0 & 0 & 5 & 0 ; 1 & 0 & 2 & 0}',
                },
                {
                  type: 'heading',
                  text: 'C. Pooling Layer',
                },
                {
                  type: 'paragraph',
                  text: '**Pooling** reduces the size of a feature map while keeping important information. Without pooling, feature maps remain larger and require more memory and computation.',
                },
                {
                  type: 'list',
                  items: [
                    '**(1) Max Pooling**: Selects the maximum value from a small region → **Preserves strongest features**.',
                    '**(2) Average Pooling**: Calculates the average of values in a small region → **Preserves overall information**.',
                  ],
                },
                {
                  type: 'problem',
                  number: 'Q6',
                  question:
                    'Apply $2×2$ Max Pooling and $2×2$ Average Pooling to the $4×4$ Input $\\matrix{4 & 2 & 1 & 0 ; 6 & 8 & 3 & 2 ; 1 & 5 & 7 & 4 ; 2 & 3 & 6 & 9}$.',
                  steps: [
                    'Top-left \\matrix{4 & 2 ; 6 & 8}:   Max = 8,   Avg = \\frac{4 + 2 + 6 + 8}{4} = 5',
                    'Top-right \\matrix{1 & 0 ; 3 & 2}:   Max = 3,   Avg = \\frac{1 + 0 + 3 + 2}{4} = 1.5',
                    'Bottom-left \\matrix{1 & 5 ; 2 & 3}:   Max = 5,   Avg = \\frac{1 + 5 + 2 + 3}{4} = 2.75',
                    'Bottom-right \\matrix{7 & 4 ; 6 & 9}:   Max = 9,   Avg = \\frac{7 + 4 + 6 + 9}{4} = 6.5',
                  ],
                  answer: 'Max Pooling: \\matrix{8 & 3 ; 5 & 9}   |   Average Pooling: \\matrix{5 & 1.5 ; 2.75 & 6.5}',
                },
                {
                  type: 'heading',
                  text: 'D. Flatten Layer',
                },
                {
                  type: 'paragraph',
                  text: 'It is the layer between the convolutional part and the fully connected part. It converts a multidimensional feature map into a one-dimensional vector — e.g., $\\matrix{1 & 2 ; 3 & 4}$ → $\\matrix{1 ; 2 ; 3 ; 4}$.',
                },
                {
                  type: 'heading',
                  text: 'E. Fully Connected Layer (Dense Layer)',
                },
                {
                  type: 'list',
                  items: [
                    '**Why is it called Dense?**: Every neuron is connected to every neuron in the previous layer, working similarly to the ANN forward pass.',
                    '**Convolution Layer vs Dense Layer**: Convolution Layer learns filters to extract features; Dense Layer learns weights and biases to perform calculations.',
                    '**Dense Layers in CNN**: Hidden dense layers can have many neurons (`64`, `128`, `256`, etc.), while the final dense layer has neurons equal to the number of output classes. A CNN can have one, two, or three dense layers (two dense layers are commonly used).',
                  ],
                },
                {
                  type: 'heading',
                  text: 'F. Output Layer',
                },
                {
                  type: 'paragraph',
                  text: 'The Output Layer is the last layer of CNN that predicts the final class of the input image. The last dense layer produces raw scores called **Logits** (e.g., `2.5, 1.2, 4.0`), and the output layer converts logits into probabilities using an activation function.',
                },
                {
                  type: 'image',
                  src: '/images/dl/cnn-output-layer.svg',
                  alt: 'CNN Output Layer diagram comparing Binary Sigmoid and Multi-Class Softmax probability computation',
                  title: 'Last Dense Layer (Logits) to Probabilities',
                  caption:
                    'Binary classification uses a single Sigmoid neuron; multi-class classification uses multiple Softmax neurons.',
                },
                {
                  type: 'problem',
                  number: 'Q7',
                  question:
                    'Convert logits into probabilities for (i) a Single Neuron Output Layer (Binary Classification) with Logit $z = 2.5$ using Sigmoid, and (ii) Multiple Neurons Output Layer (Multi-class Classification) with Logits $2.5, 1.2, 4.0$ using Softmax.',
                  steps: [
                    '(i) Sigmoid:   σ(z) = \\frac{1}{1 + e^{−z}} = \\frac{1}{1 + e^{−2.5}} ≈ 0.924',
                    '(ii) Softmax:   e^{2.5} ≈ 12.182,   e^{1.2} ≈ 3.320,   e^{4.0} ≈ 54.598   ⇒   Sum = 70.100',
                    'Probabilities:   p_{1} = \\frac{12.182}{70.100} ≈ 0.17,   p_{2} = \\frac{3.320}{70.100} ≈ 0.05,   p_{3} = \\frac{54.598}{70.100} ≈ 0.78',
                  ],
                  answer: 'Sigmoid: 0.924   |   Softmax: [0.17, 0.05, 0.78]',
                },
              ],
            },
          ],
        },
        {
          id: 'dl-rnn',
          title: '5. Recurrent Neural Networks (RNN)',
          description:
            'Why RNN, Note Points, Architecture & Components (X_t, h_t, y_t, W_h, U_h, W_y), Working of RNN, Training vs Prediction Phase, Activation Functions table, and Applications.',
          concepts: [
            {
              id: 'dl-rnn-architecture-math',
              title: 'RNN Overview, Architecture & Equations',
              tags: ['RNN', 'Sequential Data', 'Hidden State', 'W_h', 'U_h', 'W_y'],
              summary:
                'Why RNNs are needed over traditional networks, note points, unrolled architecture diagram, 5 components, and h_t / y_t equations with exact notations.',
              blocks: [
                {
                  type: 'heading',
                  text: 'RNN (Recurrent Neural Network)',
                },
                {
                  type: 'paragraph',
                  text: '**RNN** is a type of neural network designed to process sequential data by remembering previous information.',
                },
                {
                  type: 'heading',
                  text: 'Why RNN?',
                },
                {
                  type: 'paragraph',
                  text: 'Traditional neural networks treat all inputs independently and forget previous information, making them unsuitable for sequential data. RNNs handle data where the current output depends on previous context.',
                },
                {
                  type: 'list',
                  title: 'Note Points',
                  items: [
                    'Works on sequential data.',
                    '**Has Memory**: Uses hidden state memory to influence the current output.',
                    '**Recurrent connection**: Hidden state is passed from one step to the next step.',
                    '**Foundation for advanced models**: Such as LSTM, GRU, and Transformers.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/rnn-architecture.svg',
                  alt: 'RNN Architecture unrolled through time steps 1, 2, 3, ..., t showing h_0, h_1, h_2, h_3, h_t, x_1..x_t, and y_1..y_t',
                  title: 'RNN Architecture (Unrolled Through Time)',
                  caption:
                    'Hidden state passes across time steps 1 to t while reusing shared weight matrices.',
                },
                {
                  type: 'list',
                  title: 'Components of RNN',
                  items: [
                    '**1. Input Layer**: Receives input $X_{t}$ at each time step.',
                    '**2. Hidden State**: Stores previous information (memory) and updates using current input and previous hidden state.',
                    '**3. Output Layer**: Produces output $y_{t}$ using the hidden state.',
                    '**4. Recurrent Connection**: Passes hidden state from one time step to the next.',
                    '**5. Unrolling Through Time**: Expands RNN into multiple time steps to process sequential data.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Hidden State & Output Equations',
                  expression: 'h_{t} = f(W_{h}X_{t} + U_{h}h_{t−1} + b_{h})     |     y_{t} = g(W_{y}h_{t} + b_{y})',
                  explanation:
                    'Updates hidden state memory $h_{t}$ and emits prediction $y_{t}$ at each time step $t$.',
                },
                {
                  type: 'list',
                  title: 'Notations',
                  items: [
                    '$X_{t}$ = Current input, $h_{t}$ = Current hidden state, $h_{t−1}$ = Previous hidden state',
                    '$y_{t}$ = Current output, $h_{0}$ = Initial hidden state',
                    '$U_{h}$ = Hidden-to-hidden weights, $W_{h}$ = Input-to-hidden weights, $W_{y}$ = Hidden-to-output weights',
                  ],
                },
              ],
            },
            {
              id: 'dl-rnn-bptt-applications',
              title: 'Working of RNN, Training vs Prediction, Activations & Applications',
              tags: ['Working of RNN', 'BPTT', 'Inference', 'tanh', 'Applications'],
              summary:
                'RNN execution pipeline, Training vs Prediction (Inference) flow diagram, Activation Functions in RNN table, and key real-world applications.',
              blocks: [
                {
                  type: 'heading',
                  text: 'Working of RNN',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'RNN Processing Flow',
                  text: '`Input → Forward Propagation → Hidden State Update → Sequence Processing → Shared Weights → Output Generation`',
                },
                {
                  type: 'image',
                  src: '/images/dl/rnn-training-inference.svg',
                  alt: 'What Happens in Training and Prediction phase: Training uses Sentences -> Forward Pass -> Loss -> BPTT -> Update Weights -> Save Weights; Prediction uses Input Words -> Forward Pass Only -> Next Word Probabilities -> Choose Highest -> Predicted Word',
                  title: 'What Happens in Training and Prediction Phase',
                  caption:
                    'Training optimizes weights via BPTT and saves them; Prediction runs forward pass only using saved weights.',
                },
                {
                  type: 'table',
                  title: 'Activation Functions in RNN',
                  headers: ['Layer', 'Activation Function', 'Why Used'],
                  rows: [
                    ['Hidden Layer', '`tanh` (Most Common)', 'Keeps values between $-1$ and $1$; maintains stable memory.'],
                    ['Hidden Layer', '`ReLU`', 'Faster training; reduces vanishing gradients.'],
                    ['Output Layer (Classification)', '`Softmax` (Most Common)', 'Converts scores into probabilities.'],
                    ['Output Layer (Regression)', '`Linear` (Most Common)', 'Predicts continuous values.'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Applications of RNN',
                  items: [
                    'Text generation',
                    'Sentiment analysis',
                    'Translation',
                    'Speech recognition',
                    'Time series forecasting',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dl-lstm',
          title: '6. LSTM',
          description: 'Long Short-Term Memory (LSTM).',
          tags: ['LSTM'],
          concepts: [],
        },
        {
          id: 'dl-gru',
          title: '7. GRU',
          description: 'Gated Recurrent Unit (GRU).',
          tags: ['GRU'],
          concepts: [],
        },
        {
          id: 'dl-bidirectional-rnn',
          title: '8. Bidirectional RNN',
          description: 'Bidirectional RNN.',
          tags: ['Bidirectional RNN'],
          concepts: [],
        },
        {
          id: 'dl-transformers',
          title: '9. Transformers',
          description: 'Transformers.',
          tags: ['Transformers'],
          concepts: [],
        },
        {
          id: 'dl-frameworks',
          title: '10. Deep Learning Frameworks',
          description: 'Deep Learning Frameworks.',
          tags: ['Deep Learning Frameworks'],
          concepts: [],
        },
        {
          id: 'dl-vae',
          title: '11. Variational Autoencoders (VAE)',
          description: 'Variational Autoencoders (VAE).',
          tags: ['VAE'],
          concepts: [],
        },
        {
          id: 'dl-gan',
          title: '12. Generative Adversarial Networks (GAN)',
          description: 'Generative Adversarial Networks (GAN).',
          tags: ['GAN'],
          concepts: [],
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
