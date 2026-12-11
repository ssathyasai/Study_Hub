import { Section } from '../../types/study';

export const aimlDataScienceSection: Section = {
  id: 'aiml-data-science',
  order: 4,
  title: 'AIML and Data Science',
  shortTitle: 'AIML & DS',
  tagline: 'Math foundations, ML algorithms, Deep Learning, NLP & GenAI',
  description:
    'Statistics, Python data stack (NumPy, Pandas, Matplotlib, Seaborn), EDA, feature engineering, ML, Deep Learning, NLP, and GenAI.',
  accentColor: '#a855f7',
  accentSoft: 'rgba(168, 85, 247, 0.14)',
  iconName: 'BrainCircuit',
  suggestedTopics: [
    'Statistics',
    'NumPy',
    'Pandas',
    'Machine Learning',
    'Deep Learning',
    'NLP',
  ],
  topics: [
    {
      id: 'statistics',
      title: '1. Statistics',
      description:
        'Descriptive & inferential statistics, central tendency, dispersion, quartiles/IQR, Z-score, covariance/correlation, skewness/kurtosis, probability distributions, confidence intervals, and hypothesis testing.',
      tags: ['Central Tendency', 'Variability', 'Skewness & Kurtosis', 'Distributions', 'CI', 'Hypothesis Testing'],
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
        {
          id: "stats-hypothesis-testing",
          title: "6. Hypothesis Testing",
          description: "Basics & 7-step hypothesis testing process, Z-Tests, T-Tests, F-Test, One-Way & Two-Way ANOVA, Tukey's HSD, Chi-Square tests, Pearson & Spearman correlation significance tests, and EDA test selection.",
          tags: [
            "Hypothesis Testing",
            "Z-Test",
            "T-Test",
            "F-Test",
            "ANOVA",
            "Tukey HSD",
            "Chi-Square",
            "Correlation Tests",
          ],
          concepts: [
            {
              id: "stats-hyp-overview-process",
              title: "Hypothesis Testing Overview, Basics & Process",
              summary: "Core hypothesis testing terminology, decision rules, steps, and the 7-step Python workflow.",
              difficulty: "Beginner",
              estimatedMinutes: 15,
              tags: ["H0 & H1", "P-value", "Significance Level", "Decision Rule", "7-Step Process"],
              blocks: [
                {
                  type: "heading",
                  text: "What is Hypothesis Testing?",
                },
                {
                  type: "paragraph",
                  text: "Hypothesis Testing is a statistical method used to test a claim or assumption about a population using sample data. It helps determine whether there is sufficient statistical evidence to reject an assumption or claim about a population.",
                },
                {
                  type: "list",
                  title: "Example — Assumption: The average battery life is 10 hours",
                  items: [
                    "Randomly select 50 batteries.",
                    "Measure their battery life.",
                    "Perform a statistical test.",
                    "Decide whether to reject the company's claim.",
                  ],
                },
                {
                  type: "list",
                  title: "How is it helpful in Data Science?",
                  items: [
                    "Feature selection.",
                    "ML model performance comparison.",
                    "Identifying relationships between variables.",
                  ],
                },
                {
                  type: "heading",
                  text: "Basics of Hypothesis",
                },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    "**Null Hypothesis (H₀):** The default assumption that there is no significant difference, effect or relationship.",
                    "**Alternative Hypothesis (H₁):** The claim that a difference, effect or relationship exists.",
                    "**Significance Level (α):** The acceptable probability of rejecting a true null hypothesis. Usually 0.05 (5%).",
                    "**Confidence Level (1 − α):** The confidence level associated with the testing procedure. Usually 95%.",
                    "**Test Statistic:** A numerical value calculated from sample data using a statistical test formula.",
                    "**P-value:** The probability of obtaining a result as extreme as or more extreme than the observed result, assuming H₀ is true.",
                    "**Critical Value:** A threshold used to determine whether to reject H₀.",
                    "**Rejection Region:** The range of test statistic values for which H₀ is rejected.",
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision"],
                  rows: [
                    ["`P-value ≤ α`", "Reject H₀"],
                    ["`P-value > α`", "Fail to reject H₀"],
                  ],
                },
                {
                  type: "list",
                  title: "Steps of Hypothesis Testing",
                  ordered: true,
                  items: [
                    "Define null (H₀) and alternative (H₁) hypotheses.",
                    "Set the significance level (α = 0.05, usually).",
                    "Collect sample data.",
                    "Select a suitable statistical test and check its assumptions.",
                    "Calculate the test statistic.",
                    "Calculate the P-value.",
                    "Compare the P-value with α.",
                    "Reject or fail to reject H₀.",
                    "Draw the final conclusion.",
                  ],
                },
                {
                  type: "heading",
                  text: "Hypothesis Testing Process",
                },
                {
                  type: "paragraph",
                  text: "**Step 1: Identify the problem** — Decide what you want to test using the dataset. Example: Is the average customer spending score different from 50?",
                },
                {
                  type: "list",
                  title: "Step 2: Formulate Hypotheses",
                  items: [
                    "**Null Hypothesis (H₀):** Average spending score = 50.",
                    "**Alternative Hypothesis (H₁):** Average spending score ≠ 50.",
                  ],
                },
                {
                  type: "paragraph",
                  text: "**Step 3: Choose Significance Level (α)** — Select the acceptable risk of Type I error (`alpha = 0.05`).",
                },
                {
                  type: "table",
                  title: "Step 4: Select the Appropriate Test (Based on data type, problem, and assumptions)",
                  headers: ["Requirement", "Test"],
                  rows: [
                    ["Compare a mean with a known value", "Z-Test / One-Sample T-Test"],
                    ["Compare two independent group means", "Independent T-Test"],
                    ["Compare before and after values", "Paired T-Test"],
                    ["Compare multiple group means", "ANOVA"],
                    ["Association between categorical variables", "Chi-Square Test"],
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Step 5 & Step 6: Calculate Test Statistic, P-value, and Make a Decision in Python",
                  code: "# Step 5: Calculate Test Statistic and P-value\nfrom scipy import stats\nt, p = stats.ttest_1samp(df[\"Spending_Score\"], 50)\n\n# Step 6: Make a Decision\nif p <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "Step 7: Draw Conclusion",
                  text: "Suppose p-value = 0.02. Since 0.02 < 0.05, reject H₀. Conclusion: There is sufficient statistical evidence that the average spending score differs from 50.",
                },
                {
                  type: "table",
                  title: "Alpha (α) and Confidence Level*",
                  headers: ["Alpha (α)", "Confidence Level*"],
                  rows: [
                    ["`0.10`", "90%"],
                    ["`0.05`", "95%"],
                    ["`0.01`", "99%"],
                    ["`0.001`", "99.9%"],
                  ],
                },
                {
                  type: "table",
                  title: "Easy Trick to Select Tail",
                  headers: ["Question Keyword", "H₁", "Test"],
                  rows: [
                    ["Less, Below, Decreased", "`<`", "Left-Tailed"],
                    ["Greater, Above, Increased", "`>`", "Right-Tailed"],
                    ["Different, Changed, Not Equal", "`≠`", "Two-Tailed"],
                  ],
                },
              ],
            },
            {
              id: "stats-hyp-z-test",
              title: "Z-Test (One-Sample & Two-Sample)",
              summary: "Parametric hypothesis test when data is normally distributed and population standard deviation (σ) is known.",
              difficulty: "Beginner",
              estimatedMinutes: 15,
              tags: ["Z-Test", "One-Sample Z-Test", "Two-Sample Z-Test", "statsmodels"],
              blocks: [
                {
                  type: "heading",
                  text: "Z-Test",
                },
                {
                  type: "paragraph",
                  text: "**Z-Test is a parametric hypothesis test.** It is used to check if there is a significant difference between a sample mean (or proportion) and a population mean (or another sample mean) when the data follows a normal distribution and the population standard deviation is known.",
                },
                {
                  type: "formula",
                  label: "One-Sample Z-Test",
                  expression: "Z = \\frac{x̅ - μ₀}{σ / \\sqrt{n}}",
                },
                {
                  type: "list",
                  title: "Z-Table Lookup",
                  items: ["**Row:** Integer + first decimal digit.", "**Column:** Second decimal digit."],
                },
                {
                  type: "table",
                  title: "Z-Table Lookup Examples",
                  headers: ["Z-value", "Row", "Column"],
                  rows: [
                    ["`−2.00`", "`−2.0`", "`0.00`"],
                    ["`1.96`", "`1.9`", "`0.06`"],
                    ["`−2.35`", "`−2.3`", "`0.05`"],
                  ],
                },
                {
                  type: "table",
                  title: "P-value Calculation",
                  headers: ["Test", "Formula"],
                  rows: [
                    ["Left-Tailed (`<`)", "Table Value"],
                    ["Right-Tailed (`>`)", "`1 − Table Value`"],
                    ["Two-Tailed (`≠`)", "`2 × (1 − Table Value of |Z|)`"],
                  ],
                },
                {
                  type: "list",
                  title: "Decision Rule (Generally, α = 0.05)",
                  items: ["`P-value ≤ α` → Reject H₀", "`P-value > α` → Fail to reject H₀"],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-one-sample-z-examples.jpg",
                  alt: "One-Sample Z-Test worked examples for left-tailed, right-tailed, and two-tailed tests",
                  title: "One-Sample Z-Test Worked Examples",
                  caption: "Left-tailed (Z = -2.00, P = 0.0228), Right-tailed (Z = 2.50, P = 0.0062), and Two-tailed (Z = 1.50, P = 0.1336).",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Direct Z-Test Function (Using statsmodels when raw sample data is available)",
                  code: "from statsmodels.stats.weightstats import ztest\n\ndata = [97, 95, 98, 96, 99, 94]\n\nz, p = ztest(data, value=100, alternative=\"smaller\")\nprint(\"Z-Test statistic:\", z_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= 0.05:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "table",
                  title: "One-Sample Z-Test Tails in statsmodels",
                  headers: ["Test", "alternative"],
                  rows: [
                    ["Left-Tailed", "`\"smaller\"`"],
                    ["Right-Tailed", "`\"larger\"`"],
                    ["Two-Tailed", "`\"two-sided\"`"],
                  ],
                },
                {
                  type: "heading",
                  text: "Two-Sample Z-Test",
                },
                {
                  type: "paragraph",
                  text: "Two-Sample Z-Test is used to determine whether the means of two independent populations are significantly different.",
                },
                {
                  type: "formula",
                  label: "Two-Sample Z-Test Formula",
                  expression: "Z = \\frac{x̅₁ - x̅₂}{\\sqrt{\\frac{σ₁^{2}}{n₁} + \\frac{σ₂^{2}}{n₂}}}",
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-two-sample-z-examples.jpg",
                  alt: "Two-Sample Z-Test worked examples comparing Company A and Company B salaries",
                  title: "Two-Sample Z-Test Worked Examples",
                  caption: "Left-tailed (Z = -2.00), Right-tailed (Z = 2.50), and Two-tailed (Z = 1.50) salary comparisons.",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Two-Sample Z-Test Python Implementation",
                  code: "from statsmodels.stats.weightstats import ztest\n\nz, p = ztest(a, b, value=0, alternative=\"two-sided\")\n\nprint(\"Z-value:\", z)\nprint(\"P-value:\", p)\n\nif p <= 0.05:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "table",
                  title: "All Three Tails",
                  headers: ["Test", "Parameter"],
                  rows: [
                    ["Left-Tailed", "`alternative=\"smaller\"`"],
                    ["Right-Tailed", "`alternative=\"larger\"`"],
                    ["Two-Tailed", "`alternative=\"two-sided\"`"],
                  ],
                },
              ],
            },
            {
              id: "stats-hyp-t-test",
              title: "T-Test (One-Sample, Independent & Paired)",
              summary: "Compare sample means when population standard deviation or variance is unknown across one-sample, independent, and paired designs.",
              difficulty: "Intermediate",
              estimatedMinutes: 20,
              tags: ["T-Test", "ttest_1samp", "ttest_ind", "ttest_rel", "Welch's T-Test"],
              blocks: [
                {
                  type: "heading",
                  text: "One-Sample T-Test",
                },
                {
                  type: "paragraph",
                  text: "**T-Test:** A statistical test used to check whether the difference between a sample mean and a given mean, or between two group means, is significant when the population standard deviation is unknown.",
                },
                {
                  type: "list",
                  title: "T-Test: T-Table Lookup",
                  items: [
                    "**Row:** Degrees of freedom (`df`).",
                    "**Column:** Significance level (`α`), not calculated t-value.",
                  ],
                },
                {
                  type: "table",
                  title: "Critical t-value Lookup",
                  headers: ["Test", "Column", "Critical t-value"],
                  rows: [
                    ["Left-Tailed", "One-tail α", "`−(Table Value)`"],
                    ["Right-Tailed", "One-tail α", "`+(Table Value)`"],
                    ["Two-Tailed", "Two-tail α", "`±(Table Value)`"],
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Test", "Reject H₀ if"],
                  rows: [
                    ["Left-Tailed", "`t < −(Table Value)`"],
                    ["Right-Tailed", "`t > +(Table Value)`"],
                    ["Two-Tailed", "`|t| > Table Value`"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-one-sample-t-examples.jpg",
                  alt: "One-Sample T-Test worked examples testing student scores against 50 marks",
                  title: "One-Sample T-Test Worked Examples",
                  caption: "Left-tailed (t = -2.00 vs -1.753), Right-tailed (t = 2.50 vs +1.753), and Two-tailed (|t| = 1.50 vs 2.131).",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "One-Sample T-Test Python Code",
                  code: "# SYNTAX: ttest_1samp(a, popmean, alternative=\"two-sided\")\nfrom scipy.stats import ttest_1samp\n\ndata = [42, 45, 48, 46, 44, 47, 49]\nmu = 50\nalpha = 0.05\n\nt_stat, p_val = ttest_1samp(data, mu, alternative=\"less\")\n\nprint(\"T-value:\", t_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "list",
                  title: "All three support the alternative parameter",
                  items: [
                    "`\"less\"` — Left-tailed",
                    "`\"greater\"` — Right-tailed",
                    "`\"two-sided\"` — Two-tailed (default)",
                  ],
                },
                {
                  type: "heading",
                  text: "Independent T-Test",
                },
                {
                  type: "paragraph",
                  text: "It is used to compare the means of two independent groups when the population variances are unknown.",
                },
                {
                  type: "list",
                  title: "Examples",
                  items: [
                    "Male employees vs Female employees (salary).",
                    "Class A students vs Class B students (marks).",
                    "Company A employees vs Company B employees (salary).",
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-independent-t-examples.jpg",
                  alt: "Independent T-Test worked examples comparing Department A and Department B salaries with pooled variance",
                  title: "Independent T-Test Worked Examples",
                  caption: "Pooled-variance two-sample T-test across left-tailed (t = -2.236), right-tailed (t = 2.795), and two-tailed (|t| = 1.118).",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Independent T-Test Python Code",
                  code: "# Syntax: stats.ttest_ind(a, b, equal_var=True, alternative=\"two-sided\")\nfrom scipy import stats\n\na = [42, 45, 48, 46, 44, 47, 49]\nb = [50, 52, 48, 55, 51, 53, 54]\nalpha = 0.05\n\nt_stat, p_val = stats.ttest_ind(a, b)\n\nprint(\"T-value:\", t_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "table",
                  title: "Independent T-Test Parameters",
                  headers: ["Parameter", "Meaning"],
                  rows: [
                    ["`a`", "First sample"],
                    ["`b`", "Second sample"],
                    ["`equal_var=True`", "Student's T-Test (default)"],
                    ["`equal_var=False`", "Welch's T-Test"],
                    [
                      "`alternative`",
                      "`less` → left tailed; `greater` → right tailed; `two-sided` → two tailed",
                    ],
                  ],
                },
                {
                  type: "heading",
                  text: "Paired T-Test",
                },
                {
                  type: "paragraph",
                  text: "Paired T-Test is used to compare the means of two related groups when the population variance of their differences is unknown.",
                },
                {
                  type: "list",
                  title: "Examples of Paired Groups",
                  items: [
                    "Student marks before and after training.",
                    "Patient weight before and after treatment.",
                    "Employee performance before and after training.",
                    "Blood pressure before and after medication.",
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-paired-t-examples.jpg",
                  alt: "Paired T-Test worked examples for marks before and after training",
                  title: "Paired T-Test Worked Examples",
                  caption: "Paired differences d = after - before for left-tailed (t = -2.828), right-tailed (t = 2.828), and two-tailed (|t| = 1.414).",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Paired T-Test Python Code & Three Tails",
                  code: "# Syntax: stats.ttest_rel(a, b, alternative=\"two-sided\")\nfrom scipy import stats\n\nbefore = [40, 45, 48, 42, 50]\nafter = [48, 52, 50, 49, 56]\nalpha = 0.05\n\nt_stat, p_val = stats.ttest_rel(after, before)\n\nprint(\"T-value:\", t_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")\n\n# Three Tails:\n# Left-Tailed (After < Before)\nstats.ttest_rel(after, before, alternative=\"less\")\n\n# Right-Tailed (After > Before)\nstats.ttest_rel(after, before, alternative=\"greater\")\n\n# Two-Tailed (After != Before)\nstats.ttest_rel(after, before, alternative=\"two-sided\")",
                },
              ],
            },
            {
              id: "stats-hyp-f-test",
              title: "F-Test (Variance Comparison)",
              summary: "Compare variances of two independent populations using the F-distribution and SciPy cdf/sf functions.",
              difficulty: "Intermediate",
              estimatedMinutes: 12,
              tags: ["F-Test", "Variance", "df1 & df2", "stats.f"],
              blocks: [
                {
                  type: "heading",
                  text: "F-Test",
                },
                {
                  type: "paragraph",
                  text: "F-Test is used to compare the variances of two independent populations to check whether they are significantly different. **Example:** Comparing the consistency of product weights produced by two machines.",
                },
                {
                  type: "formula",
                  label: "F-Test Formula",
                  expression: "F = \\frac{s₁^{2}}{s₂^{2}}",
                  explanation: "Degrees of freedom: df₁ = n₁ − 1 (numerator), df₂ = n₂ − 1 (denominator).",
                },
                {
                  type: "table",
                  title: "Symbol Meaning",
                  headers: ["Symbol", "Meaning"],
                  rows: [
                    ["`s₁²`", "First sample variance"],
                    ["`s₂²`", "Second sample variance"],
                    ["`n₁, n₂`", "Sample sizes"],
                    ["`df₁`", "Numerator degrees of freedom"],
                    ["`df₂`", "Denominator degrees of freedom"],
                  ],
                },
                {
                  type: "table",
                  title: "Hypotheses",
                  headers: ["Test", "H₀", "H₁"],
                  rows: [
                    ["Left-Tailed", "`σ₁² ≥ σ₂²`", "`σ₁² < σ₂²`"],
                    ["Right-Tailed", "`σ₁² ≤ σ₂²`", "`σ₁² > σ₂²`"],
                    ["Two-Tailed", "`σ₁² = σ₂²`", "`σ₁² ≠ σ₂²`"],
                  ],
                },
                {
                  type: "list",
                  title: "F-Table Checking",
                  items: [
                    "**Row:** Denominator degrees of freedom (`df₂`).",
                    "**Column:** Numerator degrees of freedom (`df₁`).",
                    "**Table selection:** Significance level (`α`), or `α/2` for a two-tailed test.",
                    "**Table value:** Critical F-value.",
                  ],
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "F-Distribution Property",
                  text: "Unlike the T-distribution, the F-distribution is not symmetric and F-values are non-negative.",
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-f-test-examples.jpg",
                  alt: "F-Test worked examples comparing Machine A and Machine B variances",
                  title: "F-Test Worked Examples",
                  caption: "Left-tailed (F = 0.20), Right-tailed (F = 5.00), and Two-tailed (F = 1.50) machine variance comparisons.",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "F-Test Python Code (Using numpy variance and scipy.stats.f)",
                  code: "# SciPy does not provide a direct two-sample variance F-Test function like ttest_ind().\n# We calculate the F-value and use the built-in F-distribution functions.\n# Syntax:\n#   stats.f.cdf(f_stat, df1, df2)\n#   stats.f.sf(f_stat, df1, df2)\n\nimport numpy as np\nfrom scipy import stats\n\na = [10, 12, 14, 16, 18]\nb = [11, 12, 13, 14, 15]\nalpha = 0.05\n\nv1 = np.var(a, ddof=1)\nv2 = np.var(b, ddof=1)\n\nf_stat = v1 / v2\ndf1 = len(a) - 1\ndf2 = len(b) - 1\n\np_val = 2 * min(stats.f.cdf(f_stat, df1, df2),\n                stats.f.sf(f_stat, df1, df2))\n\nprint(\"F-value:\", f_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")\n\n# Three Tails\n# Left-Tailed\np_val = stats.f.cdf(f_stat, df1, df2)\n\n# Right-Tailed\np_val = stats.f.sf(f_stat, df1, df2)\n\n# Two-Tailed\np_val = 2 * min(stats.f.cdf(f_stat, df1, df2),\n                stats.f.sf(f_stat, df1, df2))",
                },
                {
                  type: "table",
                  title: "Parameter Meaning",
                  headers: ["Parameter", "Meaning"],
                  rows: [
                    ["`ddof=1`", "Calculate sample variance"],
                    ["`f_stat`", "Calculated F-value"],
                    ["`df1`", "Numerator degrees of freedom"],
                    ["`df2`", "Denominator degrees of freedom"],
                    ["`cdf()`", "Left-tail probability"],
                    ["`sf()`", "Right-tail probability"],
                  ],
                },
              ],
            },
            {
              id: "stats-hyp-one-way-anova",
              title: "ANOVA & One-Way ANOVA",
              summary: "Compare means of three or more groups using between-group vs within-group variation and stats.f_oneway.",
              difficulty: "Intermediate",
              estimatedMinutes: 18,
              tags: ["ANOVA", "One-Way ANOVA", "SSB", "SSW", "f_oneway"],
              blocks: [
                {
                  type: "heading",
                  text: "ANOVA (Analysis of Variance)",
                },
                {
                  type: "paragraph",
                  text: "ANOVA is used to compare the means of three or more groups to check whether there is a statistically significant difference between them.",
                },
                {
                  type: "list",
                  title: "Examples",
                  items: [
                    "Comparing average marks of three different classes.",
                    "Comparing average salaries across different departments.",
                    "Comparing average Spending Scores across different regions.",
                    "Comparing the performance of different teaching methods.",
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Why ANOVA?",
                  text: "T-Test compares two group means. ANOVA can compare multiple group means in a single test.",
                },
                {
                  type: "list",
                  title: "Working Principle — ANOVA compares two types of variation",
                  items: [
                    "**Between-Group Variation:** Variation between group means.",
                    "**Within-Group Variation:** Variation among observations within each group.",
                  ],
                },
                {
                  type: "paragraph",
                  text: "A large F-value indicates that the differences between group means are large relative to the variation within groups.",
                },
                {
                  type: "list",
                  title: "Hypotheses",
                  items: [
                    "**Null Hypothesis (H₀):** All group means are equal (`H₀: μ₁ = μ₂ = μ₃`).",
                    "**Alternative Hypothesis (H₁):** At least one group mean is different.",
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision"],
                  rows: [
                    ["`P-value ≤ α`", "Reject H₀"],
                    ["`P-value > α`", "Fail to reject H₀"],
                  ],
                },
                {
                  type: "list",
                  title: "Key Points",
                  items: ["ANOVA uses the F-distribution.", "ANOVA is always a **right-tailed** test."],
                },
                {
                  type: "heading",
                  text: "One-Way ANOVA",
                },
                {
                  type: "paragraph",
                  text: "One-Way ANOVA is used to compare the means of three or more independent groups based on a single factor.",
                },
                {
                  type: "table",
                  title: "One-Way ANOVA Examples",
                  headers: ["Independent Factor", "Groups", "Dependent Variable"],
                  rows: [
                    ["Teaching Method", "A, B, C", "Marks"],
                    ["Department", "HR, IT, Sales", "Salary"],
                    ["Region", "North, South, East, West", "Spending Score"],
                    ["Fertilizer Type", "A, B, C", "Plant Growth"],
                  ],
                },
                {
                  type: "list",
                  title: "F-Table Checking (Same as F-Table)",
                  items: [
                    "**Row:** Within-group degrees of freedom (`dfW`).",
                    "**Column:** Between-group degrees of freedom (`dfB`).",
                    "**Table selection:** Significance level (`α`).",
                    "**Table value:** Critical F-value.",
                  ],
                },
                {
                  type: "table",
                  title: "F-Value Decision Rule",
                  headers: ["Condition", "Decision"],
                  rows: [
                    ["`F-value > Critical F-value`", "Reject H₀"],
                    ["`F-value ≤ Critical F-value`", "Fail to reject H₀"],
                  ],
                },
                {
                  type: "heading",
                  text: "Formulas",
                },
                {
                  type: "formula",
                  label: "Grand Mean",
                  expression: "x̅ = \\frac{∑ x_{ij}}{N}",
                },
                {
                  type: "formula",
                  label: "Sum of Squares Between Groups (SSB)",
                  expression: "SSB = ∑_{i=1}^{k} n_{i} (x̅_{i} - x̅)^{2}",
                },
                {
                  type: "formula",
                  label: "Sum of Squares Within Groups (SSW)",
                  expression: "SSW = ∑_{i=1}^{k} ∑_{j=1}^{n_{i}} (x_{ij} - x̅_{i})^{2}",
                },
                {
                  type: "formula",
                  label: "Mean Squares & F-Value",
                  expression: "MSB = \\frac{SSB}{k - 1},   MSW = \\frac{SSW}{N - k},   F = \\frac{MSB}{MSW}",
                  explanation: "Degrees of Freedom: df_B = k − 1 and df_W = N − k.",
                },
                {
                  type: "table",
                  title: "Symbol Meaning",
                  headers: ["Symbol", "Meaning"],
                  rows: [
                    ["`k`", "Number of groups"],
                    ["`N`", "Total number of observations"],
                    ["`nᵢ`", "Number of observations in group i"],
                    ["`x̅ᵢ`", "Individual group mean"],
                    ["`x̅`", "Grand mean"],
                    ["`xᵢⱼ`", "Individual observation"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-one-way-anova-examples.jpg",
                  alt: "One-Way ANOVA worked examples showing significant and non-significant F-test results",
                  title: "One-Way ANOVA Worked Examples",
                  caption: "Left: Significant difference between 3 teaching methods (F = 27 > 5.143). Right: Insufficient evidence across 3 classes (F = 3 < 5.143).",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "One-Way ANOVA Python Code & Output",
                  code: "# SYNTAX: stats.f_oneway(group1, group2, group3, ...)\nfrom scipy import stats\n\na = [2, 3, 4]\nb = [5, 6, 7]\nc = [8, 9, 10]\nalpha = 0.05\n\nf_stat, p_val = stats.f_oneway(a, b, c)\n\nprint(\"F-value:\", f_stat)\nprint(\"P-value:\", p_val)\n\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")\n\n# Output:\n# F-value: 27.0\n# P-value: 0.001\n# Reject H0",
                },
              ],
            },
            {
              id: "stats-hyp-two-way-anova",
              title: "Two-Way ANOVA",
              summary: "Compare group means based on two independent factors and test whether an interaction exists between them.",
              difficulty: "Intermediate",
              estimatedMinutes: 15,
              tags: ["Two-Way ANOVA", "Interaction Effect", "Main Effects", "Degrees of Freedom"],
              blocks: [
                {
                  type: "heading",
                  text: "Two-Way ANOVA",
                },
                {
                  type: "paragraph",
                  text: "Two-Way ANOVA is used to compare group means based on two independent factors and to determine whether there is an interaction between them.",
                },
                {
                  type: "table",
                  title: "1. Examples",
                  headers: ["Factor 1", "Factor 2", "Dependent Variable"],
                  rows: [
                    ["Teaching Method", "Gender", "Marks"],
                    ["Department", "Experience Level", "Salary"],
                    ["Region", "Gender", "Spending Score"],
                    ["Fertilizer Type", "Water Level", "Plant Growth"],
                  ],
                },
                {
                  type: "heading",
                  text: "Working Principle",
                },
                {
                  type: "paragraph",
                  text: "Consider the effect of **Teaching Method** and **Gender** on **Marks**.",
                },
                {
                  type: "table",
                  title: "Sample Data: Teaching Method vs Gender",
                  headers: ["Teaching Method", "Male", "Female"],
                  rows: [
                    ["Method A", "60, 65, 70", "65, 70, 75"],
                    ["Method B", "70, 75, 80", "75, 80, 85"],
                    ["Method C", "80, 85, 90", "85, 90, 95"],
                  ],
                },
                {
                  type: "list",
                  title: "Two-Way ANOVA checks three effects",
                  items: [
                    "**Factor A:** Does teaching method affect marks?",
                    "**Factor B:** Does gender affect marks?",
                    "**Interaction (A × B):** Does the effect of teaching method on marks depend on gender?",
                  ],
                },
                {
                  type: "table",
                  title: "Hypotheses (Each effect has a separate F-value and p-value)",
                  headers: ["Effect", "H₀", "H₁"],
                  rows: [
                    ["Factor A", "No significant effect", "Significant effect"],
                    ["Factor B", "No significant effect", "Significant effect"],
                    ["Interaction", "No interaction", "Interaction exists"],
                  ],
                },
                {
                  type: "heading",
                  text: "Formulas",
                },
                {
                  type: "formula",
                  label: "F-values for Factor A, Factor B, and Interaction",
                  expression: "F_{A} = \\frac{MS_{A}}{MS_{E}},   F_{B} = \\frac{MS_{B}}{MS_{E}},   F_{AB} = \\frac{MS_{AB}}{MS_{E}}",
                },
                {
                  type: "table",
                  title: "Degrees of Freedom (Balanced Two-Way ANOVA with replication)",
                  headers: ["Source", "Degrees of Freedom"],
                  rows: [
                    ["Factor A", "`a − 1`"],
                    ["Factor B", "`b − 1`"],
                    ["Interaction (A × B)", "`(a − 1)(b − 1)`"],
                    ["Error", "`N − ab`"],
                    ["Total", "`N − 1`"],
                  ],
                },
                {
                  type: "list",
                  title: "Where",
                  items: [
                    "`a` = Number of levels in Factor A.",
                    "`b` = Number of levels in Factor B.",
                    "`N` = Total number of observations.",
                  ],
                },
                {
                  type: "table",
                  title: "F-Table Checking (Table selection: α = 0.05)",
                  headers: ["Effect", "df₁ (Column)", "df₂ (Row)"],
                  rows: [
                    ["Factor A", "`a − 1`", "`N − ab`"],
                    ["Factor B", "`b − 1`", "`N − ab`"],
                    ["Interaction", "`(a − 1)(b − 1)`", "`N − ab`"],
                  ],
                },
                {
                  type: "list",
                  title: "Decision Rule",
                  items: [
                    "`F-value > Critical F-value` → Reject H₀.",
                    "`F-value ≤ Critical F-value` → Fail to reject H₀.",
                  ],
                },
                {
                  type: "table",
                  title: "One-Way vs Two-Way ANOVA",
                  headers: ["Feature", "One-Way", "Two-Way"],
                  rows: [
                    ["Independent factors", "One", "Two"],
                    ["Dependent variable", "One", "One"],
                    ["Interaction effect", "No", "Yes"],
                    ["F-values", "One", "Three (with interaction)"],
                    ["Distribution", "F-distribution", "F-distribution"],
                    ["Tail", "Right-tailed", "Right-tailed"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-two-way-anova-example.jpg",
                  alt: "Two-Way ANOVA complete worked example for Teaching Method and Gender",
                  title: "Two-Way ANOVA – Worked Example",
                  caption: "Step-by-step calculation of means, SSA, SSB, SS_AB, SSE, degrees of freedom, ANOVA table, and conclusion.",
                },
              ],
            },
            {
              id: "stats-hyp-tukey-hsd",
              title: "Tukey's HSD Test",
              summary: "Post-hoc pairwise test after ANOVA to find which specific group means differ significantly.",
              difficulty: "Intermediate",
              estimatedMinutes: 12,
              tags: ["Tukey HSD", "Post-Hoc", "Pairwise Comparison", "Studentized Range"],
              blocks: [
                {
                  type: "heading",
                  text: "Tukey's HSD Test",
                },
                {
                  type: "paragraph",
                  text: "Tukey's HSD Test is used to identify which specific group means are significantly different after ANOVA. **HSD: Honestly Significant Difference.** Suppose we have three groups: A, B and C.",
                },
                {
                  type: "table",
                  title: "ANOVA vs Tukey HSD",
                  headers: ["Test", "Purpose"],
                  rows: [
                    ["ANOVA", "Checks whether at least one group mean is different"],
                    ["Tukey HSD", "Identifies which specific group means are different"],
                  ],
                },
                {
                  type: "list",
                  title: "Tukey's HSD performs pairwise comparisons",
                  items: ["Group A vs Group B", "Group A vs Group C", "Group B vs Group C"],
                },
                {
                  type: "list",
                  title: "Hypotheses (For each pair of groups)",
                  items: [
                    "**H₀:** Both group means are equal (`H₀: μᵢ = μⱼ`).",
                    "**H₁:** Both group means are different (`H₁: μᵢ ≠ μⱼ`).",
                  ],
                },
                {
                  type: "formula",
                  label: "Tukey's HSD Formula (For groups with equal sample sizes)",
                  expression: "HSD = q_{critical} \\sqrt{\\frac{MSW}{n}}",
                },
                {
                  type: "table",
                  title: "Symbol Meaning",
                  headers: ["Symbol", "Meaning"],
                  rows: [
                    ["`q`", "Critical value from Studentized Range Table"],
                    ["`MSW`", "Mean Square Within Groups (from ANOVA)"],
                    ["`n`", "Number of observations per group"],
                  ],
                },
                {
                  type: "list",
                  title: "Q-Table Checking",
                  items: [
                    "**Row:** Within-group degrees of freedom (`N − k`).",
                    "**Column:** Number of groups (`k`).",
                    "**Table selection:** `α (0.05)`.",
                    "**Table value:** Critical q-value.",
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision"],
                  rows: [
                    ["`Mean Difference > HSD`", "Reject H₀"],
                    ["`Mean Difference ≤ HSD`", "Fail to reject H₀"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-tukey-hsd-example.jpg",
                  alt: "Tukey's HSD Test worked example comparing groups A, B, and C",
                  title: "Tukey's HSD Test – Worked Example",
                  caption: "Group means, ANOVA check (F = 27.000), HSD = 2.505, and pairwise conclusions for A vs B, A vs C, and B vs C.",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Tukey's HSD Test – Python Code (Syntax & Example)",
                  code: "# Syntax:\nfrom scipy import stats\nresult = stats.tukey_hsd(group1, group2, group3)\n\n# Example:\na = [2, 3, 4]\nb = [5, 6, 7]\nc = [8, 9, 10]\nalpha = 0.05\n\n# One-Way ANOVA\nf_stat, p_val = stats.f_oneway(a, b, c)\n\n# Tukey HSD Test\nif p_val <= alpha:\n    result = stats.tukey_hsd(a, b, c)\n    print(result)\nelse:\n    print(\"No significant difference in ANOVA\")",
                },
                {
                  type: "table",
                  title: "OUTPUT",
                  headers: ["Comparison", "Mean Difference", "P-value"],
                  rows: [
                    ["A vs B", "`-3.0`", "`0.023`"],
                    ["A vs C", "`-6.0`", "`0.001`"],
                    ["B vs C", "`-3.0`", "`0.023`"],
                  ],
                },
                {
                  type: "list",
                  title: "Interpretation",
                  items: [
                    "**p-value ≤ α:** Reject H₀ → Significant difference between group means.",
                    "**p-value > α:** Fail to reject H₀ → No statistically significant difference between group means.",
                  ],
                },
                {
                  type: "table",
                  title: "Pairwise Decisions",
                  headers: ["Comparison", "Decision", "Interpretation"],
                  rows: [
                    ["A vs B", "Reject H₀", "Significant difference"],
                    ["A vs C", "Reject H₀", "Significant difference"],
                    ["B vs C", "Reject H₀", "Significant difference"],
                  ],
                },
              ],
            },
            {
              id: "stats-hyp-chi-square",
              title: "Chi-Square Tests (Independence & Goodness of Fit)",
              summary: "Check association between categorical variables or compare observed counts against expected frequencies.",
              difficulty: "Intermediate",
              estimatedMinutes: 20,
              tags: ["Chi-Square", "Independence", "Goodness of Fit", "chi2_contingency", "chisquare"],
              blocks: [
                {
                  type: "heading",
                  text: "Chi-Square Test (χ² Test)",
                },
                {
                  type: "paragraph",
                  text: "Chi-Square Test is used to check whether categorical variables are associated or whether observed frequencies differ significantly from expected frequencies.",
                },
                {
                  type: "table",
                  title: "Chi-Square Test of Independence — Dataset 1: Gender vs Product Preference",
                  headers: ["Gender", "Mobile", "Laptop", "Tablet", "Total"],
                  rows: [
                    ["Male", "40", "30", "10", "80"],
                    ["Female", "20", "30", "30", "80"],
                    ["Total", "60", "60", "40", "160"],
                  ],
                },
                {
                  type: "table",
                  title: "Chi-Square Goodness of Fit — Dataset 1: Customer Preference",
                  headers: ["Colour", "Observed", "Expected"],
                  rows: [
                    ["Red", "40", "25"],
                    ["Blue", "30", "25"],
                    ["Green", "20", "25"],
                    ["Black", "10", "25"],
                    ["Total", "100", "100"],
                  ],
                },
                {
                  type: "table",
                  title: "Types of Chi-Square Tests",
                  headers: ["Test", "Purpose", "Example"],
                  rows: [
                    [
                      "Independence",
                      "Checks association between two categorical variables",
                      "Gender and product preference",
                    ],
                    [
                      "Goodness of Fit",
                      "Compares observed and expected frequencies",
                      "Checking whether a die is fair",
                    ],
                  ],
                },
                {
                  type: "list",
                  title: "Working Principle — Chi-Square compares two types of frequencies",
                  items: [
                    "**Observed Frequency (O):** Actual count collected from data.",
                    "**Expected Frequency (E):** Expected count assuming H₀ is true.",
                  ],
                },
                {
                  type: "table",
                  title: "Observed vs Expected Example",
                  headers: ["Category", "Observed", "Expected"],
                  rows: [
                    ["A", "30", "25"],
                    ["B", "20", "25"],
                    ["C", "35", "25"],
                    ["D", "15", "25"],
                  ],
                },
                {
                  type: "paragraph",
                  text: "A larger difference between observed and expected frequencies generally produces a larger Chi-Square value.",
                },
                {
                  type: "formula",
                  label: "Chi-Square Formula",
                  expression: "χ^{2} = ∑ \\frac{(O - E)^{2}}{E}",
                  explanation: "O = Observed frequency, E = Expected frequency, χ² = Chi-Square statistic.",
                },
                {
                  type: "list",
                  title: "Degrees of Freedom & Table Checking",
                  items: [
                    "**Test of Independence:** `df = (r − 1)(c − 1)` (where r = number of rows, c = number of columns).",
                    "**Goodness of Fit:** `df = k − 1` (where k = number of categories; assumes no distribution parameters are estimated from the data).",
                    "**Chi-Square Table Checking:** Row = Degrees of freedom (`df`), Column = Significance level (`α`), Table value = Critical Chi-Square value.",
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision"],
                  rows: [
                    ["`χ² > Critical χ²`", "Reject H₀"],
                    ["`χ² ≤ Critical χ²`", "Fail to reject H₀"],
                    ["`p-value ≤ α`", "Reject H₀"],
                    ["`p-value > α`", "Fail to reject H₀"],
                  ],
                },
                {
                  type: "heading",
                  text: "Chi-Square Test of Independence",
                },
                {
                  type: "paragraph",
                  text: "Chi-Square Test of Independence is used to check whether two categorical variables are significantly associated or independent.",
                },
                {
                  type: "table",
                  title: "Examples",
                  headers: ["Variable 1", "Variable 2"],
                  rows: [
                    ["Gender", "Product Preference"],
                    ["Education", "Employment Status"],
                    ["Region", "Payment Method"],
                    ["Smoking", "Disease Status"],
                    ["Department", "Job Satisfaction"],
                  ],
                },
                {
                  type: "list",
                  title: "Hypotheses",
                  items: [
                    "**H₀:** Both categorical variables are independent (no association).",
                    "**H₁:** Both categorical variables are dependent (association exists).",
                  ],
                },
                {
                  type: "formula",
                  label: "Expected Frequency & Chi-Square Statistic",
                  expression: "E = \\frac{Row Total × Column Total}{Grand Total},   χ^{2} = ∑ \\frac{(O - E)^{2}}{E}",
                  explanation: "Degrees of Freedom: df = (r − 1)(c − 1), where O = Observed frequency, E = Expected frequency, r = rows, c = columns.",
                },
                {
                  type: "list",
                  title: "Chi-Square Table Checking",
                  items: [
                    "**Row:** `df = (r − 1)(c − 1)`.",
                    "**Column:** `α = 0.05` (right-tail probability).",
                    "**Table value:** Critical `χ²` value.",
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision", "Interpretation"],
                  rows: [
                    ["`χ² > Critical χ²`", "Reject H₀", "Association exists"],
                    ["`χ² ≤ Critical χ²`", "Fail to reject H₀", "Insufficient evidence of association"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-chi-square-independence-example.jpg",
                  alt: "Chi-Square Test of Independence worked example for gender and product preference",
                  title: "Chi-Square Test of Independence — Worked Example",
                  caption: "Expected frequencies calculation, χ² = 16.667 > 5.991 at α = 0.05 (df = 2) leading to rejecting H₀.",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Chi-Square Test of Independence — Python Syntax & Dataset Example",
                  code: "# Python Syntax\nfrom scipy import stats\nchi2, p_val, df, exp = stats.chi2_contingency(table)\n\n# Python Code Using Dataset (Gender and Region columns)\nimport pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"customers.csv\")\n\n# Create contingency table\ntable = pd.crosstab(df['Gender'], df['Region'])\n\n# Chi-Square Test\nchi2, p_val, dof, exp = stats.chi2_contingency(table)\n\nprint(\"Chi-Square:\", chi2)\nprint(\"P-value:\", p_val)\nprint(\"Degrees of Freedom:\", dof)\n\nalpha = 0.05\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "table",
                  title: "Interpretation",
                  headers: ["Condition", "Decision", "Interpretation"],
                  rows: [
                    ["`p-value ≤ 0.05`", "Reject H₀", "Gender and Region are significantly associated"],
                    ["`p-value > 0.05`", "Fail to reject H₀", "Insufficient evidence of association"],
                  ],
                },
                {
                  type: "heading",
                  text: "Chi-Square Goodness of Fit Test",
                },
                {
                  type: "paragraph",
                  text: "Chi-Square Goodness of Fit Test is used to check whether observed frequencies match the expected frequencies of a categorical variable.",
                },
                {
                  type: "table",
                  title: "Example Datasets",
                  headers: ["Dataset", "Purpose"],
                  rows: [
                    ["Dice Rolling", "Check whether a die is fair"],
                    ["Coin Tossing", "Check whether heads and tails are equally likely"],
                    ["Product Preference", "Check whether all products are equally preferred"],
                    ["Customer Arrival", "Check whether customers arrive equally across weekdays"],
                  ],
                },
                {
                  type: "list",
                  title: "Hypotheses",
                  items: [
                    "**H₀:** Observed frequencies follow the expected distribution.",
                    "**H₁:** Observed frequencies do not follow the expected distribution.",
                  ],
                },
                {
                  type: "formula",
                  label: "Goodness of Fit Formulas",
                  expression: "E_{i} = N × P_{i},   E = \\frac{N}{k} (equal probabilities),   χ^{2} = ∑ \\frac{(O - E)^{2}}{E}",
                  explanation: "Degrees of Freedom: df = k − 1, where N = total observations, k = number of categories, Pᵢ = expected probability.",
                },
                {
                  type: "list",
                  title: "Chi-Square Table Checking",
                  items: [
                    "**Row:** `df = k − 1`.",
                    "**Column:** `α = 0.05`.",
                    "**Table value:** Critical `χ²` value.",
                    "**Tail:** Right-tailed.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Chi-Square Goodness of Fit — Python Syntax & Dataset Example",
                  code: "# Python Syntax\nfrom scipy import stats\nchi2, p_val = stats.chisquare(f_obs, f_exp)\n\n# Python Code Using Dataset (Product column)\nimport pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"customers.csv\")\n\n# Observed frequencies\nobs = df['Product'].value_counts()\n\n# Expected frequencies (equal preference)\nexp = [obs.sum() / len(obs)] * len(obs)\n\n# Goodness of Fit Test\nchi2, p_val = stats.chisquare(obs, exp)\n\nprint(\"Chi-Square:\", chi2)\nprint(\"P-value:\", p_val)\n\nalpha = 0.05\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")",
                },
                {
                  type: "table",
                  title: "Interpretation",
                  headers: ["Condition", "Decision", "Interpretation"],
                  rows: [
                    [
                      "`p-value ≤ 0.05`",
                      "Reject H₀",
                      "Product preferences differ significantly from equal preference",
                    ],
                    ["`p-value > 0.05`", "Fail to reject H₀", "Insufficient evidence of unequal preference"],
                  ],
                },
                {
                  type: "table",
                  title: "Independence vs Goodness of Fit",
                  headers: ["Feature", "Independence", "Goodness of Fit"],
                  rows: [
                    ["Categorical variables", "Two", "One"],
                    ["Purpose", "Checks association", "Checks distribution"],
                  ],
                },
              ],
            },
            {
              id: "stats-hyp-correlation-eda",
              title: "Correlation Significance Tests & EDA Selection",
              summary: "Pearson & Spearman correlation significance tests with formulas, Python code, worked examples, and real-world EDA test selection.",
              difficulty: "Intermediate",
              estimatedMinutes: 20,
              tags: ["Pearson", "Spearman", "pearsonr", "spearmanr", "EDA Test Selection"],
              blocks: [
                {
                  type: "heading",
                  text: "Correlation Significance Tests",
                },
                {
                  type: "paragraph",
                  text: "Correlation Significance Tests are used to check whether the correlation between two variables is statistically significant. The correlation coefficient ranges from `−1` to `+1`.",
                },
                {
                  type: "table",
                  title: "Correlation Coefficient Guidelines (General guidelines, not fixed statistical rules)",
                  headers: ["Coefficient", "Interpretation"],
                  rows: [
                    ["`+1`", "Perfect positive correlation"],
                    ["`0.7 to 0.99`", "Strong positive correlation"],
                    ["`0.3 to 0.69`", "Moderate positive correlation"],
                    ["`0.01 to 0.29`", "Weak positive correlation"],
                    ["`0`", "No measured correlation"],
                    ["`−0.01 to −0.29`", "Weak negative correlation"],
                    ["`−0.3 to −0.69`", "Moderate negative correlation"],
                    ["`−0.7 to −0.99`", "Strong negative correlation"],
                    ["`−1`", "Perfect negative correlation"],
                  ],
                },
                {
                  type: "table",
                  title: "Hypotheses (Null Hypothesis H₀: Population correlation is zero, ρ = 0)",
                  headers: ["Tail", "Alternative Hypothesis"],
                  rows: [
                    ["Left-tailed", "`ρ < 0`"],
                    ["Right-tailed", "`ρ > 0`"],
                    ["Two-tailed", "`ρ ≠ 0`"],
                  ],
                },
                {
                  type: "table",
                  title: "Decision Rule",
                  headers: ["Condition", "Decision", "Interpretation"],
                  rows: [
                    ["`p-value ≤ α`", "Reject H₀", "Statistically significant correlation"],
                    ["`p-value > α`", "Fail to reject H₀", "Insufficient evidence of correlation"],
                  ],
                },
                {
                  type: "table",
                  title: "Example Datasets & Suitable Test",
                  headers: ["Variable 1", "Variable 2", "Suitable Test"],
                  rows: [
                    ["Experience", "Salary", "Pearson"],
                    ["Height", "Weight", "Pearson"],
                    ["Study Hours", "Marks", "Pearson"],
                    ["Student Rank", "Interview Rank", "Spearman"],
                    ["Satisfaction Rating", "Service Rating", "Spearman"],
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Python Functions",
                  code: "from scipy import stats\n\n# Pearson Correlation\nr, p_val = stats.pearsonr(x, y)\n\n# Spearman Correlation\nr, p_val = stats.spearmanr(x, y)",
                },
                {
                  type: "table",
                  title: "Correlation vs Correlation Significance",
                  headers: ["Correlation Coefficient", "P-value"],
                  rows: [
                    ["Measures strength and direction", "Measures statistical significance"],
                    ["Ranges from −1 to +1", "Ranges from 0 to 1"],
                    ["Indicates how variables are related", "Indicates evidence against zero correlation"],
                  ],
                },
                {
                  type: "heading",
                  text: "Pearson Correlation Significance Test",
                },
                {
                  type: "paragraph",
                  text: "Pearson Correlation Test is used to measure the strength, direction and statistical significance of the linear relationship between two numerical variables.",
                },
                {
                  type: "table",
                  title: "Example Datasets",
                  headers: ["Variable 1", "Variable 2"],
                  rows: [
                    ["Experience", "Salary"],
                    ["Study Hours", "Marks"],
                    ["Height", "Weight"],
                    ["Advertising Cost", "Sales"],
                    ["Annual Income", "Spending Score"],
                  ],
                },
                {
                  type: "table",
                  title: "Hypotheses (H₀: No linear correlation; H₁: Linear correlation exists)",
                  headers: ["Tail", "H₀", "H₁"],
                  rows: [
                    ["Left-tailed", "`ρ ≥ 0`", "`ρ < 0`"],
                    ["Right-tailed", "`ρ ≤ 0`", "`ρ > 0`"],
                    ["Two-tailed", "`ρ = 0`", "`ρ ≠ 0`"],
                  ],
                },
                {
                  type: "formula",
                  label: "Pearson Correlation Coefficient & T-Statistic",
                  expression: "r = \\frac{∑(x_{i} - x̅)(y_{i} - y̅)}{\\sqrt{∑(x_{i} - x̅)^{2} ∑(y_{i} - y̅)^{2}}},   t = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^{2}}}",
                  explanation: "Degrees of Freedom: df = n − 2, where r = correlation coefficient and n = number of paired observations.",
                },
                {
                  type: "list",
                  title: "T-Table Checking",
                  items: [
                    "**Row:** `df = n − 2`.",
                    "**Column:** `α` for one-tailed or `α/2` for two-tailed (in a one-tail table).",
                    "**Table value:** Critical T-value.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Pearson Correlation — Python Syntax, Code & Three Tails",
                  code: "# Python Syntax\nfrom scipy import stats\nr, p_val = stats.pearsonr(x, y)\n\n# Python Code\nimport pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"customers.csv\")\n\nx = df['Annual_Income']\ny = df['Spending_Score']\n\nr, p_val = stats.pearsonr(x, y)\n\nprint(\"Correlation:\", r)\nprint(\"P-value:\", p_val)\n\nalpha = 0.05\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")\n\n# Three Tails:\n# Left-tailed\nr, p_val = stats.pearsonr(x, y, alternative=\"less\")\n# Right-tailed\nr, p_val = stats.pearsonr(x, y, alternative=\"greater\")\n# Two-tailed\nr, p_val = stats.pearsonr(x, y, alternative=\"two-sided\")",
                },
                {
                  type: "table",
                  title: "Interpretation",
                  headers: ["Condition", "Interpretation"],
                  rows: [
                    ["`r > 0`", "Positive linear correlation"],
                    ["`r < 0`", "Negative linear correlation"],
                    ["`r = 0`", "No linear correlation"],
                    ["`p-value ≤ 0.05`", "Statistically significant correlation"],
                    ["`p-value > 0.05`", "Insufficient evidence of correlation"],
                  ],
                },
                {
                  type: "table",
                  title: "Example Output",
                  headers: ["Correlation (r)", "P-value", "Interpretation"],
                  rows: [
                    ["`0.85`", "`0.001`", "Strong positive, significant"],
                    ["`−0.82`", "`0.002`", "Strong negative, significant"],
                    ["`0.15`", "`0.420`", "Weak positive, not significant"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-pearson-correlation-example.jpg",
                  alt: "Pearson Correlation Significance Test numerical worked example",
                  title: "Pearson Correlation Significance Test — Numerical Example",
                  caption: "Calculation of r = 0.7746 and t = 2.1213 (< 3.182) failing to reject H₀ at α = 0.05.",
                },
                {
                  type: "heading",
                  text: "Spearman Rank Correlation Significance Test",
                },
                {
                  type: "paragraph",
                  text: "Spearman Correlation Test is used to measure the strength, direction and statistical significance of the monotonic relationship between two variables using ranks.",
                },
                {
                  type: "table",
                  title: "Example Datasets",
                  headers: ["Variable 1", "Variable 2"],
                  rows: [
                    ["Student Rank", "Interview Rank"],
                    ["Customer Rating", "Satisfaction Rating"],
                    ["Experience", "Performance Rating"],
                    ["Product Price", "Demand"],
                    ["Study Hours", "Marks"],
                  ],
                },
                {
                  type: "table",
                  title: "Hypotheses",
                  headers: ["Tail", "H₀", "H₁"],
                  rows: [
                    ["Left-tailed", "`ρₛ ≥ 0`", "`ρₛ < 0`"],
                    ["Right-tailed", "`ρₛ ≤ 0`", "`ρₛ > 0`"],
                    ["Two-tailed", "`ρₛ = 0`", "`ρₛ ≠ 0`"],
                  ],
                },
                {
                  type: "formula",
                  label: "Spearman Correlation Coefficient & Approximate T-Statistic",
                  expression: "r_{s} = 1 - \\frac{6 ∑ d_{i}^{2}}{n(n^{2} - 1)},   t = \\frac{r_{s}\\sqrt{n - 2}}{\\sqrt{1 - r_{s}^{2}}}",
                  explanation: "Without tied ranks: dᵢ = R_xi − R_yi, Degrees of Freedom: df = n − 2.",
                },
                {
                  type: "table",
                  title: "Symbol Meaning",
                  headers: ["Symbol", "Meaning"],
                  rows: [
                    ["`rₛ`", "Spearman correlation coefficient"],
                    ["`Rₓ`", "Rank of X"],
                    ["`Rᵧ`", "Rank of Y"],
                    ["`dᵢ`", "Difference between ranks"],
                    ["`n`", "Number of paired observations"],
                  ],
                },
                {
                  type: "list",
                  title: "T-Table Checking (Approximate Method)",
                  items: [
                    "**Row:** `df = n − 2`.",
                    "**Column:** `α` for one-tailed or `α/2` for two-tailed.",
                    "**Table value:** Critical T-value.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Spearman Rank Correlation — Python Syntax, Code & Three Tails",
                  code: "# Python Syntax\nfrom scipy import stats\nr, p_val = stats.spearmanr(x, y)\n\n# Python Code Using Dataset\nimport pandas as pd\nfrom scipy import stats\n\ndf = pd.read_csv(\"customers.csv\")\n\nx = df['Annual_Income']\ny = df['Spending_Score']\n\nr, p_val = stats.spearmanr(x, y)\n\nprint(\"Correlation:\", r)\nprint(\"P-value:\", p_val)\n\nalpha = 0.05\nif p_val <= alpha:\n    print(\"Reject H0\")\nelse:\n    print(\"Fail to reject H0\")\n\n# Three Tails:\n# Left-tailed\nr, p_val = stats.spearmanr(x, y, alternative=\"less\")\n# Right-tailed\nr, p_val = stats.spearmanr(x, y, alternative=\"greater\")\n# Two-tailed\nr, p_val = stats.spearmanr(x, y, alternative=\"two-sided\")",
                },
                {
                  type: "table",
                  title: "Interpretation",
                  headers: ["Condition", "Interpretation"],
                  rows: [
                    ["`r > 0`", "Positive monotonic correlation"],
                    ["`r < 0`", "Negative monotonic correlation"],
                    ["`r = 0`", "No measured rank correlation"],
                    ["`p-value ≤ 0.05`", "Statistically significant correlation"],
                    ["`p-value > 0.05`", "Insufficient evidence of correlation"],
                  ],
                },
                {
                  type: "table",
                  title: "Pearson vs Spearman",
                  headers: ["Feature", "Pearson", "Spearman"],
                  rows: [
                    ["Relationship", "Linear", "Monotonic"],
                    ["Calculation", "Actual values", "Ranks"],
                    ["Data type", "Numerical", "Numerical or ordinal"],
                    ["Outlier sensitivity", "High", "Generally lower"],
                    ["Test type", "Parametric", "Non-parametric"],
                    ["Python", "`pearsonr()`", "`spearmanr()`"],
                  ],
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-spearman-correlation-examples.jpg",
                  alt: "Spearman Rank Correlation left-tailed, right-tailed, and two-tailed worked examples",
                  title: "Spearman Rank Correlation — Worked Examples",
                  caption: "1. Left-Tailed (r_s = -0.9), 2. Right-Tailed (r_s = 0.9), and 3. Two-Tailed (r_s = 0.5) rank correlation examples.",
                },
                {
                  type: "heading",
                  text: "Hypothesis Testing in Real-World EDA",
                },
                {
                  type: "paragraph",
                  text: "In real-world EDA, hypothesis testing is used to determine whether the differences, patterns and relationships observed in a dataset are statistically significant or could be due to random variation. Using these results, we can make better decisions in **feature selection, feature engineering, business analysis and model building.**",
                },
                {
                  type: "image",
                  src: "/images/statistics/hyp-eda-test-selection.png",
                  alt: "How to Select a Test in EDA flowchart mapping Bivariate Analysis variable types to statistical tests",
                  title: "How to Select a Test in EDA",
                  caption: "Bivariate Analysis decision guide: Numerical vs Numerical (Pearson, Spearman), Categorical vs Numerical (Z-Test, T-Test, ANOVA, Tukey HSD), and Categorical vs Categorical (Chi-Square Independence).",
                },
                {
                  type: "list",
                  title: "Based on these results, we can",
                  items: [
                    "**Feature Selection:** Identify potentially useful features.",
                    "**Feature Engineering:** Identify useful feature combinations.",
                    "**Decision Making:** Make evidence-based business decisions.",
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "In Machine Learning",
                  text: "We use these tests to identify potentially relevant features for predicting the target variable and then validate them using model performance.",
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
            'Supervised algorithm for continuous targets: y = mx + c intuition, assumptions, MSE cost & Gradient Descent derivation, and Normal Equation.',
          tags: ['Linear Regression', 'Gradient Descent', 'Normal Equation', 'MSE'],
          concepts: [
            {
              id: 'ml-lr-overview',
              title: 'Overview, Working, Example & Assumptions',
              summary:
                'Best-fit straight line y = mx + c for predicting continuous numeric outputs, training workflow, house price example, applications, and core assumptions.',
              tags: ['Overview', 'Working', 'Assumptions', 'Applications'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Linear Regression?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Linear Regression** is a supervised learning algorithm used to predict a **continuous numerical output** by finding the best-fit straight line that describes the relationship between the input (independent variable) and output (dependent variable).',
                },
                {
                  type: 'formula',
                  label: 'Simple Linear Regression Equation',
                  expression: 'y = mx + c',
                },
                {
                  type: 'list',
                  title: 'Equation Terms (Where)',
                  items: [
                    '**y:** Predicted output (dependent variable)',
                    '**x:** Input feature (independent variable)',
                    '**m:** Slope (weight)',
                    '**c:** Intercept (bias)',
                  ],
                },
                {
                  type: 'heading',
                  text: 'How Linear Regression Works',
                },
                {
                  type: 'image',
                  src: '/images/ml/linear-regression-flow.svg',
                  alt: 'How Linear Regression Works',
                  title: 'How Linear Regression Works',
                  caption: 'Training data (x, y) is fed into the Linear Regression algorithm to fit the best straight line, learn slope m and intercept c, and predict y_new for x_new.',
                },
                {
                  type: 'heading',
                  text: 'Training Process',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Collect training data `(X, y)`.',
                    'Choose a linear model: `y = mx + c`.',
                    'Find the best values of `m` and `c` that minimize the error between actual and predicted values.',
                    'Use the trained model to predict new values.',
                    'Evaluate the model using metrics like **MSE**, **MAE**, and **R² Score**.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Goal of Linear Regression',
                  text: 'Minimize the error between **predicted values** and **actual values**.',
                },
                {
                  type: 'heading',
                  text: 'Worked Example (House Size vs Price)',
                },
                {
                  type: 'table',
                  title: 'Training Data',
                  headers: ['Size (X)', 'Price (Y)'],
                  rows: [
                    ['1000', '50'],
                    ['1500', '75'],
                    ['2000', '100'],
                    ['2500', '125'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Learned Model Equation',
                  expression: 'y = 0.05x + 0',
                },
                {
                  type: 'list',
                  title: 'Prediction for a New House',
                  items: [
                    '**Input Size:** `1800 sq.ft`',
                    '**Calculation:** `Predicted Price = 0.05 × 1800 + 0`',
                    '**Predicted Price:** `90`',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Applications',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**House Price Prediction:** Predicting house prices based on size, location, number of rooms, etc.',
                    '**Salary Prediction:** Predicting employee salary based on experience, skills, etc.',
                    '**Demand Forecasting:** Predicting future demand for products or services.',
                    '**Sales Forecasting:** Predicting future sales based on past sales and other factors.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Assumptions of Linear Regression',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Linearity:** Relationship between input (`X`) and output (`Y`) is linear.',
                    '**Independence:** Observations (data points) are independent of each other.',
                    '**Homoscedasticity:** Constant variance of errors (residuals) across all values of `X`.',
                    '**No Multicollinearity:** Independent variables are not highly correlated with each other.',
                    '**Normality of Residuals:** Residuals (errors) are approximately normally distributed.',
                  ],
                },
              ],
            },
            {
              id: 'ml-lr-math-gd',
              title: 'Mathematics & Gradient Descent',
              summary:
                'Hypothesis, residual error, Mean Squared Error cost function J(θ₀, θ₁), partial derivatives, Gradient Descent update rule, numerical example, and notations.',
              tags: ['Cost Function', 'MSE', 'Gradient Descent', 'Partial Derivatives'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Mathematics Behind Linear Regression',
                },
                {
                  type: 'image',
                  src: '/images/ml/linear-regression-math-overview.svg',
                  alt: 'Mathematics Behind Linear Regression (6-Step Framework)',
                  title: 'Mathematics Behind Linear Regression (6-Step Framework)',
                  caption: 'Overview of the 6 mathematical components: Hypothesis, Residual Error, MSE Cost Function, Partial Derivatives, Update Rule, and Objective.',
                },
                {
                  type: 'heading',
                  text: '1) Hypothesis',
                },
                {
                  type: 'formula',
                  label: 'Linear Hypothesis Function',
                  expression: 'ŷ = θ_{0} + θ_{1}x',
                },
                {
                  type: 'list',
                  title: 'Parameters in Hypothesis',
                  items: [
                    '**`ŷ`:** Predicted value (output)',
                    '**`x`:** Input feature',
                    '**`θ₀`:** Intercept (bias)',
                    '**`θ₁`:** Weight / slope (coefficient)',
                  ],
                },
                {
                  type: 'heading',
                  text: '2) Error (Residual)',
                },
                {
                  type: 'formula',
                  label: 'Single-Example Error',
                  expression: 'e = y - ŷ',
                },
                {
                  type: 'formula',
                  label: 'Error for Training Example (x⁽ⁱ⁾, y⁽ⁱ⁾)',
                  expression: 'e^{(i)} = y^{(i)} - ŷ^{(i)}',
                },
                {
                  type: 'heading',
                  text: '3) Cost Function (MSE)',
                },
                {
                  type: 'formula',
                  label: 'Mean Squared Error Cost Function',
                  expression: 'J(θ_{0}, θ_{1}) = \\frac{1}{2m} ∑_{i=1}^{m} (y^{(i)} - ŷ^{(i)})^{2}',
                },
                {
                  type: 'list',
                  items: [
                    '**`m`:** Number of training examples',
                    '**Goal:** Minimize `J(θ₀, θ₁)`',
                  ],
                },
                {
                  type: 'heading',
                  text: '4) Partial Derivatives',
                },
                {
                  type: 'formula',
                  label: 'Gradient with Respect to θ₀',
                  expression: '\\frac{∂J}{∂θ_{0}} = \\frac{1}{m} ∑_{i=1}^{m} (ŷ^{(i)} - y^{(i)})',
                },
                {
                  type: 'formula',
                  label: 'Gradient with Respect to θ₁',
                  expression: '\\frac{∂J}{∂θ_{1}} = \\frac{1}{m} ∑_{i=1}^{m} (ŷ^{(i)} - y^{(i)}) x^{(i)}',
                },
                {
                  type: 'heading',
                  text: '5) Update Rule & 6) Objective',
                },
                {
                  type: 'formula',
                  label: 'Gradient Descent Parameter Updates',
                  expression: 'θ_{0} := θ_{0} - α(\\frac{∂J}{∂θ_{0}})  ,    θ_{1} := θ_{1} - α(\\frac{∂J}{∂θ_{1}})',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Objective',
                  text: 'Find optimal parameters **`θ₀`** and **`θ₁`** that make the Cost **`J(θ₀, θ₁)`** as small as possible.',
                },
                {
                  type: 'heading',
                  text: 'Worked Numerical Example (Gradient Descent)',
                },
                {
                  type: 'image',
                  src: '/images/ml/linear-regression-gd-example.svg',
                  alt: 'Gradient Descent Numerical Example',
                  title: 'Gradient Descent Numerical Example (Steps S1–S6)',
                  caption: 'Step-by-step evaluation starting at θ₀ = 0, θ₁ = 1 on (1, 3) and (2, 5) with α = 0.01 and α = 0.1.',
                },
                {
                  type: 'problem',
                  number: 'Gradient Descent Numerical Example (m = 2)',
                  question:
                    'Given data points `(1, 3)` and `(2, 5)` (`m = 2`) with initial parameters `θ₀ = 0` and `θ₁ = 1`, execute Steps S1–S6 for learning rates `α = 0.01` and `α = 0.1`.',
                  steps: [
                    '(S1) Hypothesis: ŷ = θ₀ + θ₁x with θ₀ = 0, θ₁ = 1',
                    '(S2) Prediction: For x = 1, ŷ = 0 + 1(1) = 1; For x = 2, ŷ = 0 + 1(2) = 2',
                    '(S3) Error (e = y - ŷ): For x = 1, e = 3 - 1 = 2; For x = 2, e = 5 - 2 = 3',
                    '(S4) Cost Function: J(θ₀, θ₁) = \\frac{1}{2 × 2} [(3 - 1)^{2} + (5 - 2)^{2}] = \\frac{1}{4}(4 + 9) = \\frac{13}{4} = 3.25',
                    '(S5) Gradients: \\frac{∂J}{∂θ₀} = \\frac{(1 - 3) + (2 - 5)}{2} = -2.5;  \\frac{∂J}{∂θ₁} = \\frac{(1 - 3)(1) + (2 - 5)(2)}{2} = -4.0',
                    '(S6a) Update (α = 0.01): θ₀ = 0 - 0.01(-2.5) = 0.025;  θ₁ = 1 - 0.01(-4) = 1.04',
                    '(S6b) Update (α = 0.1): θ₀ = 0 - 0.1(-2.5) = 0.25;  θ₁ = 1 - 0.1(-4) = 1.4',
                  ],
                  answer: 'For α = 0.1, updated model is ŷ = 0.25 + 1.4x (Cost decreases from J(0, 1) = 3.25)',
                },
                {
                  type: 'heading',
                  text: 'Repeat Until Convergence',
                },
                {
                  type: 'list',
                  items: [
                    'Repeat steps **(S2) to (S6)** until cost **`J`** becomes minimum or changes very little.',
                    'Then, we obtain the best **`θ₀`** and **`θ₁`** (the best-fit line).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Notations Used',
                  headers: ['Notation', 'Meaning'],
                  rows: [
                    ['m', 'Number of training examples'],
                    ['x⁽ⁱ⁾', 'Input value of the i-th example'],
                    ['y⁽ⁱ⁾', 'Actual output value of the i-th example'],
                    ['ŷ⁽ⁱ⁾', 'Predicted output value of the i-th example'],
                    ['e⁽ⁱ⁾', 'Error of the i-th example'],
                    ['J(θ₀, θ₁)', 'Cost function'],
                  ],
                },
              ],
            },
            {
              id: 'ml-lr-normal-eq',
              title: 'Normal Equation & Matrix Example',
              summary:
                'Closed-form matrix solution θ = (XᵀX)⁻¹Xᵀy to compute optimal parameters directly without iterative Gradient Descent.',
              tags: ['Normal Equation', 'Matrix Algebra', 'Closed Form'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Normal Equation',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Closed-Form Solution',
                  text: 'Instead of repeatedly updating **`θ`** using Gradient Descent, we can calculate the optimal parameters directly in one step using the **Normal Equation**.',
                },
                {
                  type: 'formula',
                  label: 'Normal Equation Formula',
                  expression: 'θ = (X^{T} X)^{-1} X^{T} y',
                },
                {
                  type: 'table',
                  title: 'Where (Matrix & Vector Dimensions)',
                  headers: ['Notation', 'Meaning & Dimension'],
                  rows: [
                    ['X', 'Feature matrix (m × n)'],
                    ['Y', 'Target value vector (m × 1)'],
                    ['θ', 'Parameter vector (n × 1)'],
                    ['m', 'Number of training examples'],
                    ['n', 'Number of features (including bias column)'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Normal Equation Worked Matrix Example',
                },
                {
                  type: 'image',
                  src: '/images/ml/normal-equation-example.svg',
                  alt: 'Normal Equation Matrix Worked Example',
                  title: 'Normal Equation Matrix Worked Example (Steps 1–6)',
                  caption: 'Step-by-step matrix computation of Xᵀ, XᵀX, (XᵀX)⁻¹, Xᵀy, and θ ≈ [1, 2, 1]ᵀ to predict ŷ = 2204.',
                },
                {
                  type: 'table',
                  title: 'Example — Given Data',
                  headers: ['Size (x₁)', 'Bedrooms (x₂)', 'Price (y)'],
                  rows: [
                    ['1000', '2', '50'],
                    ['1200', '3', '60'],
                    ['1500', '3', '75'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Normal Equation Matrix Derivation (Steps 1–6)',
                  question:
                    'Using the given 3-row dataset (`Size x₁`, `Bedrooms x₂`, `Price y`), construct matrix `X = [Bias 1s, Size, Bedrooms]` and vector `y`, compute `θ = (XᵀX)⁻¹ Xᵀy`, and predict for `Size = 1100, Bedrooms = 2`.',
                  steps: [
                    'Step 1 (Create X and y): X = \\matrix{1 & 1000 & 2 ; 1 & 1200 & 3 ; 1 & 1500 & 3},  y = \\matrix{50 ; 60 ; 75}',
                    'Step 2 (Compute X^{T}): X^{T} = \\matrix{1 & 1 & 1 ; 1000 & 1200 & 1500 ; 2 & 3 & 3}',
                    'Step 3 (Compute X^{T}X): X^{T}X = \\matrix{3 & 3700 & 8 ; 3700 & 4690000 & 8700 ; 8 & 8700 & 22}',
                    'Step 4 (Compute Inverse): (X^{T}X)^{-1} ≈ \\matrix{2.33 & -1 & -1 ; -1 & 0.5 & 0 ; -1 & 0 & 1}',
                    'Step 5 (Compute X^{T}y): X^{T}y = \\matrix{185 ; 230000 ; 435}',
                    'Step 6 (Compute θ = (X^{T}X)^{-1} X^{T}y): θ ≈ \\matrix{1 ; 2 ; 1}  ⇒  Model: ŷ = 1 + 2x_{1} + 1x_{2}',
                    'Prediction (Size = 1100, Bedrooms = 2): ŷ = 1 + 2(1100) + 1(2) = 2204',
                  ],
                  answer: 'θ = [1, 2, 1]^{T}; ŷ = 2204',
                },
              ],
            },
          ],
        },
        {
          id: 'ml-multiple-linear-regression',
          title: '4. Multiple Linear Regression (MLR)',
          description:
            'Predict continuous targets using multiple features via hyperplane equations, matrix form ŷ = Xθ, Normal Equation worked example, and key characteristics.',
          tags: ['MLR', 'Hyperplane', 'Matrix Form', 'Normal Equation'],
          concepts: [
            {
              id: 'ml-mlr-overview',
              title: 'Overview, Process & Mathematical Formulation',
              summary:
                'Modeling a continuous target using two or more independent features via a best-fitting hyperplane, 5-step matrix pipeline, and Normal Equation formulation.',
              tags: ['Overview', 'Hyperplane', 'Matrix Form', 'Process'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Multiple Linear Regression?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Multiple Linear Regression (MLR)** models the linear relationship between **one continuous dependent variable** and **two or more independent variables**.',
                },
                {
                  type: 'paragraph',
                  text: 'It finds the **best-fitting hyperplane** that minimizes the error between actual and predicted values.',
                },
                {
                  type: 'heading',
                  text: 'Example Setup (Predicting House Price)',
                },
                {
                  type: 'list',
                  title: 'Input Features',
                  items: [
                    '**`X₁`:** Size of the house (in sq.ft)',
                    '**`X₂`:** Number of bedrooms',
                  ],
                },
                {
                  type: 'table',
                  title: 'Given House Dataset',
                  headers: ['House', 'Size (X₁)', 'Bedrooms (X₂)', 'Price (y in lakhs)'],
                  rows: [
                    ['1', '1000', '2', '50'],
                    ['2', '1200', '3', '60'],
                    ['3', '1500', '3', '75'],
                    ['4', '1800', '4', '90'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Model Equation',
                },
                {
                  type: 'paragraph',
                  text: 'We want to learn **`θ₀`**, **`θ₁`**, and **`θ₂`** such that:',
                },
                {
                  type: 'formula',
                  label: 'House Price MLR Equation',
                  expression: 'ŷ = θ_{0} + θ_{1}(Size) + θ_{2}(Bedrooms)',
                },
                {
                  type: 'heading',
                  text: 'Multiple Linear Regression Process',
                },
                {
                  type: 'image',
                  src: '/images/ml/mlr-process.svg',
                  alt: 'Multiple Linear Regression 5-Step Process',
                  title: 'Multiple Linear Regression 5-Step Process',
                  caption: '1. Collect Data -> 2. Create Matrices (with bias 1s) -> 3. Compute Parameters via Normal Equation -> 4. Predict -> 5. Evaluate (MSE, RMSE, MAE, R²).',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Collect Data:** Collect training data `(x₁, x₂, ..., xₙ, y)` with `m` examples.',
                    '**Create Matrices:** Add a bias column of `1`s to construct feature matrix `X` and target vector `y`.',
                    '**Compute Parameters:** Solve for `θ` directly using the Normal Equation `θ = (XᵀX)⁻¹ Xᵀy`.',
                    '**Predict:** For a new example `x_new = [1, x₁, x₂]`, compute `ŷ = x_new · θ`.',
                    '**Evaluate:** Measure error using metrics like **MSE**, **RMSE**, **MAE**, and **R² Score**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Mathematical Formulation',
                },
                {
                  type: 'formula',
                  label: '1. General MLR Prediction Formula',
                  expression: 'ŷ = θ_{0} + θ_{1}x_{1} + θ_{2}x_{2} + … + θ_{n}x_{n}',
                },
                {
                  type: 'formula',
                  label: '2. Matrix Form',
                  expression: 'ŷ = Xθ',
                },
                {
                  type: 'formula',
                  label: '3. Normal Equation (Closed-Form Solution)',
                  expression: 'θ = (X^{T}X)^{-1} X^{T}y',
                },
                {
                  type: 'table',
                  title: 'Notations & Glossary',
                  headers: ['Notation', 'Meaning & Dimension'],
                  rows: [
                    ['ŷ', 'Predicted value (output)'],
                    ['x₁, x₂, …, xₙ', 'Input features (independent variables)'],
                    ['θ₀', 'Intercept (bias)'],
                    ['θ₁, θ₂, …, θₙ', 'Coefficients (weights) of features'],
                    ['X', 'Feature matrix (m × (n + 1)), including bias column'],
                    ['θ', 'Parameter vector ((n + 1) × 1)'],
                    ['ŷ (vector)', 'Predicted value vector (m × 1)'],
                    ['y', 'Target value vector (m × 1)'],
                  ],
                },
              ],
            },
            {
              id: 'ml-mlr-example',
              title: 'Worked Example & Key Characteristics',
              summary:
                'Complete 4-house numerical example solving X and y matrices for θ = [-15.5, 0.08, 5.0]ᵀ, predicting 127.5 lakhs, and core MLR characteristics.',
              tags: ['Worked Example', 'Normal Equation', 'Key Characteristics'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Worked Example (House Price Prediction)',
                },
                {
                  type: 'image',
                  src: '/images/ml/mlr-math-example.svg',
                  alt: 'Multiple Linear Regression Matrix Worked Example',
                  title: 'Multiple Linear Regression Matrix Worked Example',
                  caption: 'Feature matrix X (with bias 1s) and target vector y yield θ ≈ [-15.5, 0.08, 5.0]ᵀ and predicted price = 127.5 lakhs.',
                },
                {
                  type: 'table',
                  title: 'Given Data (4 Houses)',
                  headers: ['House', 'Size (x₁ in sq.ft)', 'Bedrooms (x₂)', 'Price (y in lakhs)'],
                  rows: [
                    ['1', '1000', '2', '50'],
                    ['2', '1200', '3', '60'],
                    ['3', '1500', '3', '75'],
                    ['4', '1800', '4', '90'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'MLR Normal Equation Worked Example',
                  question:
                    'Form matrix `X` (with bias column `1`s) and target vector `y`, state the Normal Equation solution `θ`, write the final equation, and predict price for `Size = 1600 sq.ft, Bedrooms = 3`.',
                  steps: [
                    'Feature Matrix X (with bias): X = \\matrix{1 & 1000 & 2 ; 1 & 1200 & 3 ; 1 & 1500 & 3 ; 1 & 1800 & 4}',
                    'Target Vector y: y = \\matrix{50 ; 60 ; 75 ; 90}',
                    'Normal Equation Solution: θ = \\matrix{θ₀ ; θ₁ ; θ₂} ≈ \\matrix{-15.5 ; 0.08 ; 5.0}',
                    'Final Model Equation: ŷ = -15.5 + 0.08(Size) + 5.0(Bedrooms)',
                    'Prediction (Size = 1600, Bedrooms = 3): ŷ = -15.5 + 0.08(1600) + 5.0(3) = -15.5 + 128 + 15 = 127.5',
                  ],
                  answer: 'Predicted Price = 127.5 lakhs',
                },
                {
                  type: 'heading',
                  text: 'Key Characteristics of Multiple Linear Regression',
                },
                {
                  type: 'list',
                  items: [
                    'Models the relationship using a **hyperplane**.',
                    'More features allow the model to capture more complex relationships.',
                    'Captures the **combined effect** of all features simultaneously.',
                    'Requires assumptions such as **linearity**, **independence**, **homoscedasticity**, and **no multicollinearity**.',
                    'Can be solved directly in closed form using the **Normal Equation** (no iterations required).',
                  ],
                },
              ],
            },
          ],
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
          description:
            'Binary classification with Sigmoid probability mapping, Decision Boundary, Binary Cross-Entropy (BCE) loss, worked Gradient Descent example, Odds/Logit/Likelihood terminology, and Python implementation.',
          tags: ['Logistic Regression', 'Sigmoid', 'BCE Loss', 'Odds', 'Logit', 'Likelihood'],
          concepts: [
            {
              id: 'ml-logreg-overview',
              title: 'Overview, Sigmoid Function, Decision Boundary & Assumptions',
              summary:
                'Supervised classification predicting class probabilities in [0, 1] using linear combination z = WX + b passed through the Sigmoid function, decision threshold rules, and assumptions.',
              tags: ['Overview', 'Sigmoid', 'Decision Boundary', 'Assumptions'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Logistic Regression?',
                },
                {
                  type: 'list',
                  items: [
                    '**Logistic Regression** is a supervised Machine Learning algorithm used for **classification problems**.',
                    'It predicts the **probability** of a data point belonging to a particular class.',
                    'Output is a probability strictly bounded between **`0` and `1`**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Why "Regression" in the Name?',
                },
                {
                  type: 'paragraph',
                  text: 'First, Logistic Regression computes a linear equation similar to Linear Regression:',
                },
                {
                  type: 'formula',
                  label: 'Linear Combination Step',
                  expression: 'z = W_{1}X_{1} + W_{2}X_{2} + … + W_{n}X_{n} + b',
                },
                {
                  type: 'paragraph',
                  text: 'Next, it passes `z` through the **Sigmoid Function** to convert it into a probability (`0` to `1`).',
                },
                {
                  type: 'table',
                  title: 'Notations in Linear Combination',
                  headers: ['Notation', 'Meaning'],
                  rows: [
                    ['W', 'Weights (coefficients learned during training)'],
                    ['X', 'Input features'],
                    ['b', 'Bias (intercept term)'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Sigmoid Function',
                },
                {
                  type: 'formula',
                  label: 'Sigmoid Formula (where e = 2.718)',
                  expression: 'σ(z) = \\frac{1}{1 + e^{-z}}',
                },
                {
                  type: 'image',
                  src: '/images/ml/logistic-sigmoid-curve.svg',
                  alt: 'Sigmoid Activation Function Curve and Decision Boundary',
                  title: 'Sigmoid Activation Function & Threshold',
                  caption: 'Maps any real value z ∈ (-∞, +∞) smoothly onto probabilities σ(z) ∈ (0, 1), passing through (0, 0.5).',
                },
                {
                  type: 'heading',
                  text: 'Decision Boundary & Decision Rule',
                },
                {
                  type: 'paragraph',
                  text: 'After applying the Sigmoid function, we obtain probability **`p`**. The model applies a **threshold** (default **`0.5`**, adjustable if needed) to assign class **`0`** or **`1`**:',
                },
                {
                  type: 'list',
                  title: 'Decision Rule (Threshold = 0.5)',
                  items: [
                    '**If `p ≥ 0.5`:** Predict **`Class = 1`**',
                    '**If `p < 0.5`:** Predict **`Class = 0`**',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Assumptions of Logistic Regression',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Binary Outcome:** Target variable is categorical (typically `0` or `1`).',
                    '**Independence:** Observations are independent of each other.',
                    '**Linearity:** Linear relationship between input features and **log-odds** of the outcome.',
                    '**No Multicollinearity:** Independent variables are not highly correlated with each other.',
                    '**Large Sample Size:** Sufficient training data is required for reliable parameter estimation.',
                  ],
                },
              ],
            },
            {
              id: 'ml-logreg-math-example',
              title: 'Training, Prediction, Math Equations & Worked Example',
              summary:
                'End-to-end training loop vs prediction workflow, BCE cost function, Gradient Descent weight updates, and complete step-by-step worked example (Hours Studied x = 5, Pass y = 1).',
              tags: ['Training Flow', 'BCE Loss', 'Gradient Descent', 'Worked Example'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Training Process vs Prediction Process',
                },
                {
                  type: 'image',
                  src: '/images/ml/logistic-training-prediction-flow.svg',
                  alt: 'Logistic Regression Training vs Prediction Flowcharts',
                  title: 'Training Process & Prediction Process',
                  caption: 'Training iterates forward pass, BCE loss, gradients, and weight updates; Prediction runs forward pass plus Decision Boundary thresholding.',
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Training Process Steps',
                  items: [
                    'Load Training Data and initialize **Weights (`W`) & Bias (`b`)**.',
                    'Calculate linear score `z = w₁x₁ + w₂x₂ + … + b`.',
                    'Apply Sigmoid `σ(z) = 1 / (1 + e^{-z})` to obtain predicted probability `ŷ`.',
                    'Calculate **Binary Cross-Entropy (BCE) Loss**.',
                    'Compute gradients (`∂L/∂w`, `∂L/∂b`) and update weights & bias using Gradient Descent.',
                    'Repeat for many epochs until convergence.',
                  ],
                },
                {
                  type: 'list',
                  ordered: true,
                  title: 'Prediction Process Steps',
                  items: [
                    'Take input features `(x₁, x₂, …, xₙ)`.',
                    'Compute linear score `z = w₁x₁ + w₂x₂ + … + b`.',
                    'Apply Sigmoid to get probability `p = σ(z)`.',
                    'Apply Decision Boundary (`Threshold = 0.5`) to output **Predicted Class (`0` or `1`)**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Mathematical Equations',
                },
                {
                  type: 'image',
                  src: '/images/ml/logistic-math-equations.svg',
                  alt: 'Mathematical Equations of Logistic Regression',
                  title: 'Core Mathematical Equations Summary',
                  caption: 'Linear Equation, Sigmoid Function, Predicted Probability, Binary Cross-Entropy (BCE) Loss, and Gradient Descent Update Rules.',
                },
                {
                  type: 'formula',
                  label: '1. Linear Equation',
                  expression: 'z = w_{1}x_{1} + w_{2}x_{2} + … + w_{n}x_{n} + b',
                },
                {
                  type: 'formula',
                  label: '2. Sigmoid Function & 3. Predicted Probability',
                  expression: 'ŷ = σ(z) = \\frac{1}{1 + e^{-z}}',
                },
                {
                  type: 'formula',
                  label: '4. Binary Cross-Entropy (BCE) Loss',
                  expression: 'L = -\\frac{1}{m} ∑_{i=1}^{m} [ y_{i} log(ŷ_{i}) + (1 - y_{i}) log(1 - ŷ_{i}) ]',
                },
                {
                  type: 'list',
                  title: 'Loss Terms (Where)',
                  items: [
                    '**`m`:** Number of training samples',
                    '**`yᵢ`:** Actual label (`0` or `1`)',
                    '**`ŷᵢ`:** Predicted probability',
                  ],
                },
                {
                  type: 'formula',
                  label: '5. Gradient Descent Update (α = learning rate)',
                  expression: 'w_{j} := w_{j} - α \\frac{∂L}{∂w_{j}}  ,    b := b - α \\frac{∂L}{∂b}',
                },
                {
                  type: 'heading',
                  text: 'Worked Numerical Example (Hours Studied vs Pass)',
                },
                {
                  type: 'image',
                  src: '/images/ml/logistic-gd-example.svg',
                  alt: 'Logistic Regression Numerical Example Steps S2 to S9',
                  title: 'Step-by-Step Numerical Example (x = 5, y = 1)',
                  caption: 'Complete Gradient Descent forward pass, BCE loss (0.693), gradient calculation (-2.5, -0.5), and weight update for α = 0.1.',
                },
                {
                  type: 'table',
                  title: 'Given Input Example',
                  headers: ['Feature / Target', 'Value'],
                  rows: [
                    ['Input (Hours Studied)', 'x = 5'],
                    ['Actual Output (Pass)', 'y = 1'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Logistic Regression Gradient Descent Example (S2–S9)',
                  question:
                    'Given `Hours Studied x = 5` and `Actual Output y = 1`, starting weights `w = 0.2, b = -1`, and learning rate `α = 0.1`, perform one complete forward pass, BCE loss evaluation, gradient calculation, and parameter update.',
                  steps: [
                    'S2 (Initialize Weights): w = 0.2, b = -1',
                    'S3 (Calculate z): z = 0.2(5) + (-1) = 1 - 1 = 0',
                    'S4 (Apply Sigmoid): ŷ = \\frac{1}{1 + e^{0}} = \\frac{1}{2} = 0.5',
                    'S5 (Compare Answer): Actual y = 1 vs Predicted ŷ = 0.5 (not yet confident)',
                    'S6 (BCE Loss): L = -[1 · log(0.5) + (1 - 1) log(1 - 0.5)] = -log(0.5) = 0.693',
                    'S7 (Compute Gradients): ŷ - y = 0.5 - 1 = -0.5; \\frac{∂L}{∂w} = -0.5 × 5 = -2.5; \\frac{∂L}{∂b} = -0.5',
                    'S8 (Update Weights, α = 0.1): w_{new} = 0.2 - 0.1(-2.5) = 0.45; b_{new} = -1 - 0.1(-0.5) = -0.95',
                    'S9 (Repeat): Repeat for remaining inputs and epochs until convergence',
                  ],
                  answer: 'w_new = 0.45, b_new = -0.95 (BCE Loss before update = 0.693)',
                },
              ],
            },
            {
              id: 'ml-logreg-terminology-code',
              title: 'Key Terminology (Odds, Logit, Likelihood) & Python Code',
              summary:
                'Odds, Log Odds (Logit), Likelihood Function, Log-Likelihood intuition and formulas, plus complete Scikit-Learn LogisticRegression implementation.',
              tags: ['Odds', 'Log Odds', 'Logit', 'Likelihood', 'Log-Likelihood', 'Python'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Key Terminology in Logistic Regression',
                },
                {
                  type: 'heading',
                  text: '1. Odds',
                },
                {
                  type: 'paragraph',
                  text: '**Meaning:** Odds compare the probability of an event happening to the probability of it **not** happening.',
                },
                {
                  type: 'formula',
                  label: 'Odds Formula',
                  expression: 'Odds = \\frac{p}{1 - p}',
                },
                {
                  type: 'problem',
                  number: 'Odds Example (p = 0.8)',
                  question: 'If event probability is `p = 0.8`, calculate the Odds and interpret the result.',
                  steps: [
                    'Substitute p = 0.8: Odds = \\frac{0.8}{1 - 0.8} = \\frac{0.8}{0.2} = 4',
                  ],
                  answer: 'Odds = 4 (The event is 4 times more likely to happen than not happen)',
                },
                {
                  type: 'heading',
                  text: '2. Log Odds (Logit)',
                },
                {
                  type: 'paragraph',
                  text: '**Meaning:** Log odds (also called the **Logit** function) is the logarithm of the odds.',
                },
                {
                  type: 'formula',
                  label: 'Log Odds Formula & Logistic Linear Relationship',
                  expression: 'LogOdds = log(\\frac{p}{1 - p}) = W^{T}X + b',
                },
                {
                  type: 'list',
                  title: 'Interpretation of Log Odds',
                  items: [
                    'Converts bounded probabilities (`0 ≤ p ≤ 1`) into unbounded odds scores ranging from **`-∞` to `+∞`**.',
                    'Connects a linear combination `WᵀX + b` directly to probability `p`.',
                  ],
                },
                {
                  type: 'heading',
                  text: '3. Likelihood Function',
                },
                {
                  type: 'paragraph',
                  text: '**Meaning:** Measures how likely the model parameters `(w, b)` are to produce the observed training data.',
                },
                {
                  type: 'formula',
                  label: 'Likelihood Function Formula',
                  expression: 'L(w, b) = ∏_{i=1}^{n} p(x_{i})^{y_{i}} (1 - p(x_{i}))^{1 - y_{i}}',
                },
                {
                  type: 'list',
                  title: 'Terms & Interpretation',
                  items: [
                    '**`pᵢ`:** Predicted probability for sample `i`',
                    '**`yᵢ`:** Actual class label (`0` or `1`)',
                    '**`n`:** Number of training examples',
                    '**Interpretation:** Higher likelihood means the model assigns higher probability to the actual observed labels.',
                  ],
                },
                {
                  type: 'heading',
                  text: '4. Log-Likelihood',
                },
                {
                  type: 'paragraph',
                  text: '**Meaning:** The logarithm of the likelihood function.',
                },
                {
                  type: 'formula',
                  label: 'Log-Likelihood Formula',
                  expression: 'log L(w, b) = ∑_{i=1}^{n} [ y_{i} log(p_{i}) + (1 - y_{i}) log(1 - p_{i}) ]',
                },
                {
                  type: 'list',
                  title: 'Why Log-Likelihood Is Useful?',
                  items: [
                    'Converts **multiplication (`∏`) into addition (`∑`)**.',
                    'Makes gradient optimization mathematically simpler.',
                    'Prevents **numerical underflow** caused by multiplying many very small probabilities.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Code Implementation (Scikit-Learn)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Binary Classification with StandardScaler and LogisticRegression',
                  code: `import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# 1. Load sample dataset (binary classification)
data = load_breast_cancer()
X, y = data.data, data.target

# 2. Split into training (80%) and testing (20%) sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 3. Scale features (important for gradient-based solvers)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 4. Initialize and train the model
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# 5. Make predictions and evaluate
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]  # Probability of class 1

print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
print("\\nClassification Report:\\n", classification_report(y_test, y_pred))`,
                },
              ],
            },
          ],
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
          description:
            'Hyperplane, Margin, Support Vectors, Kernel Trick, 4 Kernel Types, C & Gamma parameters, Hard vs Soft Margin, Training/Prediction workflows, Scikit-learn code, and Applications.',
          tags: ['SVM', 'Hyperplane', 'Support Vectors', 'Kernel Trick', 'RBF', 'Hard & Soft Margin'],
          concepts: [
            {
              id: 'ml-svm-overview-terminology',
              title: 'SVM Overview, Why SVM & Key Terminologies',
              summary:
                'Supervised SVM definition, key points, why SVM works well, SVM Components diagram, and the 5 core terminologies (Hyperplane, Margin, Support Vectors, Classes, Kernel Function).',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['SVM', 'Hyperplane', 'Margin', 'Support Vectors'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Support Vector Machine (SVM)',
                },
                {
                  type: 'paragraph',
                  text: '**Support Vector Machine (SVM)** is a supervised Machine Learning algorithm used for **classification** and **regression**. It finds the best boundary (**hyperplane**) that separates different classes with the **maximum margin**.',
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    'Mainly used for **Classification**.',
                    'Finds the **optimal hyperplane** to separate classes.',
                    'Maximizes the **margin** between classes.',
                    'Works well with **high-dimensional data**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Why SVM?',
                },
                {
                  type: 'table',
                  title: 'Advantages of SVM',
                  headers: ['Strength', 'Explanation'],
                  rows: [
                    ['**1. High Accuracy**', 'Creates an optimal decision boundary for better classification.'],
                    ['**2. Effective in High Dimensions**', 'Works well even when the number of features is large.'],
                    ['**3. Handles Non-Linear Data**', 'Uses kernel functions to separate complex non-linear data.'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'SVM Components',
                },
                {
                  type: 'image',
                  src: '/images/ml/svm-components.svg',
                  alt: 'SVM Components showing Hyperplane (Decision Boundary), Margin band, Support Vectors, and X1/X2 classes',
                  title: 'SVM Components: Hyperplane, Margin & Support Vectors',
                  caption:
                    'Optimal hyperplane maximizes the margin between the nearest data points (Support Vectors) of both classes.',
                },
                {
                  type: 'heading',
                  text: 'Key Terminologies – SVM',
                },
                {
                  type: 'table',
                  title: 'SVM Core Terminologies',
                  headers: ['Terminology', 'Meaning'],
                  rows: [
                    ['**1. Hyperplane**', 'Boundary used to separate different classes (a line in 2D and a hyperplane in higher dimensions).'],
                    ['**2. Margin**', 'Distance between the hyperplane and the nearest data points. SVM tries to maximize this distance.'],
                    ['**3. Support Vectors**', 'Data points closest to the hyperplane; they directly determine the position of the decision boundary.'],
                    ['**4. Classes**', 'Different groups or categories in the dataset that SVM separates.'],
                    ['**5. Kernel Function**', 'Maps data into a higher-dimensional space to separate data that cannot be divided by a straight boundary.'],
                  ],
                },
              ],
            },
            {
              id: 'ml-svm-kernels',
              title: 'Kernel Trick & Types of Kernels',
              summary:
                'What a Kernel is, why it is needed, Kernel Trick concept diagram, and the 4 kernel types (Linear, Polynomial, RBF/Gaussian, Sigmoid) with dataset examples.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Kernel Trick', 'Linear', 'Polynomial', 'RBF', 'Sigmoid'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Kernel Trick',
                },
                {
                  type: 'list',
                  title: 'What Is a Kernel?',
                  items: [
                    'Measures similarity between data points.',
                    'Helps SVM work with data in higher-dimensional spaces **without explicitly transforming it**.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Why Is Kernel Needed?',
                  items: [
                    'Real-world data may not be linearly separable.',
                    'Higher-dimensional mapping can make complex data separable.',
                    'Helps create **non-linear decision boundaries**.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Kernel Trick Concept',
                  items: [
                    '**Original Data**: Not linearly separable in 2D.',
                    '**Kernel Trick**: Computes similarity as if data were mapped to higher dimensions.',
                    '**Result**: Data becomes separable using a linear hyperplane in that higher-dimensional space.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/svm-kernel-trick.svg',
                  alt: 'Kernel Trick transforming non-linearly separable 2D data into linearly separable 3D feature space with a hyperplane',
                  title: 'Kernel Trick Mapping (2D to 3D)',
                  caption:
                    'Non-linear 2D data becomes linearly separable by a plane once mapped into higher dimensions.',
                },
                {
                  type: 'heading',
                  text: 'Types of Kernels',
                },
                {
                  type: 'image',
                  src: '/images/ml/svm-kernel-types.svg',
                  alt: 'Four types of SVM kernels: 1. Linear Kernel, 2. Polynomial Kernel, 3. RBF (Gaussian) Kernel, 4. Sigmoid Kernel',
                  title: 'Types of SVM Kernels',
                  caption:
                    'Comparison of Linear, Polynomial, RBF (Gaussian), and Sigmoid decision boundaries.',
                },
                {
                  type: 'table',
                  title: 'SVM Kernel Types & Use-Case Datasets',
                  headers: ['Kernel', 'How It Separates', 'Example Datasets'],
                  rows: [
                    [
                      '**1. Linear Kernel**',
                      'Uses a straight decision boundary to separate classes.',
                      'Spam and Ham email classification.',
                    ],
                    [
                      '**2. Polynomial Kernel**',
                      'Uses curved boundaries to classify data with polynomial patterns.',
                      'Student Pass/Fail based on study hours and attendance.',
                    ],
                    [
                      '**3. RBF (Gaussian) Kernel**',
                      'Handles complex, non-linear patterns where a straight boundary cannot separate classes.',
                      '**Dataset 1 (Handwritten Digits)**: Pixel values to classify digits (`0–9`). **Dataset 2 (Breast Cancer)**: Tumor radius, texture, area to predict Benign vs Malignant.',
                    ],
                    [
                      '**4. Sigmoid Kernel**',
                      'Uses a decision boundary inspired by neural network activation.',
                      '**Dataset 1 (Loan Approval)**: Income, credit score, loan amount (Approved/Rejected). **Dataset 2 (Customer Churn)**: Age, usage, monthly charges (Stay/Leave).',
                    ],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Which Kernel Is Used Most?',
                  text: '**RBF (Gaussian) Kernel** is the most commonly used kernel because it handles a wide variety of complex, non-linear datasets and works well in many real-world SVM applications.',
                },
              ],
            },
            {
              id: 'ml-svm-c-gamma',
              title: 'C Parameter & Gamma (γ) Parameter in SVM',
              summary:
                'Regularization parameter C and RBF Gamma (γ) tradeoffs on margin, bias, variance, overfitting/underfitting, with Scikit-learn code.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['C Parameter', 'Gamma', 'Overfitting', 'Underfitting', 'Bias-Variance'],
              blocks: [
                {
                  type: 'heading',
                  text: 'C Parameter in SVM',
                },
                {
                  type: 'paragraph',
                  text: '**C** is a **regularization parameter** that controls how much penalty SVM gives for misclassification.',
                },
                {
                  type: 'list',
                  title: 'High C (Large Value) vs Low C (Small Value)',
                  items: [
                    '**High C (Large Value)**: Tries to avoid misclassification as much as possible → creates a **smaller margin**, may memorize training data → **Result: Overfitting**.',
                    '**Low C (Small Value)**: Allows some misclassification → creates a **wider margin**, may fail to capture important patterns → **Result: Underfitting**.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Effect of C on Model',
                  headers: ['C Value', 'Margin', 'Bias', 'Variance', 'Result'],
                  rows: [
                    ['**High C**', 'Smaller margin', 'Low', 'High', 'Overfitting'],
                    ['**Low C**', 'Wider margin', 'High', 'Low', 'Underfitting'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Gamma (γ) Parameter in SVM',
                },
                {
                  type: 'paragraph',
                  text: '**Gamma (`γ`)** is a parameter used in the **RBF Kernel** that controls the shape or complexity of the decision boundary.',
                },
                {
                  type: 'list',
                  title: 'High Gamma vs Low Gamma',
                  items: [
                    '**High Gamma (Large Value)**: Each point influences only nearby points → creates a **complex decision boundary** → **Result: Overfitting**.',
                    '**Low Gamma (Small Value)**: Each point influences a larger area → creates a **smoother decision boundary** → **Result: Underfitting**.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Effect of Gamma on Model',
                  headers: ['Gamma Value', 'Bias', 'Variance', 'Result'],
                  rows: [
                    ['**High**', 'Low', 'High', 'Overfitting'],
                    ['**Low**', 'High', 'Low', 'Underfitting'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'How Gamma and C Are Used in Python (Scikit-learn)',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'svm_gamma_c.py',
                  code: `from sklearn.svm import SVC

# High Gamma - Complex boundary
model_high = SVC(kernel='rbf', gamma=10, C=1)

# Low Gamma - Smooth boundary
model_low = SVC(kernel='rbf', gamma=0.01, C=1)

# Train both models
model_high.fit(X_train, y_train)
model_low.fit(X_train, y_train)`,
                },
              ],
            },
            {
              id: 'ml-svm-hard-soft-margin',
              title: 'Hard Margin vs Soft Margin in SVM',
              summary:
                'Difference between Hard Margin and Soft Margin with visual margin diagrams, Python examples, and the role of C & GridSearchCV.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Hard Margin', 'Soft Margin', 'Outliers', 'GridSearchCV'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Hard Margin vs Soft Margin in SVM',
                },
                {
                  type: 'paragraph',
                  text: 'SVM finds the best hyperplane to separate classes with the maximum margin. The main difference between **Hard Margin** and **Soft Margin** is **how they handle misclassified points**.',
                },
                {
                  type: 'heading',
                  text: 'Hard Margin',
                },
                {
                  type: 'list',
                  items: [
                    'Does **not** allow misclassification.',
                    'Requires **perfectly separable data**.',
                    'Highly **sensitive to outliers**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/svm-hard-margin.svg',
                  alt: 'Hard Margin SVM showing strict separation between Class +1 and Class -1 with no points inside the margin',
                  title: 'Hard Margin in SVM',
                  caption:
                    'Strict linear separation where zero points are permitted inside the margin or on the wrong side.',
                },
                {
                  type: 'heading',
                  text: 'Soft Margin',
                },
                {
                  type: 'list',
                  items: [
                    '**Allows some misclassification**.',
                    'Works with **overlapping data**.',
                    '**Less sensitive to outliers**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/ml/svm-soft-margin.svg',
                  alt: 'Soft Margin SVM showing Class +1 and Class -1 with circled misclassified points allowed inside the margin',
                  title: 'Soft Margin in SVM',
                  caption:
                    'Permits selected points inside the margin or misclassified to maintain a wider, more generalizable boundary.',
                },
                {
                  type: 'heading',
                  text: 'How to Use Hard and Soft Margin in Python',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'svm_margins.py',
                  code: `from sklearn import svm

# 1. Hard Margin SVM (Very high C - avoids misclassification)
model_hard = svm.SVC(kernel='linear', C=1e10)
model_hard.fit(X_train, y_train)
y_pred = model_hard.predict(X_test)

# 2. Soft Margin SVM (Moderate C - allows some misclassification)
model_soft = svm.SVC(kernel='linear', C=1.0)
model_soft.fit(X_train, y_train)
y_pred = model_soft.predict(X_test)`,
                },
                {
                  type: 'list',
                  title: 'Role of C in Soft Margin',
                  items: [
                    '**High C (`1000`)**: Less error allowed, smaller margin.',
                    '**Low C (`0.1`)**: More errors allowed, larger margin.',
                    '**Tuning**: `C` can be tuned using `GridSearchCV` with cross-validation.',
                  ],
                },
              ],
            },
            {
              id: 'ml-svm-working-code-apps',
              title: 'SVM Working, Scikit-Learn Code & Applications',
              summary:
                'Step-by-step SVM Training & Prediction workflows, complete Iris Scikit-learn implementation with support vectors inspection, and SVM applications.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Training Workflow', 'Prediction Workflow', 'Scikit-learn', 'Applications'],
              blocks: [
                {
                  type: 'heading',
                  text: 'SVM – Training Workflow',
                },
                {
                  type: 'paragraph',
                  text: '**Goal**: Find the best hyperplane with maximum margin.',
                },
                {
                  type: 'list',
                  title: 'Training Steps (1 to 7)',
                  items: [
                    '**1. Input Data**: Takes training features (`X`) and labels (`y`).',
                    '**2. Choose Kernel**: Selects Linear, Polynomial, RBF, or Sigmoid.',
                    '**3. Optimization**: Finds the best hyperplane with maximum margin.',
                    '**4. Find Support Vectors**: Identifies points closest to the boundary.',
                    '**5. Calculate Parameters**: Determines weights (`w`), bias (`b`), and coefficients (`α`).',
                    '**6. Store Model**: Stores parameters such as support vectors, coefficients, bias, and kernel type.',
                    '**7. Training Complete**: Model is ready to predict new data.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'SVM – Prediction Workflow',
                },
                {
                  type: 'paragraph',
                  text: '**Goal**: Predict the class of a new unseen data point.',
                },
                {
                  type: 'list',
                  title: 'Prediction Steps (1 to 5)',
                  items: [
                    '**1. Input New Data**: Takes a new sample (`X_new`).',
                    '**2. Compute Decision Function**: Calculates the score using the trained model.',
                    '**3. Determine Class**: Positive score → `+1`; Negative score → `−1`.',
                    '**4. Prediction Output**: Returns the predicted class label.',
                    '**5. Visualization (Optional)**: Shows the new point relative to the decision boundary.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'SVM Code (Python – Scikit-learn)',
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'svm_iris.py',
                  code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score

# Load and split data
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Create and train model
model = SVC(kernel='rbf', C=1, gamma='scale')
model.fit(X_train, y_train)

# Predict and evaluate
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))

# View support vectors
print("Support Vectors:", model.support_vectors_)`,
                },
                {
                  type: 'list',
                  title: 'Applications of SVM',
                  items: [
                    '**1. Spam Detection**: Classifies emails as Spam or Ham.',
                    '**2. Image Classification**: Classifies images such as Cat or Dog.',
                    '**3. Medical Diagnosis**: Predicts diseases using patient data, such as cancer diagnosis.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ml-naive-bayes',
          title: '11. Naive Bayes',
          description: 'Naive Bayes.',
          tags: ['Naive Bayes'],
          concepts: [],
        },
        {
          id: 'ml-ensemble-learning',
          title: '12. Ensemble Learning',
          description:
            'Overview, Bagging, Boosting, AdaBoost, Gradient Boosting, XGBoost, LightGBM, CatBoost, and Stacking.',
          tags: [
            'Ensemble Learning',
            'Bagging',
            'Boosting',
            'AdaBoost',
            'Gradient Boosting',
            'XGBoost',
            'LightGBM',
            'CatBoost',
            'Stacking',
          ],
          concepts: [
            {
              id: 'ml-ensemble-overview',
              title: 'Ensemble Learning Overview',
              summary:
                'Combining predictions from multiple models to achieve higher accuracy, robustness, and generalization through Bagging, Boosting, and Stacking.',
              tags: ['Overview', 'Bagging', 'Boosting', 'Stacking'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Ensemble Learning?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Ensemble Learning** is a machine learning technique that combines predictions from **multiple models** to make a better, more accurate, and more robust final prediction.',
                },
                {
                  type: 'heading',
                  text: 'Why Ensemble Learning Came?',
                },
                {
                  type: 'list',
                  items: [
                    'A single model may suffer from **underfitting** or **overfitting**.',
                    'Different models make different errors on different regions of the data.',
                    'Combining predictions from multiple models reduces overall errors and improves **generalization** on unseen data.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'How Does Ensemble Learning Work?',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-how-it-works.svg',
                  alt: 'How Ensemble Learning Works',
                  title: 'How Ensemble Learning Works',
                  caption: 'Training Data is used to train multiple base models whose individual predictions are combined via Voting or Averaging into the Final Prediction.',
                },
                {
                  type: 'heading',
                  text: 'Key Points',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Improved Accuracy:** Combining predictions produces higher accuracy than an individual model alone.',
                    '**More Robust:** Reduces variance and minimizes the impact of noisy predictions from any single model.',
                    '**Leverages Diversity:** Different models (or models trained on different subsets of data) capture complementary patterns.',
                    '**Better Generalization:** Performs reliably on unseen test datasets rather than memorizing training noise.',
                    '**Flexible:** Applicable to both **Classification** (voting) and **Regression** (averaging).',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Common Ensemble Methods',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-methods.svg',
                  alt: 'Three Core Ensemble Methods: Bagging, Boosting, and Stacking',
                  title: 'Three Core Ensemble Methods: Bagging, Boosting, and Stacking',
                  caption: 'Bagging trains models in parallel, Boosting trains weak learners sequentially to fix errors, and Stacking uses a meta-model to combine diverse base learners.',
                },
                {
                  type: 'table',
                  title: 'Comparison of Common Ensemble Methods',
                  headers: ['Method', 'How Models Are Trained', 'Primary Goal', 'Popular Examples'],
                  rows: [
                    ['1. Bagging (Bootstrap Aggregating)', 'Multiple models trained independently in parallel on random bootstrap subsets', 'Reduce variance and prevent overfitting', 'Random Forest, BaggingClassifier'],
                    ['2. Boosting', 'Models trained sequentially, each correcting the errors of previous models', 'Reduce bias and turn weak learners into a strong learner', 'AdaBoost, Gradient Boosting, XGBoost, LightGBM, CatBoost'],
                    ['3. Stacking', 'Multiple diverse base models (Level-0) feed predictions into a Meta-Model (Level-1)', 'Leverage strengths of heterogeneous model families', 'StackingClassifier, StackingRegressor'],
                  ],
                },
              ],
            },
            {
              id: 'ml-ensemble-bagging',
              title: 'Bagging (Bootstrap Aggregating)',
              summary:
                'Parallel ensemble technique using bootstrap sampling with replacement and aggregation (voting or averaging) to reduce variance and stabilize high-variance models.',
              tags: ['Bagging', 'Bootstrap Sampling', 'OOB', 'Variance Reduction'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Meaning of Bagging',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Bootstrap:** Creating multiple random datasets from the original dataset using **sampling with replacement**.',
                    '**Aggregating:** Combining predictions from multiple models to get the final prediction.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Bagging (Bootstrap Aggregating)** is an ensemble technique where multiple models are trained independently in **parallel** on different random bootstrap samples of the training data, and their predictions are combined.',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Goal of Bagging',
                  text: 'Reduce **overfitting (high variance)** and improve model stability on unseen data.',
                },
                {
                  type: 'heading',
                  text: 'Working of Bagging',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-bagging-working.svg',
                  alt: 'Working of Bagging',
                  title: 'Working of Bagging',
                  caption: 'Original Training Data goes through Bootstrap Sampling (with replacement) to train multiple models in parallel, followed by Voting/Averaging.',
                },
                {
                  type: 'heading',
                  text: 'Why Bagging Was Introduced',
                },
                {
                  type: 'paragraph',
                  text: 'Many machine learning models (especially **unpruned Decision Trees**) suffer from **high variance**, meaning small changes in the training set produce very different models.',
                },
                {
                  type: 'list',
                  title: 'Problems with High Variance Models',
                  items: [
                    'Model overfits the training data (including noise).',
                    'Performs poorly on unseen test data.',
                    'Small changes in training data create completely different models.',
                    'Predictions become unstable and unreliable.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Key Concepts in Bagging',
                },
                {
                  type: 'heading',
                  text: '1. Bootstrap Sampling',
                },
                {
                  type: 'paragraph',
                  text: '**Bootstrap sampling** is a technique to create new training datasets by sampling from the original dataset **with replacement**.',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-bootstrap-sampling.svg',
                  alt: 'Bootstrap Sampling with Replacement',
                  title: 'Bootstrap Sampling with Replacement',
                  caption: 'Drawing N samples with replacement produces a new dataset of size N where some samples appear multiple times and others are omitted.',
                },
                {
                  type: 'list',
                  title: 'Bootstrap Sampling Example (Original Dataset: {1, 2, 3, 4, 5})',
                  items: [
                    '**Bootstrap Sample 1 (Model 1):** `{1, 2, 2, 4, 5}`',
                    '**Bootstrap Sample 2 (Model 2):** `{1, 3, 3, 4, 5}`',
                    '**Bootstrap Sample 3 (Model 3):** `{2, 2, 3, 4, 4}`',
                  ],
                },
                {
                  type: 'list',
                  title: 'Important Observations',
                  items: [
                    'Each bootstrap sample has the same size `N` as the original dataset.',
                    'Some observations appear **multiple times** due to replacement.',
                    'Some observations may **not appear at all** in a given sample.',
                  ],
                },
                {
                  type: 'heading',
                  text: '2. Sampling with Replacement',
                },
                {
                  type: 'list',
                  items: [
                    'After picking a sample from the original pool, it is **put back** before drawing the next sample.',
                    'The same sample can be selected multiple times within one bootstrap dataset, so duplicates are normal.',
                  ],
                },
                {
                  type: 'heading',
                  text: '3. Out-of-Bag (OOB) Samples',
                },
                {
                  type: 'paragraph',
                  text: '**Out-of-Bag (OOB) samples** are the data points from the original dataset that were **not selected** in a particular bootstrap sample (~36.8% on average). They are useful for testing model performance without needing a separate validation dataset.',
                },
                {
                  type: 'list',
                  title: 'OOB Example',
                  items: [
                    '**Original Dataset:** `{1, 2, 3, 4, 5}`',
                    '**Model 1 Bootstrap Sample:** `{1, 2, 2, 4, 5}`',
                    '**OOB Sample for Model 1:** `{3}`',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Training in Bagging (Parallel Execution)',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-bagging-training.svg',
                  alt: 'Training Multiple Decision Trees in Parallel',
                  title: 'Training Multiple Decision Trees in Parallel',
                  caption: 'Each bootstrap sample trains an independent Decision Tree concurrently; final outputs are aggregated across all trees.',
                },
                {
                  type: 'heading',
                  text: 'Combining Predictions in Bagging',
                },
                {
                  type: 'list',
                  title: '1. Majority Voting (Classification)',
                  items: [
                    'Each model votes for one class label, and the most frequent class wins.',
                    '**Model 1 Prediction:** Cat',
                    '**Model 2 Prediction:** Dog',
                    '**Model 3 Prediction:** Dog',
                    '**Final Prediction:** **Dog**',
                  ],
                },
                {
                  type: 'list',
                  title: '2. Averaging (Regression)',
                  items: [
                    'Take the arithmetic mean of predictions across all models.',
                    '**Model 1 Prediction:** `100`',
                    '**Model 2 Prediction:** `120`',
                    '**Model 3 Prediction:** `110`',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Regression Averaging Calculation',
                  expression: 'Final Prediction = \\frac{100 + 120 + 110}{3} = 110',
                },
                {
                  type: 'heading',
                  text: 'Bagging Code (Classification & Regression)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Scikit-Learn BaggingClassifier and BaggingRegressor',
                  code: `from sklearn.datasets import load_iris, load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.ensemble import BaggingClassifier, BaggingRegressor
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
from sklearn.metrics import accuracy_score, mean_squared_error

# 1. Classification
data = load_iris()
X, y = data.data, data.target

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Define Bagging Model
model = BaggingClassifier(
    estimator=DecisionTreeClassifier(),
    n_estimators=10,
    oob_score=True,
    random_state=42,
)

# Train
model.fit(X_train, y_train)

# Predict and Evaluate
y_pred = model.predict(X_test)
print("Bagging Classification Accuracy:", accuracy_score(y_test, y_pred))
print("OOB Score:", model.oob_score_)

# 2. Regression
reg_data = load_diabetes()
X_r, y_r = reg_data.data, reg_data.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg_model = BaggingRegressor(
    estimator=DecisionTreeRegressor(),
    n_estimators=10,
    random_state=42,
)
reg_model.fit(Xr_train, yr_train)
yr_pred = reg_model.predict(Xr_test)
print("Bagging Regression MSE:", mean_squared_error(yr_test, yr_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-boosting',
              title: 'Boosting',
              summary:
                'Sequential ensemble technique where each weak learner focuses on samples misclassified by earlier models, minimizing bias through weighted errors and learning rates.',
              tags: ['Boosting', 'Weak Learners', 'Sequential Learning', 'Learning Rate'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Boosting?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Boosting** is an ensemble learning technique where multiple **weak learners** are trained **sequentially**, and each new model focuses on correcting the errors made by previous models.',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Goal of Boosting',
                  text: 'Improve prediction accuracy by reducing **errors (bias)** and turning weak learners into a strong learner.',
                },
                {
                  type: 'heading',
                  text: 'Sequential Learning',
                },
                {
                  type: 'paragraph',
                  text: 'Unlike Bagging (where models are trained in parallel), models in Boosting are trained **one after another** because each model depends on the mistakes made by the previous one.',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-boosting-sequential.svg',
                  alt: 'Sequential Learning in Boosting',
                  title: 'Sequential Learning in Boosting',
                  caption: 'Errors from Model 1 guide Model 2, whose remaining errors guide Model 3, sequentially combining into a strong final prediction.',
                },
                {
                  type: 'heading',
                  text: 'Step-by-Step Boosting Process',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Assign **equal weights** to all training data points.',
                    'Train the first **weak learner** on the weighted dataset.',
                    'Evaluate predictions and identify misclassified data points.',
                    'Increase weights of misclassified points and decrease weights of correctly classified points.',
                    'Train the next weak learner on the updated weights, repeat, and combine all models via **weighted voting / weighted sum**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Core Concepts in Boosting',
                },
                {
                  type: 'heading',
                  text: '1. Weak Learners',
                },
                {
                  type: 'list',
                  items: [
                    'A **weak learner** performs only slightly better than random guessing (e.g., >50% accuracy in binary classification).',
                    'Usually simple models with high bias and low variance.',
                    'Individually weak, but together they form a **strong learner**.',
                    'Common example: **Decision Stump** (Decision Tree with `depth = 1`).',
                  ],
                },
                {
                  type: 'heading',
                  text: '2. Sample Weight Update',
                },
                {
                  type: 'list',
                  items: [
                    '**Incorrectly classified samples:** Weight **increases** so the next model gives them higher importance.',
                    '**Correctly classified samples:** Weight **decreases** because they are already classified properly.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Sample Weight Update Example (Model 2 focuses on B and D)',
                  headers: ['Sample', 'Actual', 'Predicted (Model 1)', 'Result', 'New Weight'],
                  rows: [
                    ['A', 'Yes', 'Yes', 'Correct', '↓ Decrease'],
                    ['B', 'No', 'Yes', 'Wrong', '↑ Increase'],
                    ['C', 'Yes', 'Yes', 'Correct', '↓ Decrease'],
                    ['D', 'No', 'Yes', 'Wrong', '↑ Increase'],
                  ],
                },
                {
                  type: 'heading',
                  text: '3. Weighted Error (Error Rate)',
                },
                {
                  type: 'formula',
                  label: 'Weighted Error Rate Formula',
                  expression: 'Weighted Error = \\frac{Sum of weights of misclassified samples}{Total sum of sample weights}',
                },
                {
                  type: 'heading',
                  text: '4. Learning Rate',
                },
                {
                  type: 'list',
                  items: [
                    'The **learning rate (`η`)** controls how much each newly trained tree contributes to the final prediction.',
                    '**Small learning rate** (`0.01`, `0.05`): Smaller contribution per tree, slower training, requires more trees, lower risk of overfitting.',
                    '**Large learning rate** (`0.5`, `1.0`): Larger contribution per tree, faster training, higher risk of overfitting.',
                    'Common practical values: `0.01`, `0.05`, `0.1`.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Working of Boosting (7-Step Visual)',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-boosting-working.svg',
                  alt: '7-Step Working of Boosting',
                  title: '7-Step Working of Boosting',
                  caption: 'From equal initial weights to error calculation, weight inflation, sequential learners, weighted voting, and a strong final boundary.',
                },
              ],
            },
            {
              id: 'ml-ensemble-adaboost',
              title: 'AdaBoost (Adaptive Boosting)',
              summary:
                'Adaptive Boosting algorithm with sample reweighting, learner weight αₜ calculation, worked classification and regression examples, and Scikit-Learn code.',
              tags: ['AdaBoost', 'Sample Weights', 'Decision Stump', 'Classification', 'Regression'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is AdaBoost?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**AdaBoost (Adaptive Boosting)** is a boosting algorithm that combines multiple **weak learners** (usually **Decision Stumps**, depth-1 trees) by sequentially adjusting **sample weights** so later learners focus on previously misclassified samples.',
                },
                {
                  type: 'heading',
                  text: 'Important Concepts in AdaBoost',
                },
                {
                  type: 'list',
                  items: [
                    '**Weak Learner:** Simple base model (typically a Decision Stump with `max_depth = 1`).',
                    '**Sample Weights (`wᵢ`):** Importance assigned to each training instance; initially `wᵢ = 1 / N`.',
                    '**Weighted Error (`εₜ`):** Total weight of misclassified points at iteration `t`.',
                    '**Learner Weight (`αₜ`):** Weight/trust given to weak learner `hₜ` based on its accuracy.',
                    '**Weighted Voting / Sum:** Final prediction combines all learners weighted by their `αₜ`.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Why AdaBoost?',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Converts multiple weak learners into one **strong learner**.',
                    'Automatically concentrates on **hard-to-predict samples**.',
                    'Simple and effective with very few hyperparameters.',
                    'Reduces bias while maintaining good generalization on clean data.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'AdaBoost – Working Steps',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Assign equal initial weight `wᵢ = 1 / N` to all `N` training samples.',
                    'Train weak learner `hₜ` on the weighted training data.',
                    'Compute the weighted error rate `εₜ` of learner `hₜ`.',
                    'Compute learner weight `αₜ` from `εₜ`.',
                    'Update sample weights `wᵢ`: increase weights for misclassified points and decrease weights for correctly classified points.',
                    'Normalize weights so their total sum equals `1`.',
                    'Repeat steps 2–6 for `T` boosting rounds.',
                    'Combine all learners using weighted voting (classification) or weighted sum (regression).',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Formulas Used in AdaBoost Classification',
                },
                {
                  type: 'formula',
                  label: '1. Weighted Error Rate (Classification)',
                  expression: 'ε_{t} = ∑_{i=1}^{N} w_{i} · 1(h_{t}(x_{i}) ≠ y_{i})',
                },
                {
                  type: 'formula',
                  label: '2. Learner Weight (Amount of Say)',
                  expression: 'α_{t} = \\frac{1}{2} ln(\\frac{1 - ε_{t}}{ε_{t}})',
                },
                {
                  type: 'formula',
                  label: '3. Update Sample Weights',
                  expression: 'w_{i}^{(new)} = w_{i}^{(old)} × e^{ -α_{t} · y_{i} · h_{t}(x_{i}) }',
                },
                {
                  type: 'list',
                  items: [
                    '**If prediction is correct (`hₜ(xᵢ) = yᵢ`):** `wᵢ^{(new)} = wᵢ^{(old)} × e^{-αₜ}` (weight decreases).',
                    '**If prediction is wrong (`hₜ(xᵢ) ≠ yᵢ`):** `wᵢ^{(new)} = wᵢ^{(old)} × e^{+αₜ}` (weight increases).',
                  ],
                },
                {
                  type: 'formula',
                  label: '4. Normalize Weights',
                  expression: 'w_{i}^{(norm)} = \\frac{w_{i}^{(new)}}{∑_{j=1}^{N} w_{j}^{(new)}}',
                },
                {
                  type: 'formula',
                  label: '5. Final Strong Classifier',
                  expression: 'H(x) = sign( ∑_{t=1}^{T} α_{t} · h_{t}(x) )',
                },
                {
                  type: 'heading',
                  text: 'Worked Example: AdaBoost Classification',
                },
                {
                  type: 'problem',
                  number: 'Example 1 (AdaBoost Classification, Steps 1–6)',
                  question:
                    'Given `N = 5` samples `(A, B, C, D, E)` with actual labels `y = [+1, +1, -1, +1, +1]` and initial weights `wᵢ = 1/5 = 0.20`, suppose weak learner `h₁` predicts `[+1, +1, +1, +1, +1]`. Compute `ε₁`, `α₁`, and the normalized weights for Round 2.',
                  steps: [
                    'Step 1 (Initial Weights): wᵢ = 1/5 = 0.20 for samples A, B, C, D, E',
                    'Step 2 (Identify Mistakes): Sample C (y = -1, h₁ = +1) is wrong; A, B, D, E are correct',
                    'Step 3 (Weighted Error): ε₁ = w_C = 0.20',
                    'Step 4 (Learner Weight): α₁ = \\frac{1}{2} ln(\\frac{1 - 0.20}{0.20}) = \\frac{1}{2} ln(4) = 0.693',
                    'Step 5 (Update Weights): Correct = 0.20 × e^{-0.693} = 0.10; Wrong (C) = 0.20 × e^{0.693} = 0.40; Total = 0.80',
                    'Step 6 (Normalize): A, B, D, E = \\frac{0.10}{0.80} = 0.125; C = \\frac{0.40}{0.80} = 0.500 (Sum = 1.000)',
                  ],
                  answer: 'ε₁ = 0.20, α₁ = 0.693; Normalized weights = [0.125, 0.125, 0.500, 0.125, 0.125]',
                },
                {
                  type: 'table',
                  title: 'AdaBoost Classification Round 1 Weight Update Table (C rises to 50% weight)',
                  headers: ['Sample', 'Actual (y)', 'Pred (h₁)', 'Status', 'Initial w', 'New w', 'Normalized w'],
                  rows: [
                    ['A', '+1', '+1', 'Correct', '0.20', '0.10', '0.125'],
                    ['B', '+1', '+1', 'Correct', '0.20', '0.10', '0.125'],
                    ['C', '-1', '+1', 'Wrong', '0.20', '0.40', '0.500'],
                    ['D', '+1', '+1', 'Correct', '0.20', '0.10', '0.125'],
                    ['E', '+1', '+1', 'Correct', '0.20', '0.10', '0.125'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Formulas Used in AdaBoost Regression',
                },
                {
                  type: 'formula',
                  label: '1. Weighted Error (MSE)',
                  expression: 'ε_{t} = \\frac{∑_{i=1}^{N} w_{i} · (y_{i} - h_{t}(x_{i}))^{2}}{∑_{i=1}^{N} w_{i}}',
                },
                {
                  type: 'formula',
                  label: '2. Learner Weight (αₜ)',
                  expression: 'α_{t} = \\frac{1}{2} ln(\\frac{1 - ε_{t}}{ε_{t}})',
                },
                {
                  type: 'formula',
                  label: '3. Update Rule',
                  expression: 'w_{i}^{(new)} = w_{i}^{(old)} × exp( α_{t} · (y_{i} - h_{t}(x_{i}))^{2} )',
                },
                {
                  type: 'formula',
                  label: '4. Normalize Weights',
                  expression: 'w_{i}^{(norm)} = \\frac{w_{i}^{(new)}}{∑_{j=1}^{N} w_{j}^{(new)}}',
                },
                {
                  type: 'formula',
                  label: '5. Final Strong Regressor',
                  expression: 'F_{T}(x) = ∑_{t=1}^{T} α_{t} · h_{t}(x)',
                },
                {
                  type: 'heading',
                  text: 'Worked Example: AdaBoost Regression',
                },
                {
                  type: 'table',
                  title: 'Sample Dataset for AdaBoost Regression Example',
                  headers: ['x', 'y (Actual)', 'Initial Weight (w = 1/N)', 'Round 1 Pred h₁(x) = 4', 'Squared Error (y - h₁)²'],
                  rows: [
                    ['1', '2', '0.20', '4', '4'],
                    ['2', '3', '0.20', '4', '1'],
                    ['3', '5', '0.20', '4', '1'],
                    ['4', '4', '0.20', '4', '0'],
                    ['5', '6', '0.20', '4', '4'],
                  ],
                },
                {
                  type: 'problem',
                  number: 'Example 2 (AdaBoost Regression Rounds 1–3)',
                  question:
                    'Using the 5 data points `(1, 2), (2, 3), (3, 5), (4, 4), (5, 6)` with initial weights `wᵢ = 0.20` and weak learners `h₁(x) = 4`, `h₂(x) = 5`, `h₃(x) = 3`, trace the weighted MSE across rounds and compute `F(2.5)`.',
                  steps: [
                    'Round 1 (h₁ = 4): ε₁ = 0.20 × (4 + 1 + 1 + 0 + 4) = 2.00',
                    'Round 2 (h₂ = 5): Weights shift toward largest Round-1 errors (x = 1 and x = 5) and compute new α₂',
                    'Round 3 (h₃ = 3): Weighted MSE reduces to ε₃ = 0.880 across the updated weights',
                    'Final Prediction at x = 2.5: F(2.5) = α₁ · h₁(2.5) + α₂ · h₂(2.5) + α₃ · h₃(2.5)',
                  ],
                  answer: 'Round 3 MSE = 0.880; raw unscaled log-odds formula yields F(2.5) = -10.227',
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Note on Regression Loss Scaling (AdaBoost.R2)',
                  text: 'In `sklearn.ensemble.AdaBoostRegressor` (AdaBoost.R2), individual errors are normalized to `[0, 1]` by dividing by the maximum residual `D` so that `εₜ < 0.5` always keeps `αₜ` positive.',
                },
                {
                  type: 'heading',
                  text: 'Sample Code (AdaBoost Classification & Regression)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Scikit-Learn AdaBoostClassifier and AdaBoostRegressor',
                  code: `from sklearn.datasets import load_breast_cancer, load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.ensemble import AdaBoostClassifier, AdaBoostRegressor
from sklearn.metrics import accuracy_score, mean_squared_error

# 1. Classification
data = load_breast_cancer()
X, y = data.data, data.target
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

clf = AdaBoostClassifier(n_estimators=50, learning_rate=1.0, random_state=42)
clf.fit(X_train, y_train)
y_pred = clf.predict(X_test)
print("AdaBoost Classification Accuracy:", accuracy_score(y_test, y_pred))

# 2. Regression
reg_data = load_diabetes()
X_r, y_r = reg_data.data, reg_data.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg = AdaBoostRegressor(n_estimators=50, learning_rate=1.0, random_state=42)
reg.fit(Xr_train, yr_train)
yr_pred = reg.predict(Xr_test)
print("AdaBoost Regression MSE:", mean_squared_error(yr_test, yr_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-gradient-boosting',
              title: 'Gradient Boosting',
              summary:
                'Sequential boosting framework that trains each new tree on the residual errors (negative gradients of the loss function) left by previous trees.',
              tags: ['Gradient Boosting', 'Residuals', 'Gradient Descent', 'Loss Function'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Gradient Boosting?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Gradient Boosting** is a sequential ensemble learning algorithm where each new weak learner (Decision Tree) is trained to predict and correct the **residual errors** made by previous models.',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Goal of Gradient Boosting',
                  text: 'Minimize prediction errors iteratively using **Gradient Descent**.',
                },
                {
                  type: 'heading',
                  text: 'Key Points',
                },
                {
                  type: 'list',
                  items: [
                    'Models are built **sequentially** (Tree 1, then Tree 2, then Tree 3...).',
                    'Each new tree learns from the **residuals (errors)** of the previous ensemble.',
                    'Each tree makes a small correction controlled by the **learning rate (`η`)**.',
                    'Works with any differentiable loss function (MSE for regression, Log Loss for classification).',
                    'Combines all trees into a single additive model.',
                    '**Popular variants:** XGBoost, LightGBM, and CatBoost.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Gradient Boosting Training Flow',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-gradient-boosting-flow.svg',
                  alt: 'Gradient Boosting Sequential Training Flow',
                  title: 'Gradient Boosting Sequential Training Flow',
                  caption: 'Tree 1 predicts initial values; Tree 2 fits errors from Tree 1; Tree 3 fits remaining errors, repeating for M trees.',
                },
                {
                  type: 'heading',
                  text: 'Gradient Boosting Prediction Flow',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-gradient-prediction.svg',
                  alt: 'Gradient Boosting Prediction Flow',
                  title: 'Gradient Boosting Prediction Flow',
                  caption: 'A new sample x_new passes through all weak learners, and their outputs are multiplied by learning rate η and added.',
                },
                {
                  type: 'formula',
                  label: 'Final Gradient Boosting Model Equation',
                  expression: 'F_{M}(x_{new}) = ∑_{m=1}^{M} η · h_{m}(x_{new})',
                },
                {
                  type: 'paragraph',
                  text: '**Final Model:** Stores all trained trees (`h₁, h₂, ..., h_M`) and adds their scaled outputs together during prediction.',
                },
                {
                  type: 'heading',
                  text: 'Gradient Boosting Code (Classification & Regression)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Scikit-Learn GradientBoostingClassifier & GradientBoostingRegressor',
                  code: `from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingClassifier, GradientBoostingRegressor
from sklearn.metrics import accuracy_score, mean_squared_error

# 1. Regression
housing = fetch_california_housing()
X_r, y_r = housing.data, housing.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg_model = GradientBoostingRegressor(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=3,
    random_state=42,
)
reg_model.fit(Xr_train, yr_train)
yr_pred = reg_model.predict(Xr_test)
print("MSE:", mean_squared_error(yr_test, yr_pred))

# 2. Classification
cancer = load_breast_cancer()
X_c, y_c = cancer.data, cancer.target
Xc_train, Xc_test, yc_train, yc_test = train_test_split(
    X_c, y_c, test_size=0.2, random_state=42
)

clf_model = GradientBoostingClassifier(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=3,
    random_state=42,
)
clf_model.fit(Xc_train, yc_train)
yc_pred = clf_model.predict(Xc_test)
print("Accuracy:", accuracy_score(yc_test, yc_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-xgboost',
              title: 'XGBoost (eXtreme Gradient Boosting)',
              summary:
                'Regularized, parallelized, and sparsity-aware gradient boosting library engineered for high speed and accuracy on structured data.',
              tags: ['XGBoost', 'Regularization', 'Parallel Split', 'Missing Values'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is XGBoost?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**XGBoost (eXtreme Gradient Boosting)** is an optimized, scalable implementation of Gradient Boosting designed for **speed, built-in regularization, automatic missing-value handling, and high accuracy**.',
                },
                {
                  type: 'heading',
                  text: 'Key Points',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Sequential Learning:** Builds trees one after another to minimize residuals and regularized loss.',
                    '**High Performance:** Uses second-order gradients (first and second derivatives) for faster, more accurate split finding.',
                    '**Regularization (L1 & L2):** Built-in `reg_alpha` (L1) and `reg_lambda` (L2) penalties reduce overfitting.',
                    '**Handles Missing Values Automatically:** Learns the best default split direction for missing values during training.',
                    '**Parallel Processing:** Parallelizes split finding across CPU cores and cache blocks.',
                    '**High Accuracy:** Widely used in tabular machine learning competitions and production systems.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Why XGBoost Came?',
                },
                {
                  type: 'list',
                  items: [
                    'Faster training compared to standard Gradient Boosting.',
                    'Lower memory usage via compressed cache-aware column blocks.',
                    'Better performance and scalability on large datasets.',
                    'Reduced overfitting using explicit L1/L2 tree regularization.',
                    'Improved prediction accuracy through post-pruning and weighted quantile sketch.',
                  ],
                },
                {
                  type: 'table',
                  title: 'XGBoost vs Standard Gradient Boosting',
                  headers: ['Feature', 'Standard Gradient Boosting', 'XGBoost'],
                  rows: [
                    ['Algorithm Basis', 'First-order gradient descent on residuals', 'Second-order (Gradient + Hessian)'],
                    ['Regularization', 'No built-in L1/L2 leaf penalties', 'Built-in L1 (Lasso) and L2 (Ridge) regularization'],
                    ['Training Speed', 'Slower (sequential split scans)', 'Very fast (parallel split finding)'],
                    ['Missing Values', 'Requires manual imputation beforehand', 'Handled automatically (sparsity-aware splitting)'],
                    ['Tree Pruning', 'Pre-pruning (greedy stopping)', 'Grows deep then prunes backward using γ'],
                    ['Performance', 'Good baseline accuracy', 'Higher accuracy and scalability'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'XGBoost – Classification & Regression Code',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'XGBClassifier and XGBRegressor Examples',
                  code: `from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, mean_squared_error
from xgboost import XGBClassifier, XGBRegressor

# 1. Classification
data = load_breast_cancer()
X_c, y_c = data.data, data.target
Xc_train, Xc_test, yc_train, yc_test = train_test_split(
    X_c, y_c, test_size=0.2, random_state=42
)

clf = XGBClassifier(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=3,
    eval_metric="mlogloss",
    random_state=42,
)
clf.fit(Xc_train, yc_train)
yc_pred = clf.predict(Xc_test)
print("XGBoost Accuracy:", accuracy_score(yc_test, yc_pred))

# 2. Regression
housing = fetch_california_housing()
X_r, y_r = housing.data, housing.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg = XGBRegressor(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=3,
    random_state=42,
)
reg.fit(Xr_train, yr_train)
yr_pred = reg.predict(Xr_test)
print("XGBoost MSE:", mean_squared_error(yr_test, yr_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-lightgbm',
              title: 'LightGBM',
              summary:
                'Fast, memory-efficient gradient boosting framework by Microsoft using leaf-wise tree growth, histogram binning, GOSS, and EFB.',
              tags: ['LightGBM', 'Leaf-wise Growth', 'Histogram', 'GOSS', 'EFB'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is LightGBM?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**LightGBM (Light Gradient Boosting Machine)** is a fast, memory-efficient gradient boosting framework developed by **Microsoft**, designed for high speed on large and high-dimensional datasets.',
                },
                {
                  type: 'heading',
                  text: 'Why LightGBM Came?',
                },
                {
                  type: 'list',
                  items: [
                    '**Very large datasets:** Level-wise trees spend too much time scanning every data point and feature split.',
                    '**High-dimensional data:** Large feature spaces create computational bottlenecks.',
                    '**Limited computational resources:** Need faster training with significantly lower memory consumption.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Goal of LightGBM',
                  text: 'Achieve **faster training speed with lower memory usage** while maintaining high predictive accuracy.',
                },
                {
                  type: 'heading',
                  text: 'How LightGBM Overcomes These Problems',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Leaf-wise Tree Growth & Histogram-Based Algorithms:** Buckets continuous features into histogram bins and grows whichever leaf minimizes loss most (`Best-first`).',
                    '**GOSS (Gradient-based One-Side Sampling):** Retains all large-gradient instances (big errors) and randomly downsamples small-gradient instances.',
                    '**EFB (Exclusive Feature Bundling):** Combines mutually exclusive sparse features into fewer dense features.',
                    '**Parallel & Distributed Training:** Scales efficiently across multiple CPU cores and machines.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Main Difference: Gradient Boosting vs XGBoost vs LightGBM',
                  headers: ['Aspect', 'Gradient Boosting', 'XGBoost', 'LightGBM'],
                  rows: [
                    ['Tree Growth Strategy', 'Level-wise', 'Level-wise', 'Leaf-wise (best-first split)'],
                    ['Split Finding', 'Exact greedy scan', 'Exact or quantile sketch', 'Histogram binning + GOSS'],
                    ['High-Dim Sparse Data', 'Slow', 'Moderate', 'Very Fast (EFB bundling)'],
                    ['Memory Usage', 'High', 'Moderate', 'Lowest'],
                    ['Training Speed on Big Data', 'Slow', 'Fast', 'Fastest'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Why Is LightGBM More Optimized?',
                  items: [
                    '**Leaf-wise growth** achieves lower error with fewer total leaves (tune `num_leaves` on small datasets to avoid overfitting).',
                    '**Histogram-based splitting** turns expensive data scans into fast bin lookups.',
                    '**GOSS & EFB** shrink effective sample counts and sparse feature dimensions without sacrificing accuracy.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'LightGBM – Classification & Regression Code',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'LGBMClassifier and LGBMRegressor Examples',
                  code: `from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, mean_squared_error
from lightgbm import LGBMClassifier, LGBMRegressor

# 1. Classification
data = load_breast_cancer()
X_c, y_c = data.data, data.target
Xc_train, Xc_test, yc_train, yc_test = train_test_split(
    X_c, y_c, test_size=0.2, random_state=42
)

clf = LGBMClassifier(
    n_estimators=100,
    learning_rate=0.1,
    num_leaves=31,
    random_state=42,
    verbose=-1,
)
clf.fit(Xc_train, yc_train)
yc_pred = clf.predict(Xc_test)
print("LightGBM Accuracy:", accuracy_score(yc_test, yc_pred))

# 2. Regression
housing = fetch_california_housing()
X_r, y_r = housing.data, housing.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg = LGBMRegressor(
    n_estimators=100,
    learning_rate=0.1,
    num_leaves=31,
    random_state=42,
    verbose=-1,
)
reg.fit(Xr_train, yr_train)
yr_pred = reg.predict(Xr_test)
print("LightGBM MSE:", mean_squared_error(yr_test, yr_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-catboost',
              title: 'CatBoost',
              summary:
                'Yandex gradient boosting library built for categorical features, preventing target leakage via Ordered Target Statistics and Ordered Boosting.',
              tags: ['CatBoost', 'Categorical Features', 'Ordered Boosting', 'Target Statistics'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is CatBoost?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**CatBoost (Categorical Boosting)** is a gradient boosting algorithm developed by **Yandex** that handles **categorical features natively** without manual encoding and reduces overfitting through **Ordered Boosting**.',
                },
                {
                  type: 'heading',
                  text: 'Why CatBoost Came?',
                },
                {
                  type: 'list',
                  items: [
                    '**Handling categorical data:** Most boosting algorithms require manual One-Hot Encoding or Target Encoding.',
                    '**Target leakage & overfitting:** Naive target encoding leaks the target label into training features.',
                    '**Slow training on large datasets:** High-cardinality one-hot columns slow down split finding.',
                    '**Manual encoding & heavy tuning:** Other frameworks often demand extensive preprocessing before training.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'How CatBoost Overcomes These Problems',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    '**Ordered Target Statistics:** Converts categorical values to numbers using random permutations and only **preceding rows**, preventing target leakage.',
                    '**Ordered Boosting:** Computes gradients for each sample using models trained without seeing that sample, reducing prediction shift.',
                    '**Optimized CPU / GPU Training:** Symmetric (oblivious) trees evaluate the same feature split across an entire tree level for very fast prediction.',
                    '**Better Accuracy with Minimal Tuning:** Strong default hyperparameters work well without heavy tuning.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'CatBoost – Classification & Regression Code',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'CatBoostClassifier and CatBoostRegressor Examples',
                  code: `from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, mean_squared_error
from catboost import CatBoostClassifier, CatBoostRegressor

# 1. Classification
data = load_breast_cancer()
X_c, y_c = data.data, data.target
Xc_train, Xc_test, yc_train, yc_test = train_test_split(
    X_c, y_c, test_size=0.2, random_state=42
)

clf = CatBoostClassifier(
    iterations=100,
    learning_rate=0.1,
    depth=6,
    verbose=0,
    random_seed=42,
)
clf.fit(Xc_train, yc_train)
yc_pred = clf.predict(Xc_test).ravel()
print("CatBoost Accuracy:", accuracy_score(yc_test, yc_pred))

# 2. Regression
housing = fetch_california_housing()
X_r, y_r = housing.data, housing.target
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg = CatBoostRegressor(
    iterations=100,
    learning_rate=0.1,
    depth=6,
    verbose=0,
    random_seed=42,
)
reg.fit(Xr_train, yr_train)
yr_pred = reg.predict(Xr_test)
print("CatBoost MSE:", mean_squared_error(yr_test, yr_pred))`,
                },
              ],
            },
            {
              id: 'ml-ensemble-stacking',
              title: 'Stacking (Stacked Generalization)',
              summary:
                'Two-level ensemble architecture combining heterogeneous Level-0 base models via Out-of-Fold (OOF) predictions trained by a Level-1 Meta-Model.',
              tags: ['Stacking', 'Meta-Model', 'Level-0', 'Level-1', 'OOF Predictions'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is Stacking?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: '**Stacking (Stacked Generalization)** is an ensemble technique that trains multiple **diverse base models (Level-0)** on the same dataset and uses a **Meta-Model (Level-1)** to combine their predictions into the final prediction.',
                },
                {
                  type: 'formula',
                  label: 'Stacking Equation',
                  expression: 'Stacking = Base Models (Level-0) + Meta-Model (Level-1) -> Final Prediction',
                },
                {
                  type: 'heading',
                  text: 'Why Stacking?',
                },
                {
                  type: 'list',
                  items: [
                    'Combines genuinely **different algorithms** (e.g., Neural Network + Decision Tree + SVM).',
                    'A **Meta-Model** learns the optimal way to weight and combine base model outputs.',
                    'Captures strengths of diverse models while compensating for individual weaknesses.',
                    'Often delivers higher predictive performance than any individual base model.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'How Stacking Works',
                },
                {
                  type: 'image',
                  src: '/images/ml/ensemble-stacking-working.svg',
                  alt: 'Working of Stacking (Level-0 Base Models + Level-1 Meta-Model)',
                  title: 'Working of Stacking (Level-0 Base Models + Level-1 Meta-Model)',
                  caption: 'Diverse Level-0 models produce predictions (Pred 1, Pred 2, Pred 3) that become input features for the Level-1 Meta-Model.',
                },
                {
                  type: 'table',
                  title: 'Key Components of Stacking',
                  headers: ['Component', 'Role in Stacking', 'Typical Examples'],
                  rows: [
                    ['Level-0 Models (Base Models)', 'Diverse models trained directly on the original features', 'Decision Tree, SVM, KNN, Random Forest, MLP'],
                    ['Level-1 Model (Meta-Model)', 'Trained on Out-of-Fold (OOF) predictions from base models', 'Logistic Regression, Ridge Regression, Gradient Boosting'],
                    ['Final Output', 'Prediction produced by passing base outputs into the Meta-Model', 'Final class label or numeric prediction'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Training Flow (Using Out-of-Fold Predictions)',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Split training data into `K` cross-validation folds.',
                    'Train each base model on `K - 1` folds and predict on the remaining held-out fold.',
                    'Combine held-out predictions across all `K` folds to form **Out-of-Fold (OOF) predictions**.',
                    'Use OOF predictions from all base models as inputs to train the **Level-1 Meta-Model**.',
                    'Retrain all Level-0 base models on the full training dataset for test-time inference.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Why OOF (Out-of-Fold) Predictions?',
                  text: 'OOF predictions **prevent data leakage** when training the Meta-Model because every base prediction comes from data the base model did not see during fold training.',
                },
                {
                  type: 'heading',
                  text: 'Prediction Flow (At Test Time)',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Take a new unseen test sample `x_new`.',
                    'Pass `x_new` through every trained Level-0 base model (`Pred 1, Pred 2, ..., Pred N`).',
                    'Feed those base predictions into the trained Level-1 Meta-Model.',
                    'Output the **Final Prediction**.',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Advantages & Limitations',
                },
                {
                  type: 'table',
                  title: 'Advantages and Limitations of Stacking',
                  headers: ['Advantages', 'Limitations'],
                  rows: [
                    ['1. Usually achieves higher accuracy than any single base model.', '1. Higher training time & complexity (requires K-fold cross-validation + meta-model).'],
                    ['2. Combines heterogeneous algorithms smoothly (linear, tree, kernel, neural).', '2. Harder to interpret and debug than a single model.'],
                    ['3. Learns optimal combination weights automatically.', ''],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Stacking Code (Scikit-Learn)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Scikit-Learn StackingClassifier Example',
                  code: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import StackingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score

data = load_breast_cancer()
X, y = data.data, data.target
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Level-0 diverse base models
base_models = [
    ("rf", RandomForestClassifier(n_estimators=50, random_state=42)),
    ("dt", DecisionTreeClassifier(max_depth=4, random_state=42)),
    ("svm", SVC(probability=True, random_state=42)),
]

# Level-1 meta-model
meta_model = LogisticRegression(max_iter=1000)

stack_clf = StackingClassifier(
    estimators=base_models,
    final_estimator=meta_model,
    cv=5,
)

stack_clf.fit(X_train, y_train)
y_pred = stack_clf.predict(X_test)
print("Stacking Accuracy:", accuracy_score(y_test, y_pred))`,
                },
              ],
            },
          ],
        },
        {
          id: 'ml-kmeans',
          title: '13. K-Means Clustering',
          description: 'K-Means Clustering.',
          tags: ['K-Means Clustering'],
          concepts: [],
        },
        {
          id: 'ml-hierarchical-clustering',
          title: '14. Hierarchical Clustering',
          description: 'Hierarchical Clustering.',
          tags: ['Hierarchical Clustering'],
          concepts: [],
        },
        {
          id: 'ml-dbscan',
          title: '15. DBSCAN',
          description: 'DBSCAN.',
          tags: ['DBSCAN'],
          concepts: [],
        },
        {
          id: 'ml-dimensionality-reduction',
          title: '16. Dimensionality Reduction',
          description: 'Principal Component Analysis (PCA) and Linear Discriminant Analysis (LDA).',
          tags: ['PCA', 'LDA'],
          concepts: [],
        },
        {
          id: 'ml-association-rules',
          title: '17. Association Rule Learning',
          description: 'Association Rule Learning.',
          tags: ['Association Rule Learning'],
          concepts: [],
        },
        {
          id: 'ml-model-optimization',
          title: '18. Model Optimization',
          description: 'Overfitting, Underfitting, Bias-Variance Tradeoff, Regularization (L1 Lasso, L2 Ridge), Cross-Validation, and Hyperparameter Tuning (Grid Search, Random Search).',
          tags: ['Overfitting', 'Underfitting', 'Bias-Variance Tradeoff', 'L1 Lasso', 'L2 Ridge', 'Cross-Validation', 'Grid Search', 'Random Search'],
          concepts: [],
        },
        {
          id: 'ml-model-evaluation',
          title: '19. Model Evaluation',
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
          description:
            'Overview & Attention Mechanism, Types of Attention Mechanisms, Transformer Working (Phase 1 to Phase 4), PyTorch/HuggingFace Code, and Types of Transformers.',
          tags: [
            'Transformers',
            'Types of Attention Mechanisms',
            'Self-Attention',
            'Multi-Head Attention',
            'Masked Self-Attention',
            'Cross-Attention',
            'Transformer Working',
            'BERT',
            'GPT',
            'PyTorch',
          ],
          concepts: [
            {
              id: 'dl-transformer-overview',
              title: 'Overview & Attention Mechanism',
              summary:
                'Why Transformers replaced RNNs/LSTMs, Attention mechanism (Q, K, V), Scaled Dot-Product formula, worked example on "The cat is hungry.", and overview table of attention types.',
              tags: ['Overview', 'Attention Mechanism', 'Q K V', 'RNN vs Transformer'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is a Transformer?',
                },
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'Definition',
                  text: 'A **Transformer** is a deep learning architecture that uses **attention mechanisms** to understand relationships between tokens in a sequence and perform tasks such as text generation, translation, and summarization.',
                },
                {
                  type: 'heading',
                  text: 'Why Transformers? (Limitations of RNN & LSTM)',
                },
                {
                  type: 'paragraph',
                  text: 'Transformers were introduced to overcome the limitations of RNNs and LSTMs:',
                },
                {
                  type: 'table',
                  title: 'RNN & LSTM vs Transformer',
                  headers: ['Limitation', 'RNN & LSTM', 'How Transformer Solves It'],
                  rows: [
                    ['Sequential Processing', 'Processes tokens one by one.', 'Processes tokens in parallel during training.'],
                    ['Long-Range Dependencies', 'Struggles to understand relationships between distant words.', 'Uses Self-Attention to connect distant words directly.'],
                    ['Information Loss', 'Information is passed from one hidden state to another; earlier information may be lost.', 'Uses attention to directly access relevant information from other tokens instead of passing through successive hidden states.'],
                    ['Slow Training', 'Processing tokens one by one takes more time.', 'Parallel processing reduces training time.'],
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Main Reason',
                  text: 'Transformers replace recurrence with **attention mechanisms** to achieve better context understanding, parallel processing, and improved long-range dependency learning.',
                },
                {
                  type: 'heading',
                  text: 'Attention Mechanism',
                },
                {
                  type: 'paragraph',
                  text: '**Attention Mechanism** is a technique that helps a model focus on relevant information by assigning different **importance weights** to tokens in a sequence.',
                },
                {
                  type: 'list',
                  title: 'Why Attention?',
                  items: [
                    'Identifies important information in a sequence.',
                    'Captures relationships between distant tokens.',
                    'Reduces dependence on a single hidden state.',
                    'Improves contextual understanding.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Key Components (Q, K, V)',
                  headers: ['Component', 'Purpose'],
                  rows: [
                    ['Query (Q)', 'What information am I looking for?'],
                    ['Key (K)', 'What information can I match with the query?'],
                    ['Value (V)', 'What information can I provide?'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'How Attention Works',
                },
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Generate **Query**, **Key**, and **Value** vectors.',
                    'Compare Query with Keys to calculate attention scores.',
                    'Scale the attention scores.',
                    'Apply **Softmax** to obtain attention weights.',
                    'Multiply attention weights with corresponding Value vectors.',
                    'Sum the weighted Values to produce the attention output.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Attention Formula',
                  expression: 'Attention(Q, K, V) = softmax(\\frac{Q K^{T}}{\\sqrt{d_{k}}}) V',
                },
                {
                  type: 'list',
                  title: 'Where',
                  items: [
                    '**`Q`:** Query matrix',
                    '**`K`:** Key matrix',
                    '**`V`:** Value matrix',
                    '**`d_k`:** Dimension of Key vectors',
                  ],
                },
                {
                  type: 'heading',
                  text: 'Example: "The cat is hungry."',
                },
                {
                  type: 'image',
                  src: '/images/dl/transformer-orig-1.png',
                  alt: 'Attention worked example for The cat is hungry showing Q, K, V, scores, softmax weights, and final output',
                  title: 'Attention Worked Example: "The cat is hungry."',
                  caption: 'Original step-by-step calculation showing how the word "cat" contributes most (weight 0.610) to the representation of "hungry", yielding Z = [2.361, 1.527].',
                },
                {
                  type: 'table',
                  title: 'Types of Attention in Transformers',
                  headers: ['Type', 'Purpose'],
                  rows: [
                    ['Self-Attention', 'Captures relationships within the same sequence.'],
                    ['Multi-Head Attention', 'Captures multiple relationships using parallel attention heads.'],
                    ['Masked Self-Attention', 'Prevents access to future tokens.'],
                    ['Cross-Attention', 'Captures relationships between two different sequences.'],
                  ],
                },
              ],
            },
            {
              id: 'dl-types-of-attention',
              title: 'Types of Attention Mechanisms',
              summary:
                'Self-Attention, Multi-Head Attention, Masked Self-Attention, and Cross-Attention mechanisms with formulas and worked examples.',
              tags: ['Self-Attention', 'Multi-Head Attention', 'Masked Self-Attention', 'Cross-Attention'],
              blocks: [
                {
                  type: 'table',
                  title: 'Types of Attention Mechanisms in Transformers',
                  headers: ['Type', 'Purpose'],
                  rows: [
                    ['1. Self-Attention', 'Captures relationships within the same sequence.'],
                    ['2. Multi-Head Attention', 'Captures multiple relationships using parallel attention heads.'],
                    ['3. Masked Self-Attention', 'Prevents access to future tokens.'],
                    ['4. Cross-Attention', 'Captures relationships between two different sequences.'],
                  ],
                },
              ],
              subConcepts: [
                {
                  id: 'dl-transformer-self-attention',
                  title: 'Self-Attention',
                  summary:
                    'Helps each token understand its context by attending to every relevant token within the same sequence, illustrated with the "Cats drink milk" example.',
                  tags: ['Self-Attention', 'Scaled Dot-Product'],
                  blocks: [
                    {
                      type: 'heading',
                      text: '1. Self-Attention',
                    },
                    {
                      type: 'callout',
                      variant: 'important',
                      title: 'Definition',
                      text: '**Self-Attention** is a mechanism that helps each token understand its context by focusing on relevant tokens **within the same sequence**.',
                    },
                    {
                      type: 'list',
                      ordered: true,
                      title: 'Working',
                      items: [
                        '**Generate Q, K, V:** Convert each input embedding into Query, Key, and Value vectors.',
                        '**Calculate Attention Scores:** Compare each Query with all Keys using the dot product.',
                        '**Scaling:** Divide the scores by `√d_k` to stabilize calculations.',
                        '**Softmax:** Convert scaled scores into attention weights.',
                        '**Weighted Values:** Multiply attention weights with corresponding Value vectors.',
                        '**Final Output:** Sum the weighted Values to obtain a contextual representation.',
                      ],
                    },
                    {
                      type: 'formula',
                      label: 'Self-Attention Formula',
                      expression: 'Attention(Q, K, V) = Softmax(\\frac{Q K^{T}}{\\sqrt{d_{k}}}) V',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-2.png',
                      alt: 'Self-Attention numerical example for Cats drink milk and Why for Every Token diagram',
                      title: 'Self-Attention Numerical Example: "Cats drink milk"',
                      caption: 'Original step-by-step Self-Attention example computing Z = [2.144, 2.868] for "drink" and illustrating why every token receives its own contextual vector.',
                    },
                  ],
                },
                {
                  id: 'dl-transformer-multihead-attention',
                  title: 'Multi-Head Attention',
                  summary:
                    'Uses parallel attention heads (head₁..headₕ) so each head captures distinct grammatical, semantic, and relational context simultaneously.',
                  tags: ['Multi-Head Attention', 'Parallel Heads', 'Concat'],
                  blocks: [
                    {
                      type: 'heading',
                      text: '2. Multi-Head Attention',
                    },
                    {
                      type: 'callout',
                      variant: 'important',
                      title: 'Definition',
                      text: '**Multi-Head Attention** is a mechanism that uses multiple attention heads in parallel, where each head can focus on different relationships and contextual information in the same input sequence.',
                    },
                    {
                      type: 'list',
                      title: 'Different Heads May Focus On',
                      items: [
                        '**Head 1:** Subject information.',
                        '**Head 2:** Action or verb information.',
                        '**Head 3:** Object information.',
                        '**Head 4:** Grammatical relationships.',
                        '**Head 5:** Semantic relationships.',
                        '**Head 6:** Long-distance dependencies.',
                        '**Head 7:** Pronoun references.',
                        '**Head 8:** Contextual relationships.',
                      ],
                    },
                    {
                      type: 'list',
                      title: 'Example: "The cat drinks milk because it is hungry."',
                      items: [
                        '**Head 1 – Subject:** Focuses on who performs the action (`cat`).',
                        '**Head 2 – Action:** Focuses on what action is performed (`drinks`).',
                        '**Head 3 – Object:** Focuses on what is being consumed (`milk`).',
                        '**Head 4 – Reference:** Focuses on what `it` refers to (`cat`).',
                        '**Head 5 – Reason:** Focuses on why the action occurs (`hungry`).',
                      ],
                    },
                    {
                      type: 'list',
                      ordered: true,
                      title: 'Working',
                      items: [
                        'Generate `Q, K, V` for each head: `Q_i = X W_{Q_i}`, `K_i = X W_{K_i}`, `V_i = X W_{V_i}`.',
                        'Compute scaled dot-product attention for each head.',
                        'Get output from each head `Z_i`.',
                        'Concatenate all head outputs.',
                        'Apply final linear transformation `W_O`.',
                      ],
                    },
                    {
                      type: 'formula',
                      label: 'Individual Head Formula',
                      expression: 'head_{i} = Softmax(\\frac{Q_{i} K_{i}^{T}}{\\sqrt{d_{k}}}) V_{i}',
                    },
                    {
                      type: 'formula',
                      label: 'Multi-Head Attention Formula',
                      expression: 'MultiHead = Concat(head_{1}, …, head_{h}) W_{O}',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-3.png',
                      alt: 'Multi-Head Attention Visual Flow h=2 and Numerical Example with Z1 and Z2',
                      title: 'Multi-Head Attention Visual Flow (h = 2) & Numerical Example',
                      caption: 'Original visual flow and 2-head concatenation numerical example showing Z₁, Z₂, Concat(Z₁, Z₂), and final output O = [2.144, 2.868, 1.250, 3.420].',
                    },
                  ],
                },
                {
                  id: 'dl-transformer-masked-attention',
                  title: 'Masked Self-Attention',
                  summary:
                    'Causal upper-triangular masking (-∞) used in autoregressive decoders so each token attends only to itself and earlier tokens.',
                  tags: ['Masked Self-Attention', 'Causal Mask', 'Decoder'],
                  blocks: [
                    {
                      type: 'heading',
                      text: '3. Masked Self-Attention',
                    },
                    {
                      type: 'callout',
                      variant: 'important',
                      title: 'Definition',
                      text: '**Masked Self-Attention** is the variant of self-attention that allows each token to attend only to **itself and previous tokens** while preventing it from accessing future tokens.',
                    },
                    {
                      type: 'list',
                      title: 'Why Masking?',
                      items: [
                        'Used in the decoder for **sequence generation** (e.g., text generation).',
                        'Prevents the model from seeing future words and keeps generation **causal (left-to-right)**.',
                      ],
                    },
                    {
                      type: 'heading',
                      text: 'Example: Statement "The cat is hungry"',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-4.png',
                      alt: 'Token attendance table for The cat is hungry under causal masking',
                      title: 'Causal Attendance Table: "The cat is hungry"',
                      caption: 'Each token can only attend to itself and earlier tokens.',
                    },
                    {
                      type: 'list',
                      ordered: true,
                      title: 'Working of Masked Self-Attention',
                      items: [
                        '**Generate Q, K, V:** Generate Query, Key, and Value vectors from the same input sequence (`Q = XW_Q, K = XW_K, V = XW_V`).',
                        '**Calculate Attention Scores:** Compare Queries with Keys using dot product (`S = Q Kᵀ`).',
                        '**Scale the Scores:** Divide attention scores by the square root of the key dimension (`S\' = S / √d_k`).',
                        '**Apply Mask:** Add causal mask matrix `M` to block future tokens (`S_masked = S\' + M`).',
                        '**Apply Softmax:** Convert masked scores into attention weights (`A = Softmax(S_masked)`). Future tokens receive zero attention weight.',
                        '**Generate Final Output:** Multiply attention weights with Value vectors (`Z = A V`).',
                      ],
                    },
                    {
                      type: 'formula',
                      label: 'Masked Self-Attention Formula',
                      expression: 'Attention(Q, K, V) = Softmax(\\frac{Q K^{T}}{\\sqrt{d_{k}}} + M) V',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-5.png',
                      alt: 'Masked Self-Attention Example for The cat is and Causal Mask Matrices M3 and M4',
                      title: 'Masked Self-Attention — Example & Mask Structure',
                      caption: 'Original mask structure (M₃, M₄, General Rule) and complete step-by-step solution for token "is" yielding Z_is = [1.211, 1.578].',
                    },
                  ],
                },
                {
                  id: 'dl-transformer-cross-attention',
                  title: 'Cross-Attention',
                  summary:
                    'Connects two sequences in an Encoder–Decoder Transformer by matching Decoder Queries (Q) with Encoder Keys (K) and Values (V).',
                  tags: ['Cross-Attention', 'Encoder-Decoder'],
                  blocks: [
                    {
                      type: 'heading',
                      text: '4. Cross-Attention',
                    },
                    {
                      type: 'callout',
                      variant: 'important',
                      title: 'Definition',
                      text: '**Cross-Attention** is a mechanism that allows tokens from one sequence to attend to tokens from another sequence to obtain relevant contextual information.',
                    },
                    {
                      type: 'list',
                      title: 'In an Encoder–Decoder Transformer',
                      items: [
                        '**Query (`Q`):** Comes from the **decoder**.',
                        '**Key (`K`):** Comes from the **encoder output**.',
                        '**Value (`V`):** Comes from the **encoder output**.',
                      ],
                    },
                    {
                      type: 'list',
                      ordered: true,
                      title: 'Working of Cross-Attention',
                      items: [
                        '**Generate Query:** `Q = X_decoder W_Q`.',
                        '**Generate Key and Value:** `K = X_encoder W_K`, `V = X_encoder W_V`.',
                        '**Calculate Attention Scores:** `S = Q Kᵀ`.',
                        '**Scale the Scores:** `S\' = S / √d_k`.',
                        '**Apply Softmax:** `A = Softmax(S\')`.',
                        '**Generate Final Output:** `Z = A V`.',
                      ],
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-6.png',
                      alt: 'Cross-Attention block connecting Encoder Output K, V and Decoder Input Q',
                      title: 'Cross-Attention Block Diagram',
                      caption: 'Encoder output provides K and V while Decoder input provides Q into the Cross-Attention layer.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'dl-transformer-working',
              title: 'Transformer Working',
              summary:
                'Step-by-step Transformer architecture across Phase-1 (Input Processing), Phase-2 (Encoder), Phase-3 (Decoder Input Processing), and Phase-4 (Decoder & Output Processing).',
              tags: ['Transformer Working', 'Phase-1', 'Phase-2', 'Phase-3', 'Phase-4'],
              blocks: [
                {
                  type: 'image',
                  src: '/images/dl/transformer-orig-7.png',
                  alt: 'Complete Transformer Encoder-Decoder Architecture Diagram',
                  title: 'Full Transformer Architecture (Encoder–Decoder)',
                  caption: 'End-to-end architecture showing Input/Output Embeddings, Positional Encodings, N× Encoder Layers, N× Decoder Layers, Linear, and Softmax.',
                },
              ],
              subConcepts: [
                {
                  id: 'dl-transformer-phase1',
                  title: 'Phase-1: Input Processing',
                  summary:
                    'Complete Encoder–Decoder Transformer diagram plus Input Processing: Tokenization, Token Embedding, Positional Encoding, and X = TokenEmbedding + PositionalEncoding.',
                  tags: ['Phase-1', 'Input Processing', 'Tokenization', 'Positional Encoding'],
                  blocks: [
                    {
                      type: 'heading',
                      text: 'Transformer Working Step-by-Step',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-7.png',
                      alt: 'Complete Transformer Encoder-Decoder Architecture Diagram',
                      title: 'Full Transformer Architecture (Encoder–Decoder)',
                      caption: 'End-to-end architecture showing Input/Output Embeddings, Positional Encodings, N× Encoder Layers, N× Decoder Layers, Linear, and Softmax.',
                    },
                    {
                      type: 'heading',
                      text: 'Phase-1: Input Processing',
                    },
                    {
                      type: 'paragraph',
                      text: 'Input processing converts raw text into numerical representations that the Transformer can understand. It consists of **three steps**:',
                    },
                    {
                      type: 'list',
                      ordered: true,
                      items: [
                        '**Tokenization:** Splitting input text into smaller units called tokens and converting them into token IDs using a vocabulary.',
                        '**Token Embedding:** Converting each token ID into a dense numerical vector that represents learned information about the token.',
                        '**Positional Encoding:** Adding information about the position of each token in the input sequence.',
                      ],
                    },
                    {
                      type: 'table',
                      title: 'Token Embedding Example (Assume Embedding Dimension = 4)',
                      headers: ['Token', 'Token ID', 'Embedding'],
                      rows: [
                        ['Cats', '105', '[0.2, 0.5, 0.1, 0.3]'],
                        ['drink', '210', '[0.4, 0.1, 0.6, 0.2]'],
                        ['milk', '320', '[0.3, 0.7, 0.2, 0.5]'],
                      ],
                    },
                    {
                      type: 'paragraph',
                      text: 'These embedding vectors are learned during training.',
                    },
                    {
                      type: 'callout',
                      variant: 'note',
                      title: 'Why Positional Encoding Is Required',
                      text: 'Transformers process tokens in parallel, and self-attention alone does not inherently understand word order. **"Cats chase dogs."** and **"Dogs chase cats."** contain the same words but have different meanings because of their positions.',
                    },
                    {
                      type: 'formula',
                      label: 'Final Input Representation',
                      expression: 'X = TokenEmbedding + PositionalEncoding',
                    },
                  ],
                },
                {
                  id: 'dl-transformer-phase2',
                  title: 'Phase-2: Encoder',
                  summary:
                    '6 stacked Encoder blocks (Multi-Head Self-Attention, Residual Add & LayerNorm, Feed Forward Network) plus complete worked 2×2 matrix example.',
                  tags: ['Phase-2', 'Encoder', 'LayerNorm', 'FFN'],
                  blocks: [
                    {
                      type: 'heading',
                      text: 'Phase-2: Encoder (6 Stacked Encoder Blocks)',
                    },
                    {
                      type: 'paragraph',
                      text: 'The Encoder processes the input sequence and generates contextual representations of each token by understanding its relationships with other tokens. The original Transformer contains **6 encoder blocks** (`Encoder 1 → Encoder 2 → Encoder 3 → Encoder 4 → Encoder 5 → Encoder 6`).',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-8.png',
                      alt: 'Encoder Block step-by-step component flowchart',
                      title: 'Encoder Block Step-by-Step Flow',
                      caption: 'Input Embeddings + Positional Encoding -> Multi-Head Self-Attention -> Add & Norm -> Feed Forward -> Add & Norm -> Encoder Output.',
                    },
                    {
                      type: 'heading',
                      text: '2.1 Multi-Head Self-Attention',
                    },
                    {
                      type: 'paragraph',
                      text: 'Allows each token to attend to all tokens in the input sequence using multiple attention heads to capture different contextual relationships (`Q = XW_Q, K = XW_K, V = XW_V`). Output: Context-aware representations of all input tokens.',
                    },
                    {
                      type: 'formula',
                      label: 'Multi-Head Self-Attention Output',
                      expression: 'MultiHead = Concat(head_{1}, …, head_{h}) W_{O}',
                    },
                    {
                      type: 'heading',
                      text: '2.2 Add & Layer Normalization',
                    },
                    {
                      type: 'paragraph',
                      text: '**Add & Layer Normalization** consists of two operations performed after Multi-Head Self-Attention and after the Feed Forward Neural Network:',
                    },
                    {
                      type: 'formula',
                      label: '1. Add (Residual Connection) — preserves original info & helps train deeper networks',
                      expression: 'R = X + F(X)',
                    },
                    {
                      type: 'formula',
                      label: '2. Layer Normalization — maintains stable values & improves training stability',
                      expression: 'LayerNorm(R) = γ \\frac{R - μ}{\\sqrt{σ^{2} + ε}} + β',
                    },
                    {
                      type: 'formula',
                      label: 'Combined Add & Norm Formula',
                      expression: 'Output = LayerNorm(X + F(X))',
                    },
                    {
                      type: 'heading',
                      text: '2.3 Feed Forward Neural Network (FFNN)',
                    },
                    {
                      type: 'paragraph',
                      text: 'A Feed Forward Neural Network processes each token\'s contextual representation independently (`Input (512) -> Linear (2048) -> ReLU -> Linear (512) -> Output (512)`) to learn complex, nonlinear features.',
                    },
                    {
                      type: 'formula',
                      label: 'Feed Forward Formula',
                      expression: 'FFN(x) = ReLU(x W_{1} + b_{1}) W_{2} + b_{2}',
                    },
                    {
                      type: 'paragraph',
                      text: '**2.4 Add & Layer Normalization:** Again, add the FFNN input to its output and apply Layer Normalization. **2.5 Encoder Output:** Passes through 6 Encoder blocks; final output provides Keys and Values for Cross-Attention.',
                    },
                    {
                      type: 'heading',
                      text: 'Encoder Worked Numerical Example',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-9.png',
                      alt: 'Encoder worked matrix example steps 1 to 8 from Given matrices to Final X_out',
                      title: 'Encoder Numerical Example (Steps 1–8)',
                      caption: 'Original complete matrix calculation covering Q/K/V, Attention, Add & Norm (R₁, LN), Feed Forward Network (H, ReLU, F), and final X_out.',
                    },
                  ],
                },
                {
                  id: 'dl-transformer-phase3',
                  title: 'Phase-3: Decoder Input Processing',
                  summary:
                    'Preparing shifted-right target tokens ([BOS] prefix), Decoder token embeddings (dim = 4), and positional encoding X_decoder = E + PE.',
                  tags: ['Phase-3', 'Decoder Input', 'Shifted Right'],
                  blocks: [
                    {
                      type: 'heading',
                      text: 'Phase-3: Decoder Input Processing',
                    },
                    {
                      type: 'paragraph',
                      text: 'Decoder Input Processing prepares previously generated target tokens in **three main steps**:',
                    },
                    {
                      type: 'heading',
                      text: 'S1. Shifted Right Output',
                    },
                    {
                      type: 'paragraph',
                      text: 'Shifting the target sequence one position to the right by adding a beginning-of-sequence token `[BOS]` and removing the final `[EOS]` token from decoder input. **Purpose:** To train the decoder to predict the next token based on previous tokens.',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-10.png',
                      alt: 'Shifted right decoder input and expected target alignment for I love India in Telugu',
                      title: 'Shifted Right Output Example ("I love India")',
                      caption: 'Original diagram aligning Decoder Input ([BOS] నాకు భారత్ అంటే ఇష్టం) with Expected Output (నాకు భారత్ అంటే ఇష్టం [EOS]).',
                    },
                    {
                      type: 'heading',
                      text: 'S2. Token Embedding & S3. Positional Encoding',
                    },
                    {
                      type: 'table',
                      title: 'Decoder Token Embedding Example (Assume Embedding Dimension = 4)',
                      headers: ['Token', 'ID', 'Embedding'],
                      rows: [
                        ['[BOS]', '1', '[0.1, 0.2, 0.3, 0.4]'],
                        ['నాకు', '12', '[0.2, 0.4, 0.1, 0.3]'],
                        ['భారత్', '25', '[0.3, 0.1, 0.5, 0.2]'],
                        ['అంటే', '32', '[0.4, 0.2, 0.3, 0.1]'],
                        ['ఇష్టం', '45', '[0.5, 0.3, 0.2, 0.1]'],
                      ],
                    },
                    {
                      type: 'formula',
                      label: 'Decoder Input Positional Encoding Formula',
                      expression: 'X_{decoder} = E + PE',
                    },
                    {
                      type: 'list',
                      title: 'Example: First Token at Position 0',
                      items: [
                        '**`E`:** `[0.1, 0.2, 0.3, 0.4]`',
                        '**`PE`:** `[0, 1, 0, 1]`',
                        '**`X = E + PE`:** `[0.1, 1.2, 0.3, 1.4]`',
                      ],
                    },
                  ],
                },
                {
                  id: 'dl-transformer-phase4',
                  title: 'Phase-4: Decoder & Output Processing',
                  summary:
                    '6 stacked Decoder blocks (Masked Multi-Head Self-Attention, Cross-Attention, FFN, Add & Norm) plus Output Processing (Linear, Softmax, Next Token Prediction, Detokenization).',
                  tags: ['Phase-4', 'Decoder', 'Output Processing', 'Detokenization'],
                  blocks: [
                    {
                      type: 'heading',
                      text: 'Phase-4: Decoder (6 Stacked Decoder Blocks)',
                    },
                    {
                      type: 'paragraph',
                      text: 'The **Decoder** generates the output sequence by predicting the next token using the **Encoder output** and **previous output tokens** (`Decoder 1 → Decoder 2 → Decoder 3 → Decoder 4 → Decoder 5 → Decoder 6`).',
                    },
                    {
                      type: 'image',
                      src: '/images/dl/transformer-orig-11.png',
                      alt: 'Decoder block diagram showing Masked Self-Attention, Add & Norm, Cross-Attention, Feed Forward Network, and Decoder Output',
                      title: 'Decoder Components Flow',
                      caption: 'Original Decoder block showing Masked Self-Attention, Cross-Attention (receiving Encoder Output), Feed Forward Network (FFN), and Layer Norms.',
                    },
                    {
                      type: 'list',
                      ordered: true,
                      title: 'Decoder Components (4.1 – 4.6)',
                      items: [
                        '**4.1 Masked Multi-Head Self-Attention:** Takes decoder embeddings and a causal mask; computes Q/K/V -> Scores -> Scale -> Mask -> Softmax -> Multiply with V -> Concatenate Heads.',
                        '**4.2 Add & Layer Normalization:** Adds masked self-attention input + output and applies Layer Normalization.',
                        '**4.3 Multi-Head Cross-Attention:** Takes `Q` from Decoder and `K, V` from final Encoder output to align source context.',
                        '**4.4 Add & Layer Normalization:** Residual Addition -> Layer Normalization.',
                        '**4.5 Feed Forward Network (FFN):** Expands features with Linear layer -> applies ReLU -> projects back to original dimension.',
                        '**4.6 Add & Layer Normalization:** Residual Addition -> Layer Normalization -> outputs to next Decoder block or Linear layer.',
                      ],
                    },
                    {
                      type: 'heading',
                      text: 'Output Processing (5.1 – 5.4)',
                    },
                    {
                      type: 'list',
                      ordered: true,
                      items: [
                        '**5.1 Linear Layer:** Multiplies final decoder output with a learned weight matrix and adds bias to produce vocabulary scores called **logits**.',
                        '**5.2 Softmax:** Converts logits into a probability distribution over the vocabulary (sum equals `1`).',
                        '**5.3 Next Token Prediction:** Selects a token (greedy selection, sampling, or beam search), appends it to the decoder input, and repeats until `[EOS]` or stop condition.',
                        '**5.4 Detokenization:** Converts generated token IDs back into human-readable text.',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'dl-transformer-code-variants',
              title: 'Code Implementation & Types of Transformers',
              summary:
                'PyTorch nn.Transformer implementation, HuggingFace flan-t5-small generation snippet, comparison of BERT/GPT/T5, and Encoder-Only vs Decoder-Only architectures.',
              tags: ['PyTorch', 'HuggingFace', 'BERT', 'GPT', 'T5', 'Encoder-Only', 'Decoder-Only'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Code Implementation (PyTorch nn.Transformer)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'PyTorch nn.Transformer with Embeddings, Causal Mask, Linear Projection & Next Token Prediction',
                  code: `# pip install torch
import torch
import torch.nn as nn

# 1. Model parameters
vocab_size = 1000
d = 512

# 2. Input and shifted target token IDs
src = torch.tensor([[10, 20, 30, 40]])
tgt = torch.tensor([[1, 50, 60]])

# 3. Token and positional embeddings
emb = nn.Embedding(vocab_size, d)
pos = nn.Embedding(100, d)

src_emb = emb(src) + pos(torch.arange(4))
tgt_emb = emb(tgt) + pos(torch.arange(3))

# 4. Create built-in Transformer
model = nn.Transformer(
    d_model=512,
    nhead=8,
    num_encoder_layers=6,
    num_decoder_layers=6,
    dim_feedforward=2048,
    batch_first=True,
)

# 5. Generate causal mask
mask = model.generate_square_subsequent_mask(3)

# 6. Encoder and Decoder processing
out = model(src_emb, tgt_emb, tgt_mask=mask)

# 7. Linear layer
fc = nn.Linear(d, vocab_size)
logits = fc(out)

# 8. Softmax
probs = torch.softmax(logits, dim=-1)

# 9. Next token prediction
pred = probs[:, -1].argmax(dim=-1)
print("Predicted Token ID:", pred.item())`,
                },
                {
                  type: 'heading',
                  text: 'Using Pretrained Transformer (HuggingFace)',
                },
                {
                  type: 'code',
                  language: 'python',
                  caption: 'Text Generation with google/flan-t5-small',
                  code: `from transformers import AutoTokenizer
from transformers import AutoModelForSeq2SeqLM

# 1. Load pretrained model and tokenizer
name = "google/flan-t5-small"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSeq2SeqLM.from_pretrained(name)

# 2. Input text
text = "What is the capital of India?"

# 3. Tokenization
x = tok(text, return_tensors="pt")

# 4. Encoder + Decoder + Output Processing
y = model.generate(**x, max_new_tokens=20)

# 5. Detokenization
ans = tok.decode(y[0], skip_special_tokens=True)

# 6. Final output
print(ans)`,
                },
                {
                  type: 'table',
                  title: 'Commonly Used Pretrained Models',
                  headers: ['Model', 'Architecture', 'Applications'],
                  rows: [
                    ['BERT', 'Encoder-only', 'Classification, text understanding'],
                    ['GPT', 'Decoder-only', 'Text generation, chatbots'],
                    ['T5', 'Encoder-Decoder', 'Question answering, summarization'],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Types of Transformers',
                },
                {
                  type: 'heading',
                  text: 'A. Encoder-Only Transformer',
                },
                {
                  type: 'paragraph',
                  text: 'An **Encoder-Only Transformer** is a Transformer architecture that uses only encoder blocks to understand the input sequence and generate contextual representations of each token. It is mainly used for **Natural Language Understanding (NLU)** tasks rather than text generation (e.g., Sentiment Analysis, Text Classification, Named Entity Recognition).',
                },
                {
                  type: 'table',
                  title: 'Popular Encoder-Only Models',
                  headers: ['Model', 'Description'],
                  rows: [
                    ['BERT', 'Bidirectional language understanding'],
                    ['RoBERTa', 'Improved BERT training approach'],
                    ['DistilBERT', 'Smaller and faster version of BERT'],
                    ['ALBERT', 'Parameter-efficient version of BERT'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/transformer-orig-12.png',
                  alt: 'Encoder-Only Transformer Architecture diagram',
                  title: 'Encoder-Only Transformer Architecture',
                  caption: 'Original Encoder-Only architecture: Input Text -> Embedding + PE -> Encoder Block × N -> Task-Specific Output Layer -> Prediction.',
                },
                {
                  type: 'heading',
                  text: 'B. Decoder-Only Transformer',
                },
                {
                  type: 'paragraph',
                  text: 'A **Decoder-Only Transformer** is a Transformer architecture that uses only decoder-style blocks to generate text by predicting the next token based on previous tokens. It is mainly used for **Natural Language Generation (NLG)** tasks (e.g., Chatbots for response generation, Summarization, Text generation).',
                },
                {
                  type: 'table',
                  title: 'Popular Decoder-Only Models',
                  headers: ['Model', 'Developer'],
                  rows: [
                    ['GPT', 'OpenAI'],
                    ['LLaMA', 'Meta'],
                    ['Mistral', 'Mistral AI'],
                    ['Gemma', 'Google'],
                    ['DeepSeek-V3', 'DeepSeek'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dl/transformer-orig-13.png',
                  alt: 'Decoder-Only Transformer Architecture diagram',
                  title: 'Decoder-Only Transformer Architecture',
                  caption: 'Original Decoder-Only architecture: Input Prompt -> Embedding + PE -> Decoder Block × N -> Linear + Softmax -> Next Token Output.',
                },
              ],
            },
          ],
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
      id: 'nlp',
      title: '10. Natural Language Processing (NLP)',
      description:
        'Text preprocessing, tokenization, stemming & lemmatization, Bag of Words, TF-IDF, word embeddings (Word2Vec, GloVe, FastText), sequence models, and NLP tasks.',
      tags: ['NLP', 'Tokenization', 'TF-IDF', 'Word2Vec', 'Text Processing'],
      concepts: [],
    },
    {
      id: 'gen-ai',
      title: '11. Gen AI',
      description:
        'Transformers, attention mechanisms, LLMs, prompting, embeddings, RAG, fine-tuning, and AI agents.',
      tags: ['Transformers', 'LLMs', 'RAG', 'Agents'],
      concepts: [],
    },
  ],
};
