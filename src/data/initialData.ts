import { ResumeData } from '../types';

export const initialData: ResumeData = {
  personalInfo: {
    fullName: "PRADEEP M",
    location: "Hyderabad, Telangana",
    phone: "+91-99999 99999",
    email: "pradeepm.analyst@gmail.com",
    linkedin: "linkedin.com/in/pradeepanalyst",
    portfolio: "Portfolio",
    customFields: [],
    headerAlign: 'center'
  },
  summary: [
    "Proven ability in analyzing large datasets, debugging SQL queries, and transforming data to drive business decisions.",
    "Proficient in creating compelling, interactive dashboards using Power BI, enhancing data accessibility and understanding.",
    "Strong command over Excel, SQL, Power BI, enabling efficient data manipulation and analysis.",
    "Proficient in market research, requirement gathering, qualitative and quantitative analysis."
  ],
  coursework: [
    "Data Integrity",
    "Data Governance",
    "Generative AI",
    "Requirement Gathering",
    "Data Visualization",
    "Data Manipulation",
    "Data Mining",
    "Business Impact Analysis"
  ],
  experience: [
    {
      id: "1",
      company: "Deloitte",
      role: "Data Integrity & Reporting Analyst",
      startDate: "June 2024",
      endDate: "Present",
      description: [
        "Manage and enhance client data across multiple CRM tools, ensuring up-to-date and accurate information.",
        "Perform lead verification by researching on LinkedIn and other sources to identify and correct data inconsistencies.",
        "Oversee data accuracy and consistency within Deloitte's databases through ongoing validation, audits, and updates, leveraging strong analytical skills and attention to detail."
      ]
    },
    {
      id: "2",
      company: "AtliQ Technologies",
      role: "Data Analyst Intern",
      startDate: "Mar 2024",
      endDate: "Mar 2024",
      description: [
        "Performed data variance analysis and debugged SQL queries, demonstrating critical thinking and attention to detail to ensure 100% accuracy in data extraction from MySQL Workbench.",
        "Applied advanced data cleaning and data normalization techniques, showcasing problem-solving skills to maintain data integrity and optimize retrieval processes.",
        "Designed and delivered customizable dashboards using Power BI, leveraging creativity and stakeholder communication to provide actionable insights."
      ]
    }
  ],
  projects: [
    {
      id: "1",
      title: "Festive Campaign Analysis",
      technologies: "SQL, Power BI, PowerPoint | Live Dashboard",
      startDate: "Feb 2024",
      endDate: "",
      description: [
        "During Diwali and Sankranti campaigns across 50+ Southern Indian retail stores, Utilized SQL to analyze transactional data and identify purchase trends. Built an interactive Power BI dashboard for enhanced data visualization. This analysis led to the discovery of a 110% average increase in revenue during both campaigns, informing future strategies."
      ]
    },
    {
      id: "2",
      title: "Business Insights 360",
      technologies: "Excel, Power BI, Dax, Power Query, SQL | Live Dashboard",
      startDate: "Jan 2024",
      endDate: "",
      description: [
        "Modernized Atliq's reporting by replacing Excel with a Power BI dashboard, integrating data from Excel/CSV and SQL. Created a data model and visualizations across 5 departments, optimizing with DAX Studio for a 5% performance boost. This empowered Atliq to make data-driven decisions, projecting a 10% revenue increase and 20% expense reduction."
      ]
    },
    {
      id: "3",
      title: "AtliQ Finance Reports",
      technologies: "Excel, Pivot Table, Dax | GitHub Repository",
      startDate: "Dec 2023",
      endDate: "",
      description: [
        "Created a 4-year P&L Report for Atliq Hardware in Excel, using Pivot Tables and DAX to analyze revenue. Automated data cleaning with Power Query, saving 4 hours, and implemented DAX measures for enhanced user experience, reducing data processing time by 50%. This enabled real-time insights for data-driven decision-making."
      ]
    }
  ],
  skills: [
    {
      category: "Analytical Tools",
      items: "Excel, Power BI, Power Query, Tableau"
    },
    {
      category: "Languages",
      items: "Python, SQL"
    },
    {
      category: "Technologies/Frameworks",
      items: "GitHub, WordPress, Pandas, NumPy"
    }
  ],
  education: [
    {
      id: "1",
      institution: "Vellore Institute of Technology",
      degree: "Bachelor of Science - CGPA: 8.45",
      startDate: "Aug 2020",
      endDate: "May 2023",
      location: "Vellore, Tamil Nadu"
    }
  ],
  certifications: [
    "Accenture North America: Data Analytics And Visualization - View Credentials",
    "Tata Data Visualization: Empowering Business With Effective Insights - View Credentials",
    "Google Data Analytics, Coursera - View Credentials",
    "Codebasics Community Champion - View Certificate of Appreciation"
  ],
  sectionOrder: [
    "summary",
    "coursework",
    "experience",
    "projects",
    "skills",
    "education",
    "certifications"
  ],
  sectionTitles: {
    summary: "Profile Summary",
    coursework: "Relevant Coursework",
    experience: "Experience",
    projects: "Projects",
    skills: "Technical Skills",
    education: "Education",
    certifications: "Extracurricular / Certifications"
  },
  sectionSettings: {
    summary: { showBulletPoints: true, isVisible: true },
    coursework: { showBulletPoints: true, isVisible: true },
    experience: { showBulletPoints: true, isVisible: true },
    projects: { showBulletPoints: true, isVisible: true },
    skills: { showBulletPoints: true, isVisible: true },
    education: { showBulletPoints: true, isVisible: true },
    certifications: { showBulletPoints: true, isVisible: true }
  },
  customSections: [],
  font: "serif",
  fontSizes: {
    name: 22,
    headings: 14,
    subheadings: 11,
    body: 10.5
  },
  spacing: {
    section: 10,
    item: 2,
    titleBottom: 2,
    bullet: 1,
    headerBottom: 5,
    nameBottom: 2,
    contactGap: 4
  },
  enableBackgroundGraphics: true
};
