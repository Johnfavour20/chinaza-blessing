export const portfolioData = {
  personal: {
    name: "Nwaozuzu Chinaza Blessing",
    shortName: "Chinaza Blessing",
    title: "Data Analyst & Business Intelligence Specialist",
    tagline: "Accounting Graduate | Power BI, SQL, Python & Financial Analytics",
    email: "Ikechukwub475@gmail.com",
    phone: "+2348103812020",
    phoneDisplay: "+234 810 381 2020",
    location: "Uniport Road Aluu, Port Harcourt, Nigeria",
    whatsappLink: "https://wa.me/2348103812020?text=Hi%20Chinaza,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
    summary: `Accounting graduate with hands-on experience in Data Analytics using Power BI, SQL, Excel, and Python. Skilled in data analysis, dashboard development, and reporting. Passionate about transforming raw business data into meaningful, profitable insights through advanced data visualization, KPI tracking, and trend analysis.`,
    bioPills: [
      "B.Sc. Accounting Graduate",
      "Power BI & DAX Specialist",
      "PostgreSQL & SQL Queries",
      "Executive Financial Reporting"
    ],
    stats: [
      { label: "Total Revenue Analyzed", value: "$25.4M+" },
      { label: "Orders Processed", value: "11,800+" },
      { label: "Data Accuracy Rate", value: "100%" },
      { label: "Dashboards Built", value: "15+" }
    ]
  },

  workflow: [
    {
      id: "wf-1",
      icon: "Database",
      title: "Clean & Validated With SQL & Excel",
      subtitle: "Robust Data Foundation",
      description: "Structured extraction from PostgreSQL and relational schemas. Performing data cleaning, validation, and multi-table relationships to ensure zero data anomalies.",
      badge: "Step 01"
    },
    {
      id: "wf-2",
      icon: "BarChart3",
      title: "Deploy Interactive Dashboards in Realtime",
      subtitle: "High-Impact Power BI & DAX",
      description: "Building responsive KPI cards, dynamic DAX measures, trend charts, and geographic state maps that translate raw numbers into crystal-clear stories.",
      badge: "Step 02"
    },
    {
      id: "wf-3",
      icon: "TrendingUp",
      title: "Actionable Insights for Business Success",
      subtitle: "Financial & Strategic Clarity",
      description: "Leveraging my accounting background to surface AOV, profit margins, cost variances, and regional forecasts that empower C-level decision-makers.",
      badge: "Step 03"
    }
  ],

  services: [
    {
      id: "data-analytics",
      title: "Data & Analytics",
      category: "Core Discipline",
      description: "End-to-end data pipelines from raw transactional logs to structured analytical datasets using SQL, Python, and Excel.",
      metrics: {
        kpi: "$23.14M+",
        kpiLabel: "Revenue Tracked",
        growth: "+14.2% YoY",
        chartType: "bar",
        bars: [45, 62, 58, 80, 95, 76, 88, 100]
      },
      features: [
        "PostgreSQL & relational data querying",
        "Python (pandas, NumPy) automated analysis",
        "Data validation & outlier cleansing",
        "Cross-table join optimization"
      ]
    },
    {
      id: "power-bi",
      title: "Power BI Dashboards",
      category: "Visualization",
      description: "Bespoke executive dashboards with DAX calculated measures, custom KPI cards, interactive slicers, and branded UI themes.",
      metrics: {
        kpi: "4,922+",
        kpiLabel: "Orders Visualized",
        growth: "+18.7% Margin",
        chartType: "line",
        bars: [30, 42, 65, 55, 78, 89, 94, 98]
      },
      features: [
        "Complex DAX measures & calculated columns",
        "Interactive geospatial Sales by State maps",
        "Sub-category product profitability charts",
        "Executive Key Insights takeaway panels"
      ]
    },
    {
      id: "financial-reporting",
      title: "Financial & KPI Reporting",
      category: "Accounting & Finance",
      description: "Applying university-honed accounting acumen to deliver transparent profit & loss reports, balance reconciliations, and cashflow monitoring.",
      metrics: {
        kpi: "100%",
        kpiLabel: "Reconciliation Rate",
        growth: "Zero Errors",
        chartType: "kpi",
        bars: [50, 60, 70, 85, 90, 92, 98, 100]
      },
      features: [
        "Average Order Value (AOV) tracking",
        "Cost accounting & variance tracking",
        "Daily reconciliation & cash management",
        "Stakeholder-ready financial reports"
      ]
    },
    {
      id: "virtual-assistance",
      title: "Virtual Assistance & Executive Support",
      category: "Operational Support",
      description: "Expert administrative support, calendar orchestration, inbox management, and stakeholder correspondence.",
      metrics: {
        kpi: "24/7",
        kpiLabel: "Communication Flow",
        growth: "Top Reliability",
        chartType: "bar",
        bars: [70, 75, 80, 85, 90, 95, 98, 100]
      },
      features: [
        "Priority email inbox management",
        "Executive calendar & scheduling",
        "Travel planning & itinerary prep",
        "Document organization & structured reporting"
      ]
    }
  ],

  projects: [
    {
      id: "global-superstore",
      title: "Global Superstore Sales Dashboard",
      role: "Power BI Data Analyst",
      period: "08/2026",
      badge: "Featured Analytics Project",
      image: "/Screenshot 2026-10-02 092719.png",
      summary: "This project studies Global Superstore sales performance and forecasts sales for the next seven days. I cleaned the data and built a Power BI dashboard showing sales by category, sub-category, state, and time, along with the forecast.",
      businessOverview: "Global Superstore is a retail company selling Technology, Furniture, and Office Supplies to customers across the United States.",
      businessQuestions: [
        "How much has the business sold, and how many orders and customers does it have?",
        "Which category earns the most?",
        "Which sub-categories sell the most and the least?",
        "How do sales change over time?",
        "Which states sell the most?",
        "What are sales expected to look like over the next seven days?"
      ],
      datasetInfo: "The dataset was downloaded from Kaggle and contains sales records for Global Superstore.",
      dataPreparation: [
        "Renamed the headings to make them clear and easy to understand and use.",
        "Arranged the data into a tidy, consistent layout so charts and filters group records correctly.",
        "Removed duplicate records to prevent the same sale from being counted more than once.",
        "Handled missing values to prevent gaps from distorting sales totals and averages."
      ],
      tools: ["Power BI"],
      toolsDescription: "Power BI was used to clean the data, build the dashboard, and create the seven-day sales forecast.",
      kpis: [
        { label: "Total Sales", value: "$2.26M", description: "The total money made. It shows how big the business is." },
        { label: "Total Orders", value: "4,922", description: "The number of orders placed. It shows how often customers buy." },
        { label: "Total Customers", value: "793", description: "The number of customers. It shows the size of the customer base." },
        { label: "Average Sales per Order", value: "$459.48", description: "The average spent per order. It shows how much each order is worth." }
      ],
      highlights: [
        "Cleaned and prepared the sales data in Power BI before building the report.",
        "Built visuals for category, sub-category, state, and time-based sales analysis.",
        "Created a seven-day sales forecast to support near-term planning."
      ],
      insights: [
        "Phones and Chairs were the top-performing sub-categories, generating the highest sales, while Bookcases and Copiers were at the lower end.",
        "Technology led category sales at $827.46K (36.59%), followed by Furniture at $728.66K (32.22%) and Office Supplies at $705.42K (31.19%). The distribution was fairly balanced across the three categories.",
        "The 793 customers placed 4,922 orders at an average of $459.48 per order, suggesting healthy, consistent spending."
      ],
      recommendations: [
        "Continue investing in Technology to sustain its slight lead.",
        "Maintain attention across all three categories, since Furniture and Office Supplies had sales close to Technology.",
        "Analyze state-level performance to identify where targeted marketing could have the greatest impact."
      ]
    },
    {
      id: "parch-posey",
      title: "Parch & Posey Sales Dashboard",
      role: "Power BI Developer – Data Analytics Capstone",
      period: "06/2026",
      badge: "PostgreSQL & Power BI Capstone",
      image: "/assets/Screenshot 2026-10-01 082706.png",
      summary: "This project studies the sales performance of Parch & Posey, a paper company. I answered ten business questions with SQL queries and presented the results in a Power BI dashboard. The dataset has five tables: accounts, orders, region, sales reps, and web events.",
      businessOverview: "Parch & Posey sells standard, gloss, and poster paper across the Northeast, Southeast, West, and Midwest. Its top customers by revenue include EOG Resources, Mosaic, IBM, and General Dynamics.",
      businessProblem: "The goal was to understand overall sales performance and customer behavior. There was no single reported problem, so I developed ten questions a business owner would want answered:",
      dashboardDescription: "The dashboard brings four KPIs, product revenue, top customers, monthly sales trends, web channel usage, and regional revenue together on one page.",
      businessQuestions: [
        "Which paper type generates the highest revenue?",
        "Who are the top ten customers by revenue?",
        "Which web channel is used the most?",
        "What are the monthly sales trends?",
        "Which sales rep generates the highest revenue?",
        "Which year recorded the highest total sales revenue?",
        "Which region has the highest number of customers?",
        "Which account has the highest average order value?",
        "How many accounts does each sales rep manage?",
        "What is the total revenue per region?"
      ],
      datasetInfo: "The training dataset was provided to teach SQL and was already well organized. It contains five relational tables:",
      dataDictionary: [
        "Accounts (one row per customer company): id, name, website, lat and long (company location), primary_poc (main contact), and sales_rep_id (the rep who manages the account).",
        "Orders (one row per order): id, account_id, occurred_at (order date and time), standard_qty, gloss_qty, poster_qty (units of each paper), total (total units), standard_amt_usd, gloss_amt_usd, poster_amt_usd (sales value by paper type), and total_amt_usd (total order value).",
        "Region: id and name (Northeast, Southeast, West, or Midwest).",
        "Sales reps: id, name, and region_id (the region the rep works in).",
        "Web events (one row per website visit): id, account_id, occurred_at, and channel (how the visitor arrived, such as direct, Facebook, organic, or AdWords)."
      ],
      dataPreparationDescription: "The dataset was provided as a training file to teach SQL and was already well organized, so no cleaning was needed. I used it as given to write the SQL queries and build the dashboard.",
      dataPreparation: [
        "The training dataset was already organized, so no additional data cleaning was needed."
      ],
      tools: ["PostgreSQL", "SQL Queries", "Power BI", "DAX Measures", "Data Modeling"],
      toolDescriptions: [
        "SQL: used to query the data and answer each business question.",
        "Power BI: used to build the dashboard and present the results visually."
      ],
      kpis: [
        { label: "Total Revenue", value: "$23.14M", description: "The total money made from sales. It shows how big and active the business is." },
        { label: "Total Orders", value: "7K", description: "The number of orders placed. It shows how often customers buy." },
        { label: "Total Customers", value: "351", description: "The number of customers who bought. It shows the size of the customer base." },
        { label: "Average Order Value", value: "$3.35K", description: "The average spent per order. It helps show whether to find new customers or encourage current customers to spend more." }
      ],
      highlights: [
        "Queried the relational dataset with SQL to answer ten business questions.",
        "Built a Power BI dashboard showing revenue, orders, customers, average order value, product revenue, customer rankings, monthly trends, web channels, and regional performance."
      ],
      sqlSnippets: [
        `-- Top Performing Sales Reps & Regional Revenue
SELECT r.name AS region_name, s.name AS rep_name,
       COUNT(o.id) AS total_orders,
       SUM(o.total_amt_usd) AS total_revenue
FROM sales_reps s
JOIN accounts a ON s.id = a.sales_rep_id
JOIN orders o ON a.id = o.account_id
JOIN region r ON r.id = s.region_id
GROUP BY 1, 2
ORDER BY total_revenue DESC;`
      ],
      sqlSnippetDescriptions: [
        "Joins sales reps, accounts, orders, and regions, then calculates order counts and revenue for each sales rep and region."
      ],
      insights: [
        "Standard paper generated the most revenue at $9.67M, compared with $7.59M for gloss and $5.88M for poster paper.",
        "The Northeast had the highest regional revenue ($7.7M) and the most customers; the Midwest had the lowest revenue ($3.7M).",
        "Pacific Life had the highest average order value at $19,639.",
        "Monthly sales rose from about $1.3M in January to just over $3M in December.",
        "Direct visits led with about 5,000, followed by Facebook (967), organic (952), and AdWords (908). These are visits, not confirmed purchases.",
        "Georgina managed 15 accounts while other reps managed 11 each; account counts alone do not establish an uneven workload."
      ],
      recommendations: [
        "Focus advertising and sales calls on standard paper, and offer bulk-order discounts to encourage larger orders.",
        "Grow the Northeast with targeted offers, loyalty or bulk-order discounts for top accounts, and a first-order discount for new customers. Track revenue, orders, and average order value for a few months, then keep what works.",
        "Check whether the Midwest has fewer customers or smaller orders. If customers are few, run advertising and sales visits with a first-order promotion; if orders are small, offer bulk-order discounts.",
        "Check whether the December peak repeats each year. If it does, run a pre-December offer and stock up in advance.",
        "Improve the website's Google rankings and ask other websites to link to the business to reach new customers.",
        "Compare revenue per sales rep before moving accounts, and rebalance the team only if the workload is uneven."
      ]
    },
    {
      id: "kora-sales-analysis",
      title: "Kora 2025 Sales, Demand & Cancellation Analysis",
      role: "SQL & Power BI Data Analyst",
      period: "11/2026",
      badge: "PostgreSQL & Power BI Case Study",
      image: "/assets/Screenshot 2026-11-09 153842.png",
      summary: "Analyzed Kora's 2025 order data with PostgreSQL and SQL, then built an interactive Power BI dashboard to examine sales, delivery statuses, and cancellation patterns.",
      businessOverview: "Kora's dataset covers customers, products, branches, sales channels, orders, and deliveries. Orders come through Account Manager, Branch Counter, Contract, and Online channels.",
      businessProblem: "Management needed a clearer understanding of 2025 order performance and cancellation patterns. The available order records needed to be turned into useful information showing order value, delivery status, cancellation causes, branch and channel performance, and monthly changes.",
      objectives: [
        "Analyse overall order performance for 2025.",
        "Identify trends in monthly order value and order volume.",
        "Examine cancellation patterns across branches and sales channels.",
        "Identify the major reasons for order cancellations.",
        "Calculate cancelled order value and its percentage of total order value.",
        "Review delivery statuses and outstanding pending orders.",
        "Present the findings in an interactive dashboard.",
        "Provide practical recommendations based on the analysis."
      ],
      solutionApproach: "The project was completed using PostgreSQL, SQL, Power BI, DAX, and Power Query. SQL aggregation functions such as COUNT, SUM, and DISTINCT COUNT were used to summarize the data, while DAX supported the interactive KPIs and Power BI visuals.",
      businessQuestions: [
        "How many orders were placed, and what value did they generate?",
        "How many orders were delivered, cancelled, pending, or partially delivered?",
        "Which branches and sales channels account for the most cancellations?",
        "What are the main reasons for cancellations?",
        "How much order value is lost through cancellations?",
        "How does order activity and value change month to month?"
      ],
      dataSource: "The dataset was provided through a Data Analytics Community as part of a practical learning activity. It contains information about orders, customers, products, branches, sales channels, and deliveries.",
      datasetInfo: "The Kora 2025 dataset was provided through a Data Analytics Community learning activity. It contains six tables covering orders, order lines, products, branches, customers, and deliveries.",
      dataDictionary: [
        "Orders: order ID and date, customer and branch IDs, channel, promised delivery date, status, and cancellation reasons.",
        "Order Lines: order-line and order IDs, product ID, quantity, list price, discount, gross value, discount value, and net order value in NGN.",
        "Products: product ID and name, category, unit of measure, launch date, and active status.",
        "Branches: branch ID and name, region ID, and city ID.",
        "Customers: customer ID and name, region ID, industry, and segment.",
        "Deliverers: delivery and order IDs, branch, carrier, promised, dispatched, and delivered dates, status, shipping cost, and exception reasons."
      ],
      dataPreparation: [
        "Imported and inspected the tables and their fields.",
        "Promoted the first row of the Branches table to replace generic column headings with the correct field names.",
        "Reviewed date, order, quantity, financial, and status fields for analysis.",
        "Connected tables through their relevant IDs, including order, customer, branch, and product IDs.",
        "Validated order counts and cancellation figures using distinct order IDs where appropriate, and checked measures against order statuses."
      ],
      tools: ["PostgreSQL", "SQL", "Power BI", "DAX", "Power Query"],
      kpis: [
        { label: "Total Orders", value: "6,001" },
        { label: "Total Order Value", value: "₦17.71bn" },
        { label: "Cancelled Value", value: "₦604.08M" },
        { label: "Cancelled Orders", value: "219" }
      ],
      highlights: [
        "Used SQL aggregations to analyze order counts and values by channel, status, month, branch, and cancellation reason.",
        "Created DAX measures for total, cancelled, delivered, pending, and partially delivered orders, as well as total value, cancelled value, and cancelled-value percentage.",
        "Built an interactive dashboard with top categories by value, cancellation reasons, monthly order value, cancelled value by branch, and a status slicer."
      ],
      insights: [
        "Of 6,001 orders, 5,519 were delivered, 219 cancelled, 227 pending, and 36 partially delivered.",
        "Cancelled orders represented approximately ₦604.08M. Credit holds accounted for 89 cancellations, customer requirement changes for 73, and unavailable stock for 57.",
        "Lagos recorded 120 cancellations (54.79%) and approximately ₦433.36M in cancelled value (71.74%).",
        "The Contract channel had 974 orders, 27 cancellations, and approximately ₦288.98M in cancelled value; all Contract orders in the dataset were associated with Lagos.",
        "Monthly order value rose from approximately ₦646.20M in April to ₦1.57bn in May, then declined from approximately ₦2.66bn in November to ₦2.12bn in December."
      ],
      recommendations: [
        "Investigate cancellations and cancelled order value in Lagos, with particular attention to the Contract channel.",
        "Review credit approval, payment follow-up, and customer communication to address credit-hold cancellations.",
        "Improve inventory planning and coordination between sales and inventory teams to reduce cancellations caused by unavailable stock.",
        "Confirm product specifications, quantities, and customer requirements before processing high-value orders.",
        "Review the 227 pending orders regularly and follow up on delays with the relevant sales and delivery teams.",
        "Investigate the factors behind the sharp April-to-May increase and November-to-December decline to improve planning."
      ]
    }
  ],

  workHistory: [
    {
      id: "exp-1",
      role: "Secretary",
      company: "DE-Dove Paint Limited",
      location: "Port Harcourt, Nigeria",
      period: "10/2025 - Present",
      type: "Full-Time",
      description: "Organizing business operations, maintaining daily data records, inventory tracking, and client correspondence.",
      achievements: [
        "Improved record-keeping and reporting by organizing daily data, making it easier for management to track performance and make decisions.",
        "Reduced stock errors by introducing a more structured way of tracking stock in and stock out.",
        "Supported better customer experience by guiding clients clearly, leading to more repeat purchases."
      ],
      skillsUsed: ["Data Organization", "Inventory Tracking", "Record Keeping", "Client Relations"]
    },
    {
      id: "exp-2",
      role: "Executive Support",
      company: "Boozme Technologies LTD",
      location: "Remote",
      period: "11/2025",
      type: "Remote / Contract",
      description: "Provided remote virtual assistance, executive schedule management, email triage, and workflow coordination.",
      achievements: [
        "Kept the inbox organized, making it easier to identify and respond to important messages on time.",
        "Improved communication flow by following up on tasks and ensuring nothing was missed.",
        "Supported decision-making by providing clear and timely updates and reports."
      ],
      skillsUsed: ["Email Management", "Executive Scheduling", "Task Follow-up", "Virtual Assistance"]
    },
    {
      id: "exp-3",
      role: "Cashier & Financial Reconciliation",
      company: "Retail Outlet",
      location: "Port Harcourt, Nigeria",
      period: "05/2025",
      type: "On-site",
      description: "Executed high-volume retail transactions, ledger balancing, financial record validation, and daily reporting.",
      achievements: [
        "Managed daily cash transactions with high accuracy and accountability.",
        "Balanced accounts daily and maintained transparent financial records.",
        "Prepared and submitted structured daily reports to management.",
        "Demonstrated unwavering integrity and reliability in financial stewardship."
      ],
      skillsUsed: ["Cash Handling", "Account Balancing", "Financial Reporting", "Ledger Accuracy"]
    }
  ],

  education: {
    degree: "B.Sc. Accounting",
    institution: "University Of Port Harcourt",
    location: "Port Harcourt, Rivers State, Nigeria",
    period: "01/2019 - 11/2024",
    highlights: [
      "Rigorous training in financial accounting, auditing, cost analysis, and commercial mathematics.",
      "Applied statistical principles and spreadsheet modeling to business accounting case studies.",
      "Graduated with a strong foundation in reconciling accounts, financial controls, and analytical thinking."
    ]
  },

  skills: {
    technical: [
      { name: "Power BI & Dashboard Development", level: 95, category: "BI & Visualization" },
      { name: "SQL & Relational Databases (PostgreSQL)", level: 90, category: "Data Management" },
      { name: "Advanced Microsoft Excel", level: 95, category: "Spreadsheets" },
      { name: "Power Query & DAX Measures", level: 90, category: "BI & Visualization" },
      { name: "Python (pandas, NumPy)", level: 82, category: "Programming" },
      { name: "KPI & Business Reporting", level: 95, category: "Analytics" },
      { name: "Data Cleaning & Validation", level: 92, category: "Data Management" },
      { name: "Virtual Assistance (Email, Calendar, Travel)", level: 88, category: "Administration" }
    ],
    soft: [
      { name: "Attention to Detail", icon: "CheckCircle2", desc: "Rigorous verification of figures, reconciliations, and dashboard metrics." },
      { name: "Problem Solving", icon: "Lightbulb", desc: "Resolving data modelling bottlenecks, schema issues, and DAX aggregation errors." },
      { name: "Critical Thinking", icon: "Brain", desc: "Extracting actionable business implications from complex raw datasets." },
      { name: "Communication", icon: "MessageSquare", desc: "Presenting technical insights clearly to non-technical stakeholders and executives." },
      { name: "Team Work", icon: "Users", desc: "Collaborating seamlessly across cross-functional departments, sales, and management." }
    ]
  }
};
