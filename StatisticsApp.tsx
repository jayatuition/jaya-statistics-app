import { useState } from 'react';
import { BookOpen, CheckCircle, ChevronRight, BarChart3, TrendingUp, Calculator, FileText, Activity } from 'lucide-react';

const StatisticsApp = () => {
  const [currentSection, setCurrentSection] = useState<string>('home');
  const [currentTopic, setCurrentTopic] = useState<string | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, number>>({});
  const [showFormulas, setShowFormulas] = useState<boolean>(false);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  const curriculum = {
    'chapter1': {
      title: 'Chapter 1: Introduction to Statistics',
      icon: BookOpen,
      topics: {
        '1.1': {
          title: 'Definition of Statistics',
          content: `Statistics is the science of collecting, organizing, analyzing, interpreting, and presenting data. It helps us make sense of information and draw meaningful conclusions.

**Two Main Branches:**
• Descriptive Statistics: Summarizing and describing data
• Inferential Statistics: Making predictions and generalizations about a population based on sample data`,
          examples: ['Calculating average exam scores', 'Analyzing survey results', 'Predicting election outcomes'],
          quiz: {
            question: 'What is the main purpose of statistics?',
            options: [
              'To collect data only',
              'To organize, analyze, and interpret data',
              'To make graphs',
              'To calculate numbers'
            ],
            correct: 1
          }
        },
        '1.2': {
          title: 'Population and Sample',
          content: `**Population**: The entire group of individuals or items that we want to study.

**Sample**: A subset of the population selected for study. We use samples because studying entire populations is often impractical or impossible.

**Why use samples?**
• Cost-effective
• Time-saving
• Sometimes populations are infinite or inaccessible`,
          examples: [
            'Population: All university students in Malaysia | Sample: 500 students from 5 universities',
            'Population: All light bulbs produced by a factory | Sample: 100 randomly selected bulbs'
          ],
          quiz: {
            question: 'If you survey 200 students from a university with 10,000 students, what is the sample?',
            options: [
              'The 10,000 students',
              'The 200 students surveyed',
              'All university students',
              'The university'
            ],
            correct: 1
          }
        },
        '1.3': {
          title: 'Parameter and Statistic',
          content: `**Parameter**: A numerical characteristic of a population (usually unknown and represented by Greek letters).

**Statistic**: A numerical characteristic of a sample (calculated from sample data and represented by English letters).

**Common Examples:**
• Population mean (μ) vs Sample mean (x̄)
• Population standard deviation (σ) vs Sample standard deviation (s)
• Population proportion (p) vs Sample proportion (p̂)`,
          examples: [
            'Parameter: Average height of ALL adults in a country',
            'Statistic: Average height of 1,000 sampled adults'
          ],
          quiz: {
            question: 'Which symbol represents a sample mean?',
            options: ['μ', 'x̄', 'σ', 'p'],
            correct: 1
          }
        },
        '1.4': {
          title: 'Variables',
          content: `A variable is a characteristic that can take different values for different individuals or items.

**Types of Variables:**

**1. Qualitative (Categorical)**
   • Nominal: No natural order (gender, color, nationality)
   • Ordinal: Natural order exists (education level, satisfaction rating)

**2. Quantitative (Numerical)**
   • Discrete: Countable values (number of students, cars)
   • Continuous: Measurable values (height, weight, temperature)`,
          examples: [
            'Qualitative: Student major (Engineering, Arts, Science)',
            'Quantitative Discrete: Number of siblings (0, 1, 2, 3...)',
            'Quantitative Continuous: Student weight (55.7 kg, 68.2 kg...)'
          ],
          quiz: {
            question: 'What type of variable is "temperature in Celsius"?',
            options: [
              'Qualitative nominal',
              'Qualitative ordinal',
              'Quantitative discrete',
              'Quantitative continuous'
            ],
            correct: 3
          }
        },
        '1.5': {
          title: 'Data and Sources',
          content: `**Data**: Information collected through observation, measurement, or research.

**Primary Data**: Collected firsthand by the researcher for a specific purpose
• Methods: Surveys, interviews, experiments, observations
• Advantages: Specific to research needs, reliable
• Disadvantages: Time-consuming, expensive

**Secondary Data**: Already collected by someone else
• Sources: Government reports, research papers, databases
• Advantages: Quick, inexpensive
• Disadvantages: May not fit exact needs, quality concerns`,
          examples: [
            'Primary: Conducting a survey of student satisfaction',
            'Secondary: Using census data from government websites'
          ],
          quiz: {
            question: 'A researcher conducts interviews with 50 customers. This is an example of:',
            options: [
              'Secondary data',
              'Primary data',
              'Tertiary data',
              'Meta data'
            ],
            correct: 1
          }
        },
        '1.6': {
          title: 'Organizing Qualitative Data',
          content: `Methods for organizing categorical data:

**Frequency Distribution**
A table showing categories and how often each occurs.

**Bar Chart**
Visual representation using separate bars for each category. Height represents frequency.

**Pie Chart**
Circular chart divided into slices, where each slice represents a proportion of the whole.

**When to Use:**
• Bar Chart: Comparing categories, showing individual frequencies
• Pie Chart: Showing parts of a whole, proportions`,
          examples: [
            'Student Majors: Engineering (40), Business (35), Science (25)',
            'Market Share: Company A (30%), Company B (45%), Company C (25%)'
          ],
          visualization: {
            type: 'barAndPie',
            data: [
              { category: 'Engineering', value: 40 },
              { category: 'Business', value: 35 },
              { category: 'Science', value: 25 },
              { category: 'Arts', value: 20 }
            ]
          },
          quiz: {
            question: 'Which chart is best for showing parts of a whole?',
            options: [
              'Histogram',
              'Bar chart',
              'Pie chart',
              'Line graph'
            ],
            correct: 2
          },
          exercises: [
            {
              question: 'A survey of 100 students shows: 30 prefer coffee, 45 prefer tea, 25 prefer juice. What percentage prefers tea?',
              options: ['30%', '40%', '45%', '50%'],
              correct: 2,
              explanation: 'Tea preference = 45/100 = 45%'
            },
            {
              question: 'In a bar chart, what does the height of each bar represent?',
              options: ['Category name', 'Frequency or count', 'Percentage only', 'Time period'],
              correct: 1,
              explanation: 'The height of each bar represents the frequency or count of that category.'
            }
          ]
        },
        '1.7': {
          title: 'Organizing Quantitative Data',
          content: `Methods for organizing numerical data:

**Stem and Leaf Plot**
Displays data while preserving actual values. The "stem" represents leading digits, "leaf" represents last digit.

**Frequency Table (Grouped Data)**
Organizes data into class intervals with frequencies.

**Histogram**
Bar chart for continuous data with no gaps between bars. Width represents class interval, height represents frequency.

**Ogive (Cumulative Frequency Curve)**
Line graph showing cumulative frequencies. Useful for finding medians and percentiles.`,
          examples: [
            'Stem-and-Leaf: 5|2 3 7 means 52, 53, 57',
            'Histogram: Test scores grouped in intervals (50-60, 60-70, etc.)'
          ],
          visualization: {
            type: 'histogram',
            data: [
              { range: '50-60', frequency: 5 },
              { range: '60-70', frequency: 12 },
              { range: '70-80', frequency: 18 },
              { range: '80-90', frequency: 10 },
              { range: '90-100', frequency: 5 }
            ]
          },
          quiz: {
            question: 'What is the main difference between a histogram and a bar chart?',
            options: [
              'Histograms are colored',
              'Histograms have no gaps between bars',
              'Bar charts are larger',
              'Histograms use pie slices'
            ],
            correct: 1
          },
          exercises: [
            {
              question: 'In a histogram showing test scores, the class 70-80 has a frequency of 15. What does this mean?',
              options: [
                '15 is the average score',
                '15 students scored between 70 and 80',
                '15 is the highest score',
                '15 classes were tested'
              ],
              correct: 1,
              explanation: 'Frequency represents the count of data values within that class interval.'
            },
            {
              question: 'An ogive is used to find:',
              options: [
                'Mean only',
                'Mode only',
                'Median and percentiles',
                'Standard deviation'
              ],
              correct: 2,
              explanation: 'Ogives show cumulative frequencies, making it easy to find medians and percentiles.'
            }
          ]
        }
      }
    },
    'chapter2': {
      title: 'Chapter 2: Descriptive Measures',
      icon: BarChart3,
      topics: {
        '2.1': {
          title: 'Types of Descriptive Measures',
          content: `Descriptive measures summarize and describe data characteristics.

**Three Main Types:**

**1. Measures of Central Tendency**
   • Mean (average)
   • Median (middle value)
   • Mode (most frequent)

**2. Measures of Dispersion (Variability)**
   • Range
   • Variance
   • Standard Deviation
   • Interquartile Range

**3. Measures of Position**
   • Quartiles
   • Percentiles
   • Z-scores`,
          examples: [
            'For scores: 70, 75, 80, 85, 90',
            'Mean = 80, Median = 80, Range = 20'
          ],
          quiz: {
            question: 'Which measure tells us about data spread?',
            options: [
              'Mean',
              'Median',
              'Standard deviation',
              'Mode'
            ],
            correct: 2
          }
        },
        '2.2': {
          title: 'Ungrouped Data',
          content: `Calculations for individual data points (not grouped into intervals).

**Mean (x̄)**: Sum of all values ÷ Number of values
Formula: x̄ = Σx / n

**Median**: Middle value when data is ordered
• Odd n: Middle value
• Even n: Average of two middle values

**Mode**: Most frequently occurring value

**Variance (s²)**: Average of squared deviations
Formula: s² = Σ(x - x̄)² / (n-1)

**Standard Deviation (s)**: Square root of variance
Formula: s = √[Σ(x - x̄)² / (n-1)]`,
          examples: [
            'Data: 4, 6, 6, 8, 10',
            'Mean = 6.8, Median = 6, Mode = 6, s ≈ 2.28'
          ],
          visualization: {
            type: 'descriptive',
            data: [4, 6, 6, 8, 10],
            stats: { mean: 6.8, median: 6, mode: 6, stdDev: 2.28 }
          },
          quiz: {
            question: 'For data: 2, 4, 6, 8, 10, what is the median?',
            options: ['4', '5', '6', '8'],
            correct: 2
          },
          exercises: [
            {
              question: 'Data set: 5, 10, 15, 20, 25. What is the mean?',
              options: ['10', '12', '15', '20'],
              correct: 2,
              explanation: 'Mean = (5+10+15+20+25)/5 = 75/5 = 15'
            },
            {
              question: 'For data: 3, 7, 7, 9, 11, what is the mode?',
              options: ['3', '7', '9', '11'],
              correct: 1,
              explanation: 'Mode is the most frequent value. 7 appears twice, others appear once.'
            },
            {
              question: 'If all values in a dataset are the same, what is the standard deviation?',
              options: ['0', '1', 'Undefined', 'Equal to the mean'],
              correct: 0,
              explanation: 'When there is no variation, standard deviation is 0.'
            }
          ]
        },
        '2.3': {
          title: 'Grouped Data',
          content: `Calculations when data is organized into class intervals.

**Mean**: x̄ = Σ(f × m) / Σf
Where f = frequency, m = class midpoint

**Median**: Use cumulative frequency to locate median class
Formula: L + [(n/2 - CF) / f] × w
• L = lower boundary of median class
• CF = cumulative frequency before median class
• f = frequency of median class
• w = class width

**Mode**: Class with highest frequency (modal class)

**Variance**: s² = [Σf(m - x̄)²] / (n-1)`,
          examples: [
            'Class: 10-20 (f=5), 20-30 (f=8), 30-40 (f=7)',
            'Midpoints: 15, 25, 35'
          ],
          quiz: {
            question: 'In grouped data, what represents each class in mean calculation?',
            options: [
              'Lower boundary',
              'Upper boundary',
              'Midpoint',
              'Frequency'
            ],
            correct: 2
          }
        },
        '2.4': {
          title: 'Skewness of Data Distribution',
          content: `Skewness measures the asymmetry of data distribution.

**Types of Skewness:**

**Symmetric (Zero Skewness)**
• Mean = Median = Mode
• Bell-shaped curve
• Balanced distribution

**Positive Skewness (Right-skewed)**
• Mean > Median > Mode
• Tail extends to the right
• Example: Income distribution

**Negative Skewness (Left-skewed)**
• Mean < Median < Mode
• Tail extends to the left
• Example: Age at retirement

**Pearson's Coefficient of Skewness**
SK = 3(Mean - Median) / Standard Deviation

**Box and Whisker Plot**
Shows distribution through five-number summary:
• Minimum, Q1, Median, Q3, Maximum
• Reveals skewness and outliers`,
          examples: [
            'Positively skewed: Most students score low, few score very high',
            'Negatively skewed: Most students score high, few score very low'
          ],
          visualization: {
            type: 'skewness',
            distributions: [
              { type: 'Symmetric', data: [1, 3, 8, 15, 20, 22, 20, 15, 8, 3, 1] },
              { type: 'Right-skewed', data: [20, 18, 15, 12, 9, 6, 4, 2, 1, 0.5, 0.3] },
              { type: 'Left-skewed', data: [0.3, 0.5, 1, 2, 4, 6, 9, 12, 15, 18, 20] }
            ]
          },
          quiz: {
            question: 'If Mean > Median > Mode, the distribution is:',
            options: [
              'Symmetric',
              'Negatively skewed',
              'Positively skewed',
              'Normal'
            ],
            correct: 2
          },
          exercises: [
            {
              question: 'A dataset has Mean = 50, Median = 50, Mode = 50. What type of distribution is this?',
              options: ['Positively skewed', 'Negatively skewed', 'Symmetric', 'Cannot determine'],
              correct: 2,
              explanation: 'When Mean = Median = Mode, the distribution is symmetric.'
            },
            {
              question: 'Income data shows Mean = $60,000, Median = $45,000. This suggests:',
              options: [
                'Negative skewness',
                'Positive skewness',
                'Normal distribution',
                'Bimodal distribution'
              ],
              correct: 1,
              explanation: 'Mean > Median indicates positive skewness, common in income data where high earners pull the mean up.'
            },
            {
              question: 'In a box plot, if the median line is closer to Q1 than Q3, the distribution is likely:',
              options: [
                'Symmetric',
                'Positively skewed',
                'Negatively skewed',
                'Uniform'
              ],
              correct: 1,
              explanation: 'When median is closer to Q1, there is more data on the lower end with a longer tail to the right (positive skew).'
            }
          ]
        }
      }
    }
  };

  const formulasList = {
    'Basic Formulas': [
      { name: 'Sample Mean', formula: 'x̄ = Σx / n', description: 'Sum of all values divided by count' },
      { name: 'Population Mean', formula: 'μ = Σx / N', description: 'Mean of entire population' },
      { name: 'Median (odd n)', formula: 'Position = (n+1)/2', description: 'Middle value in ordered data' },
      { name: 'Median (even n)', formula: 'Average of n/2 and (n/2)+1', description: 'Average of two middle values' },
    ],
    'Measures of Dispersion': [
      { name: 'Range', formula: 'R = Maximum - Minimum', description: 'Spread of data' },
      { name: 'Sample Variance', formula: 's² = Σ(x - x̄)² / (n-1)', description: 'Average squared deviation' },
      { name: 'Population Variance', formula: 'σ² = Σ(x - μ)² / N', description: 'Population squared deviation' },
      { name: 'Sample Std Dev', formula: 's = √[Σ(x - x̄)² / (n-1)]', description: 'Square root of variance' },
      { name: 'Population Std Dev', formula: 'σ = √[Σ(x - μ)² / N]', description: 'Population standard deviation' },
    ],
    'Grouped Data': [
      { name: 'Mean (Grouped)', formula: 'x̄ = Σ(f × m) / Σf', description: 'f=frequency, m=midpoint' },
      { name: 'Median (Grouped)', formula: 'L + [(n/2 - CF)/f] × w', description: 'L=lower boundary, CF=cumulative freq' },
      { name: 'Variance (Grouped)', formula: 's² = Σf(m - x̄)² / (n-1)', description: 'Grouped data variance' },
      { name: 'Class Midpoint', formula: 'm = (Lower + Upper) / 2', description: 'Middle of class interval' },
      { name: 'Class Width', formula: 'w = Upper - Lower', description: 'Size of class interval' },
    ],
    'Percentiles & Quartiles': [
      { name: 'First Quartile', formula: 'Q1 = 25th percentile', description: '25% of data below' },
      { name: 'Second Quartile', formula: 'Q2 = Median = 50th percentile', description: '50% of data below' },
      { name: 'Third Quartile', formula: 'Q3 = 75th percentile', description: '75% of data below' },
      { name: 'Interquartile Range', formula: 'IQR = Q3 - Q1', description: 'Middle 50% spread' },
      { name: 'Percentile Position', formula: 'P = (k/100) × n', description: 'k=desired percentile' },
    ],
    'Skewness': [
      { name: 'Pearson Coefficient', formula: 'SK = 3(Mean - Median) / s', description: 'Measure of asymmetry' },
      { name: 'Positive Skew', formula: 'Mean > Median > Mode', description: 'Right-tailed distribution' },
      { name: 'Negative Skew', formula: 'Mean < Median < Mode', description: 'Left-tailed distribution' },
      { name: 'Symmetric', formula: 'Mean = Median = Mode', description: 'Balanced distribution' },
    ],
  };

  const HomePage = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg mb-6">
        <h1 className="text-3xl font-bold mb-2">Basic Statistics Learning App</h1>
        <p className="text-lg opacity-90">Master statistics concepts for pre-university exams</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {Object.entries(curriculum).map(([key, chapter]) => {
          const Icon = chapter.icon;
          const totalTopics = Object.keys(chapter.topics).length;
          const completed = Object.keys(chapter.topics).filter(
            topicKey => completedTopics[topicKey]
          ).length;
          
          return (
            <div
              key={key}
              onClick={() => setCurrentSection(key)}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 cursor-pointer hover:border-blue-500 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <Icon className="w-8 h-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">
                  {completed}/{totalTopics} completed
                </span>
              </div>
              <h2 className="text-xl font-bold mb-2 text-gray-800">{chapter.title}</h2>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${(completed / totalTopics) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
        <h3 className="font-bold text-blue-900 mb-2">Learning Tips:</h3>
        <ul className="text-blue-800 space-y-1 text-sm">
          <li>• Complete topics in order for best understanding</li>
          <li>• Review examples carefully before attempting quizzes</li>
          <li>• Practice with real data to reinforce concepts</li>
        </ul>
      </div>

      <button
        onClick={() => setShowFormulas(true)}
        className="mt-6 w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
      >
        <Calculator className="w-5 h-5" />
        View All Formulas Reference
      </button>
    </div>
  );

  const ChapterView = () => {
    const chapter = curriculum[currentSection as keyof typeof curriculum];
    if (!chapter) return <HomePage />;

    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setCurrentSection('home')}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Home
        </button>

        <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{chapter.title}</h1>
          <p className="text-gray-600 mb-4">
            Click on any topic below to start learning
          </p>
        </div>

        <div className="space-y-3">
          {Object.entries(chapter.topics).map(([topicKey, topic]) => (
            <div
              key={topicKey}
              onClick={() => setCurrentTopic(topicKey)}
              className="bg-white border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {completedTopics[topicKey] && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  <div>
                    <div className="text-sm text-gray-500">{topicKey}</div>
                    <div className="font-semibold text-gray-800">{topic.title}</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const TopicView = () => {
    const chapter = curriculum[currentSection as keyof typeof curriculum];
    const topic = chapter?.topics[currentTopic as keyof typeof chapter.topics] as any;
    if (!topic) return <ChapterView />;

    const handleQuizAnswer = (optionIndex: number) => {
      setQuizAnswers({ ...quizAnswers, [currentTopic as string]: optionIndex });
    };

    const handleExerciseAnswer = (exerciseIndex: number, optionIndex: number) => {
      const key = `${currentTopic}-ex${exerciseIndex}`;
      setExerciseAnswers({ ...exerciseAnswers, [key]: optionIndex });
    };

    const submitAnswer = () => {
      if (quizAnswers[currentTopic as string] === topic.quiz.correct) {
        setCompletedTopics({ ...completedTopics, [currentTopic as string]: true });
        alert('Correct! Well done! 🎉');
      } else {
        alert('Not quite right. Review the content and try again.');
      }
    };

    const checkExercise = (exerciseIndex: number) => {
      const key = `${currentTopic}-ex${exerciseIndex}`;
      const exercise = topic.exercises[exerciseIndex];
      if (exerciseAnswers[key] === exercise.correct) {
        alert(`✅ Correct!\n\n${exercise.explanation}`);
      } else {
        alert(`❌ Incorrect.\n\n${exercise.explanation}`);
      }
    };

    const renderVisualization = () => {
      if (!topic.visualization) return null;

      const viz = topic.visualization;

      if (viz.type === 'barAndPie') {
        const total = viz.data.reduce((sum: number, item: any) => sum + item.value, 0);
        const maxValue = Math.max(...viz.data.map((d: any) => d.value));
        
        return (
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Interactive Visualization
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <div>
                <h4 className="text-center font-medium mb-3 text-gray-700">Bar Chart</h4>
                <div className="space-y-3">
                  {viz.data.map((item: any, idx: number) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{item.category}</span>
                        <span className="text-gray-600">{item.value}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-8">
                        <div
                          className="h-8 rounded-full flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                          style={{
                            width: `${(item.value / maxValue) * 100}%`,
                            backgroundColor: COLORS[idx % COLORS.length]
                          }}
                        >
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Pie Chart */}
              <div>
                <h4 className="text-center font-medium mb-3 text-gray-700">Pie Chart</h4>
                <div className="flex flex-col items-center">
                  <div className="relative w-48 h-48 rounded-full overflow-hidden mb-4" style={{
                    background: `conic-gradient(${viz.data.map((item: any, idx: number) => {
                      const percentage = (item.value / total) * 100;
                      const prevPercentages = viz.data.slice(0, idx).reduce((sum: number, d: any) => sum + (d.value / total) * 100, 0);
                      return `${COLORS[idx % COLORS.length]} ${prevPercentages}% ${prevPercentages + percentage}%`;
                    }).join(', ')})`
                  }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center text-sm font-bold">
                        Total<br/>{total}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 w-full">
                    {viz.data.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                          <span>{item.category}</span>
                        </div>
                        <span className="font-medium">{((item.value / total) * 100).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (viz.type === 'histogram') {
        const maxFreq = Math.max(...viz.data.map((d: any) => d.frequency));
        
        return (
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Histogram Visualization
            </h3>
            <div className="flex items-end justify-around h-64 border-l-2 border-b-2 border-gray-400 p-4">
              {viz.data.map((item: any, idx: number) => (
                <div key={idx} className="flex flex-col items-center gap-2" style={{ width: `${100 / viz.data.length - 2}%` }}>
                  <span className="text-xs font-medium text-gray-700">{item.frequency}</span>
                  <div
                    className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t transition-all duration-500 hover:from-green-700 hover:to-green-500"
                    style={{ height: `${(item.frequency / maxFreq) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-600 whitespace-nowrap">{item.range}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <span className="text-sm text-gray-600">Score Range</span>
            </div>
          </div>
        );
      }

      if (viz.type === 'descriptive') {
        const maxVal = Math.max(...viz.data);
        
        return (
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Data Visualization
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3 text-gray-700">Data Points</h4>
                <div className="flex items-end justify-around h-48 border-l-2 border-b-2 border-gray-400 p-4">
                  {viz.data.map((value: any, idx: number) => (
                    <div key={idx} className="flex flex-col items-center gap-2" style={{ width: '15%' }}>
                      <span className="text-xs font-medium">{value}</span>
                      <div
                        className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t"
                        style={{ height: `${(value / maxVal) * 100}%` }}
                      ></div>
                      <span className="text-xs text-gray-600">{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3 text-gray-700">Descriptive Statistics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <span className="font-medium">Mean:</span>
                    <span className="font-bold text-purple-700">{viz.stats.mean}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="font-medium">Median:</span>
                    <span className="font-bold text-blue-700">{viz.stats.median}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                    <span className="font-medium">Mode:</span>
                    <span className="font-bold text-green-700">{viz.stats.mode}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <span className="font-medium">Std Dev:</span>
                    <span className="font-bold text-orange-700">{viz.stats.stdDev}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (viz.type === 'skewness') {
        return (
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Distribution Shapes
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {viz.distributions.map((dist: any, idx: number) => {
                const colors = ['#3B82F6', '#10B981', '#F59E0B'];
                const maxY = Math.max(...dist.data);
                const svgHeight = 120;
                const svgWidth = 200;
                const padding = 10;
                
                return (
                  <div key={idx} className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h4 className="text-center font-medium mb-3 text-gray-700 text-sm">{dist.type}</h4>
                    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full" style={{ height: '120px' }}>
                      {/* Grid lines */}
                      <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} stroke="#ccc" strokeWidth="1" />
                      <line x1={padding} y1={padding} x2={padding} y2={svgHeight - padding} stroke="#ccc" strokeWidth="1" />
                      
                      {/* Distribution curve with filled area */}
                      <path
                        d={`
                          M ${padding},${svgHeight - padding}
                          ${dist.data.map((y: any, x: number) => {
                            const xPos = padding + ((x / (dist.data.length - 1)) * (svgWidth - 2 * padding));
                            const yPos = svgHeight - padding - ((y / maxY) * (svgHeight - 2 * padding));
                            return `L ${xPos},${yPos}`;
                          }).join(' ')}
                          L ${svgWidth - padding},${svgHeight - padding}
                          Z
                        `}
                        fill={colors[idx]}
                        fillOpacity="0.2"
                        stroke={colors[idx]}
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="text-xs text-center text-gray-500 mt-2">
                      {idx === 0 && 'Mean = Median = Mode'}
                      {idx === 1 && 'Mean > Median > Mode'}
                      {idx === 2 && 'Mean < Median < Mode'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }
    };

    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => {
            setCurrentTopic(null);
            setQuizAnswers({});
          }}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Chapter
        </button>

        <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800">
              {currentTopic} - {topic.title}
            </h1>
            {completedTopics[currentTopic as string] && (
              <CheckCircle className="w-6 h-6 text-green-600" />
            )}
          </div>

          <div className="prose max-w-none mb-6">
            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
              {topic.content}
            </div>
          </div>

          {renderVisualization()}

          {topic.examples && (
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded">
              <h3 className="font-bold text-blue-900 mb-2">Examples:</h3>
              <ul className="text-blue-800 space-y-2">
                {topic.examples.map((example: string, idx: number) => (
                  <li key={idx} className="text-sm">• {example}</li>
                ))}
              </ul>
            </div>
          )}

          {topic.quiz && (
            <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Quick Quiz
              </h3>
              <p className="text-gray-700 mb-4 font-medium">{topic.quiz.question}</p>
              <div className="space-y-2 mb-4">
                {topic.quiz.options.map((option: string, idx: number) => (
                  <label
                    key={idx}
                    className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      quizAnswers[currentTopic as string] === idx
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`quiz-${currentTopic}`}
                      checked={quizAnswers[currentTopic as string] === idx}
                      onChange={() => handleQuizAnswer(idx)}
                      className="mr-3"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
              <button
                onClick={submitAnswer}
                disabled={quizAnswers[currentTopic as string] === undefined}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Submit Answer
              </button>
            </div>
          )}

          {topic.exercises && topic.exercises.length > 0 && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-6 mt-6">
              <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Practice Exercises
              </h3>
              {topic.exercises.map((exercise: any, idx: number) => (
                <div key={idx} className="mb-6 last:mb-0 bg-white rounded-lg p-4 border border-green-200">
                  <p className="text-gray-700 mb-3 font-medium">
                    {idx + 1}. {exercise.question}
                  </p>
                  <div className="space-y-2 mb-3">
                    {exercise.options.map((option: string, optIdx: number) => {
                      const exerciseKey = `${currentTopic}-ex${idx}`;
                      return (
                        <label
                          key={optIdx}
                          className={`flex items-center p-2 border-2 rounded cursor-pointer transition-all ${
                            exerciseAnswers[exerciseKey] === optIdx
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={exerciseKey}
                            checked={exerciseAnswers[exerciseKey] === optIdx}
                            onChange={() => handleExerciseAnswer(idx, optIdx)}
                            className="mr-2"
                          />
                          <span className="text-sm text-gray-700">{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => checkExercise(idx)}
                    disabled={exerciseAnswers[`${currentTopic}-ex${idx}`] === undefined}
                    className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm"
                  >
                    Check Answer
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const FormulaReference = () => (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Formula Reference</h1>
        <button
          onClick={() => setShowFormulas(false)}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          Close
        </button>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">Complete Statistics Formulas</h2>
        <p className="opacity-90">Quick reference for all formulas used in basic statistics</p>
      </div>

      <div className="space-y-6">
        {Object.entries(formulasList).map(([category, formulas]) => (
          <div key={category} className="bg-white border-2 border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-purple-600" />
              {category}
            </h2>
            <div className="space-y-3">
              {formulas.map((formula, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-800">{formula.name}</h3>
                  </div>
                  <div className="bg-white p-3 rounded border border-gray-300 mb-2 font-mono text-sm text-blue-700">
                    {formula.formula}
                  </div>
                  <p className="text-sm text-gray-600">{formula.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 rounded mt-6">
        <h3 className="font-bold text-yellow-900 mb-2">Symbol Guide:</h3>
        <div className="grid md:grid-cols-2 gap-2 text-sm text-yellow-800">
          <div>• <strong>x̄</strong> = Sample mean</div>
          <div>• <strong>μ</strong> = Population mean</div>
          <div>• <strong>s</strong> = Sample standard deviation</div>
          <div>• <strong>σ</strong> = Population standard deviation</div>
          <div>• <strong>n</strong> = Sample size</div>
          <div>• <strong>N</strong> = Population size</div>
          <div>• <strong>Σ</strong> = Sum of</div>
          <div>• <strong>f</strong> = Frequency</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header with Logo and Title */}
      <header className="bg-white shadow-md border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="w-16 h-16 flex items-center justify-center">
              <img 
                src="/logo.gif" 
                alt="Jaya Tuition Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Jaya Tuition</h1>
              <p className="text-sm text-gray-600">Excellence in Education</p>
            </div>
          </div>
          {/* Navigation hint */}
          <div className="hidden md:block text-right">
            <p className="text-sm text-gray-600">Basic Statistics</p>
            <p className="text-xs text-gray-500">Pre-University Level</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6">
        {showFormulas && <FormulaReference />}
        {!showFormulas && currentSection === 'home' && <HomePage />}
        {!showFormulas && currentSection !== 'home' && !currentTopic && <ChapterView />}
        {!showFormulas && currentTopic && <TopicView />}
      </div>
    </div>
  );
};

export default StatisticsApp;