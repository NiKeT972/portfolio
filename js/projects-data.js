/* ============================================================
   PROJECTS-DATA.JS
   Central data store for all projects.
   To add a new project: copy an object, fill in fields, push to array.
   ============================================================ */

const projectsData = [

  /* ══════════════ ANALYTICS ══════════════ */
  {
    id:       'sales-intelligence-dashboard',
    title:    'Sales Intelligence Dashboard',
    category: 'analytics',
    featured: true,
    icon:     '📊',
    // <!-- UPDATE --> Replace with real problem statement
    problem:  'Regional sales managers had no single source of truth — reports were scattered across 6 Excel files, generated manually every week.',
    description: 'Built an end-to-end sales analytics pipeline that consolidates raw transaction data into an interactive Power BI dashboard tracking 40+ KPIs across regions, products, and time periods.',
    tools:   ['Power BI', 'Python', 'SQL', 'Pandas', 'DAX'],
    result:  'Reduced manual reporting time by 65% and enabled data-driven decisions for a 12-person sales team.',
    // <!-- UPDATE --> Replace with your actual GitHub repo URL
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    // <!-- UPDATE --> Replace with project detail slug if you want deep-linking
    detailPage: 'project-detail.html?id=sales-intelligence-dashboard',
  },

  {
    id:       'market-basket-analysis',
    title:    'Market Basket Analysis & Recommendation Engine',
    category: 'analytics',
    featured: false,
    icon:     '🛒',
    problem:  'A mid-size retail chain needed to understand product affinity to improve cross-sell strategy and shelf placement.',
    description: 'Applied the Apriori algorithm on 500K+ transaction records to discover high-confidence product association rules. Visualized insights in an interactive Plotly dashboard.',
    tools:   ['Python', 'mlxtend', 'Pandas', 'Plotly', 'Jupyter'],
    result:  'Identified 38 high-lift product pairs; recommendations adopted by merchandising team.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=market-basket-analysis',
  },

  {
    id:       'hr-analytics-dashboard',
    title:    'HR Analytics & Attrition Dashboard',
    category: 'analytics',
    featured: false,
    icon:     '👥',
    problem:  'High employee turnover with no clear understanding of which departments or roles were most at risk.',
    description: 'Analysed 1,400-row IBM HR dataset to surface attrition drivers. Built a Tableau dashboard with drill-down by department, age group, and job satisfaction score.',
    tools:   ['Tableau', 'Python', 'Pandas', 'Seaborn', 'Excel'],
    result:  'Pinpointed top 3 attrition risk factors; insights shared with HR leadership.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=hr-analytics-dashboard',
  },

  /* ══════════════ MACHINE LEARNING ══════════════ */
  {
    id:       'customer-churn-prediction',
    title:    'Customer Churn Prediction — Telecom',
    category: 'ml',
    featured: true,
    icon:     '🔮',
    problem:  'Telecom company losing ~15% of subscribers each quarter with no predictive capability to intervene before cancellation.',
    description: 'Designed a binary classification pipeline with feature engineering, SMOTE oversampling, and an XGBoost + Random Forest ensemble. Achieved 91.3% accuracy on held-out test data.',
    tools:   ['Python', 'Scikit-learn', 'XGBoost', 'SMOTE', 'Pandas', 'Matplotlib'],
    result:  '91.3% accuracy; F1-score of 0.89 on minority churn class.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=customer-churn-prediction',
  },

  {
    id:       'twitter-sentiment-analysis',
    title:    'Real-Time Twitter Sentiment Analysis',
    category: 'ml',
    featured: false,
    icon:     '💬',
    problem:  'Brand teams needed a scalable way to monitor public sentiment around product launches without manual trawling.',
    description: 'Fine-tuned a DistilBERT transformer on 50K labelled tweets for 3-class sentiment (positive / neutral / negative). Wrapped the model in a Streamlit app for live search.',
    tools:   ['Python', 'HuggingFace Transformers', 'PyTorch', 'Streamlit', 'NLTK'],
    result:  '87.4% accuracy; 40ms inference latency per tweet via ONNX export.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=twitter-sentiment-analysis',
  },

  {
    id:       'stock-forecasting',
    title:    'Stock Price Forecasting with LSTM',
    category: 'ml',
    featured: false,
    icon:     '📈',
    problem:  'Time-series stock prediction is notoriously noisy — most naive models overfit or miss regime changes.',
    description: 'Built a stacked LSTM model with dropout regularisation trained on 5 years of NIFTY-50 historical data. Compared against ARIMA and Prophet baselines.',
    tools:   ['Python', 'TensorFlow', 'Keras', 'yfinance', 'NumPy', 'Plotly'],
    result:  'LSTM achieved 18% lower RMSE vs best baseline on 30-day forward prediction.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=stock-forecasting',
  },

  /* ══════════════ AI / GenAI ══════════════ */
  {
    id:       'genai-resume-analyzer',
    title:    'GenAI Resume Analyzer & Job Matcher',
    category: 'genai',
    featured: true,
    icon:     '🤖',
    problem:  'Job seekers spend hours manually comparing their resume against JDs with no structured feedback on gaps.',
    description: 'Built a RAG-based pipeline using LangChain + GPT-4o-mini that parses resumes, embeds them with OpenAI embeddings, and runs semantic similarity + LLM analysis against a job description to return a match score and gap report.',
    tools:   ['Python', 'LangChain', 'OpenAI API', 'FAISS', 'Streamlit', 'PyMuPDF'],
    result:  'Processes resume + JD in under 4 seconds; 85% user satisfaction in pilot with 20 students.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=genai-resume-analyzer',
  },

  {
    id:       'ai-sql-assistant',
    title:    'Natural Language to SQL Assistant',
    category: 'genai',
    featured: false,
    icon:     '🗄️',
    problem:  'Non-technical business analysts couldn\'t query databases directly, creating a bottleneck on the data team.',
    description: 'Developed an LLM-powered text-to-SQL tool that takes plain English queries, uses few-shot prompting with schema context, and generates validated SQL. Includes an explanation layer for transparency.',
    tools:   ['Python', 'OpenAI API', 'SQLite', 'LangChain', 'Streamlit'],
    result:  'Achieved 92% correct SQL generation on test suite of 100 business queries.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=ai-sql-assistant',
  },

  /* ══════════════ OTHER ══════════════ */
  {
    id:       'covid-data-analysis',
    title:    'Global COVID-19 Data Analysis & Visualisation',
    category: 'other',
    featured: false,
    icon:     '🌍',
    problem:  'Understanding how different countries\' policy responses correlated with case trajectories required rich multi-source data wrangling.',
    description: 'Aggregated WHO + OxCGRT policy tracker data for 50+ countries. Built an animated choropleth and time-series dashboard using Plotly.',
    tools:   ['Python', 'Pandas', 'Plotly', 'Jupyter', 'Seaborn'],
    result:  'Published analysis on Kaggle — 400+ views, notebook featured in Kaggle discussion.',
    github:  'https://github.com/niketkorgaonkar',
    demo:    null,
    detailPage: 'project-detail.html?id=covid-data-analysis',
  },
];

/* ── Category metadata ── */
const categoryMeta = {
  analytics: { label: 'Data Analytics',  color: 'cyan'   },
  ml:        { label: 'Machine Learning', color: 'purple' },
  genai:     { label: 'AI / GenAI',       color: 'violet' },
  other:     { label: 'Other',            color: 'green'  },
};
