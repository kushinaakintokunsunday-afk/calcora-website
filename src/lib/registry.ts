import type { CountryCode } from "./countries";

export type CalculatorCategory = "mortgage" | "finance" | "investment" | "tax" | "health" | "utility";

export const CATEGORY_LABELS: Record<CalculatorCategory, string> = {
  mortgage: "Loans & Mortgage",
  finance: "Personal Finance",
  investment: "Investing",
  tax: "Taxes",
  health: "Health & Fitness",
  utility: "Everyday Tools",
};

export interface CalculatorMeta {
  slug: string;
  path: string;
  title: string;
  h1: string;
  description: string;
  category: CalculatorCategory;
  subcategory: string;
  countryScope: "global" | CountryCode[];
  related: string[];
  keywords: string[];
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "mortgage-calculator",
    path: "/mortgage-calculator/",
    title: "Mortgage Calculator",
    h1: "Mortgage Calculator",
    description:
      "Calculate your monthly mortgage payments, total interest, and view a full amortization schedule.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US", "UK", "CA", "AU"],
    related: ["emi-calculator", "loan-affordability-calculator", "debt-payoff-calculator"],
    keywords: [
      "mortgage calculator with pmi and taxes",
      "how much is my monthly mortgage payment",
      "30 year mortgage calculator",
      "mortgage amortization schedule",
    ],
  },
  {
    slug: "emi-calculator",
    path: "/emi-calculator/",
    title: "EMI Calculator",
    h1: "EMI Calculator",
    description:
      "Compute equated monthly installments for any loan with a detailed amortization breakdown.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["mortgage-calculator", "loan-affordability-calculator", "debt-payoff-calculator"],
    keywords: [
      "loan emi calculator",
      "how to calculate emi on a loan",
      "monthly installment calculator",
    ],
  },
  {
    slug: "compound-interest-calculator",
    path: "/compound-interest-calculator/",
    title: "Compound Interest Calculator",
    h1: "Compound Interest Calculator",
    description:
      "See how your money grows over time with compound interest. View year-by-year breakdowns.",
    category: "investment",
    subcategory: "Compound Growth",
    countryScope: "global",
    related: ["retirement-calculator", "inflation-calculator", "loan-affordability-calculator"],
    keywords: [
      "compound interest calculator monthly contribution",
      "how to calculate compound interest",
      "daily vs monthly compounding",
    ],
  },
  {
    slug: "inflation-calculator",
    path: "/inflation-calculator/",
    title: "Inflation Calculator",
    h1: "Inflation Calculator",
    description:
      "Find out what your money will be worth in the future or what past amounts equal today.",
    category: "investment",
    subcategory: "Purchasing Power",
    countryScope: "global",
    related: ["compound-interest-calculator", "retirement-calculator", "percentage-calculator"],
    keywords: [
      "inflation calculator by country",
      "what will money be worth in the future",
      "purchasing power calculator",
    ],
  },
  {
    slug: "bmi-calculator",
    path: "/bmi-calculator/",
    title: "BMI Calculator",
    h1: "BMI Calculator",
    description: "Calculate your Body Mass Index using metric or imperial units. Know your category instantly.",
    category: "health",
    subcategory: "Body & Nutrition",
    countryScope: "global",
    related: ["calorie-calculator", "percentage-calculator"],
    keywords: [
      "bmi calculator kg and cm",
      "what is my bmi and healthy weight",
      "bmi chart for adults",
    ],
  },
  {
    slug: "calorie-calculator",
    path: "/calorie-calculator/",
    title: "Calorie Calculator",
    h1: "Calorie Calculator",
    description:
      "Find your daily calorie needs based on the Mifflin-St Jeor equation. Get targets for weight loss or gain.",
    category: "health",
    subcategory: "Body & Nutrition",
    countryScope: "global",
    related: ["bmi-calculator", "percentage-calculator"],
    keywords: [
      "how many calories should i eat a day",
      "calorie deficit calculator to lose weight",
      "daily calorie needs calculator",
    ],
  },
  {
    slug: "paycheck-calculator",
    path: "/paycheck-calculator/",
    title: "Paycheck Calculator",
    h1: "Paycheck Calculator",
    description: "Estimate your take-home pay after federal tax, state tax, and other deductions.",
    category: "tax",
    subcategory: "Income Tax",
    countryScope: ["US", "UK", "CA", "AU"],
    related: ["loan-affordability-calculator", "retirement-calculator", "percentage-calculator"],
    keywords: [
      "take home pay calculator after taxes",
      "how much tax is taken out of my paycheck",
      "salary to hourly calculator",
    ],
  },
  {
    slug: "loan-affordability-calculator",
    path: "/loan-affordability-calculator/",
    title: "Loan Affordability Calculator",
    h1: "Loan Affordability Calculator",
    description: "Find out how much you can borrow based on your monthly budget and interest rate.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["mortgage-calculator", "emi-calculator", "debt-payoff-calculator"],
    keywords: [
      "how much house can i afford on 60k salary",
      "loan amount based on monthly payment",
      "what can i afford to borrow",
    ],
  },
  {
    slug: "debt-payoff-calculator",
    path: "/debt-payoff-calculator/",
    title: "Debt Payoff Calculator",
    h1: "Debt Payoff Calculator",
    description: "Compare avalanche vs snowball strategies and see how fast you can become debt-free.",
    category: "finance",
    subcategory: "Debt Payoff",
    countryScope: "global",
    related: ["loan-affordability-calculator", "percentage-calculator", "emi-calculator"],
    keywords: [
      "how long to pay off debt calculator",
      "debt snowball vs avalanche",
      "balance transfer payoff calculator",
    ],
  },
  {
    slug: "percentage-calculator",
    path: "/percentage-calculator/",
    title: "Percentage Calculator",
    h1: "Percentage Calculator",
    description: "Calculate percentages, percentage changes, and convert between fractions and percentages.",
    category: "utility",
    subcategory: "Math",
    countryScope: "global",
    related: ["compound-interest-calculator", "inflation-calculator", "debt-payoff-calculator"],
    keywords: [
      "what percent is x of y",
      "percentage change calculator",
      "add or subtract a percentage",
    ],
  },
  {
    slug: "retirement-calculator",
    path: "/retirement-calculator/",
    title: "Retirement Calculator",
    h1: "Retirement Calculator",
    description: "Project your retirement savings and see how contributions grow over decades.",
    category: "investment",
    subcategory: "Retirement",
    countryScope: "global",
    related: ["compound-interest-calculator", "inflation-calculator", "paycheck-calculator"],
    keywords: [
      "retirement calculator with employer match",
      "how much do i need to retire",
      "401k growth calculator",
    ],
  },
{
    slug: "vat-calculator",
    path: "/vat-calculator/",
    title: "VAT / Sales Tax Calculator",
    h1: "VAT / Sales Tax Calculator",
    description: "Add or remove VAT from any price. Supports UK, EU, and custom tax rates.",
    category: "tax",
    subcategory: "Sales & VAT",
    countryScope: ["UK", "CA", "AU"],
    related: ["percentage-calculator", "paycheck-calculator", "loan-affordability-calculator"],
    keywords: [
      "add vat to a price calculator",
      "remove vat from price",
      "uk vat calculator 2024",
    ],
  },
  {
    slug: "cd-calculator",
    path: "/cd-calculator/",
    title: "CD Calculator",
    h1: "Certificate of Deposit (CD) Calculator",
    description:
      "Calculate the maturity value and interest earned on a certificate of deposit with monthly or annual compounding.",
    category: "investment",
    subcategory: "Compound Growth",
    countryScope: ["US"],
    related: ["compound-interest-calculator", "apy-calculator", "retirement-calculator"],
    keywords: [
      "cd calculator interest maturity",
      "how much will a cd earn",
      "cd rates calculation",
    ],
  },
  {
    slug: "apy-calculator",
    path: "/apy-calculator/",
    title: "APY Calculator",
    h1: "APY Calculator",
    description:
      "Convert APR to APY, see how compounding frequency boosts your effective annual yield, and compare earnings.",
    category: "investment",
    subcategory: "Compound Growth",
    countryScope: "global",
    related: ["cd-calculator", "compound-interest-calculator", "simple-interest-calculator"],
    keywords: [
      "apr to apy conversion",
      "how does compounding frequency affect apy",
      "effective annual rate calculator",
    ],
  },
  {
    slug: "auto-loan-calculator",
    path: "/auto-loan-calculator/",
    title: "Auto Loan Calculator",
    h1: "Auto Loan Calculator",
    description:
      "Estimate monthly car payments, total interest, and see a full amortization schedule for your auto loan.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["emi-calculator", "loan-affordability-calculator", "personal-loan-calculator"],
    keywords: [
      "car loan payment calculator",
      "auto loan monthly payment",
      "car financing interest calculator",
    ],
  },
  {
    slug: "personal-loan-calculator",
    path: "/personal-loan-calculator/",
    title: "Personal Loan Calculator",
    h1: "Personal Loan Calculator",
    description:
      "Calculate monthly payments, total interest, and a payoff schedule for any personal loan.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["emi-calculator", "debt-payoff-calculator", "loan-affordability-calculator"],
    keywords: [
      "personal loan monthly payment",
      "personal loan interest calculator",
      "how much will a personal loan cost",
    ],
  },
  {
    slug: "amortization-calculator",
    path: "/amortization-calculator/",
    title: "Amortization Calculator",
    h1: "Loan Amortization Calculator",
    description:
      "Generate a complete loan amortization schedule showing every principal and interest payment over the life of the loan.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["mortgage-calculator", "emi-calculator", "auto-loan-calculator"],
    keywords: [
      "amortization schedule generator",
      "loan amortization table",
      "principal and interest breakdown",
    ],
  },
  {
    slug: "simple-interest-calculator",
    path: "/simple-interest-calculator/",
    title: "Simple Interest Calculator",
    h1: "Simple Interest Calculator",
    description:
      "Calculate simple interest on any loan or investment with clear principal, rate, and time inputs.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["compound-interest-calculator", "apy-calculator", "percentage-calculator"],
    keywords: [
      "simple interest calculator",
      "simple interest formula",
      "how to calculate simple interest",
    ],
  },
  {
    slug: "dti-ratio-calculator",
    path: "/dti-ratio-calculator/",
    title: "Debt-to-Income (DTI) Ratio Calculator",
    h1: "Debt-to-Income (DTI) Ratio Calculator",
    description:
      "Calculate your debt-to-income ratio and see whether your monthly debt load is within healthy lending limits.",
    category: "finance",
    subcategory: "Debt Payoff",
    countryScope: "global",
    related: ["loan-affordability-calculator", "mortgage-calculator", "debt-payoff-calculator"],
    keywords: [
      "debt to income ratio calculator",
      "dti calculator mortgage",
      "what is a good debt to income ratio",
    ],
  },
  {
    slug: "savings-goal-calculator",
    path: "/savings-goal-calculator/",
    title: "Savings Goal Calculator",
    h1: "Savings Goal Calculator",
    description:
      "Find out how long it takes to reach a savings goal with monthly contributions and interest, or how much to save each month.",
    category: "finance",
    subcategory: "Savings & Net Worth",
    countryScope: "global",
    related: ["compound-interest-calculator", "compound-savings-calculator", "retirement-calculator"],
    keywords: [
      "savings goal calculator",
      "how long to save 10000 with monthly contributions",
      "how much should i save each month calculator",
    ],
  },
  {
    slug: "cagr-calculator",
    path: "/cagr-calculator/",
    title: "CAGR Calculator",
    h1: "Compound Annual Growth Rate (CAGR) Calculator",
    description:
      "Calculate the compound annual growth rate of an investment from its start and end values over any period.",
    category: "investment",
    subcategory: "Growth Metrics",
    countryScope: "global",
    related: ["compound-interest-calculator", "apy-calculator", "rule-of-72-calculator", "retirement-calculator"],
    keywords: [
      "cagr calculator",
      "compound annual growth rate formula",
      "investment growth rate calculator",
    ],
  },
  {
    slug: "compound-savings-calculator",
    path: "/compound-savings-calculator/",
    title: "Compound Savings Calculator",
    h1: "Compound Savings Calculator",
    description:
      "Project how your savings grow when you add money monthly and earn compounding interest, year after year.",
    category: "investment",
    subcategory: "Compound Growth",
    countryScope: "global",
    related: ["compound-interest-calculator", "savings-goal-calculator", "retirement-calculator"],
    keywords: [
      "compound savings calculator",
      "monthly contribution compound interest",
      "how much will my savings grow",
    ],
  },
  {
    slug: "loan-comparison-calculator",
    path: "/loan-comparison-calculator/",
    title: "Loan Comparison Calculator",
    h1: "Loan Comparison Calculator",
    description:
      "Compare two loan offers side by side: monthly payments, total interest, fees, and total cost over the life of each loan.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["loan-affordability-calculator", "mortgage-calculator", "auto-loan-calculator", "personal-loan-calculator"],
    keywords: [
      "compare loans calculator",
      "which loan is better monthly payment or total cost",
      "loan comparison monthly interest",
    ],
  },
  {
    slug: "rule-of-72-calculator",
    path: "/rule-of-72-calculator/",
    title: "Rule of 72 Calculator",
    h1: "Rule of 72 Calculator",
    description:
      "Estimate how long it takes your money to double with the Rule of 72, or what return you need to double by a target date.",
    category: "investment",
    subcategory: "Growth Metrics",
    countryScope: "global",
    related: ["cagr-calculator", "compound-interest-calculator", "apy-calculator"],
    keywords: [
      "rule of 72 calculator",
      "how long to double my money",
      "what rate to double money in 10 years",
    ],
  },
  {
    slug: "net-worth-calculator",
    path: "/net-worth-calculator/",
    title: "Net Worth Calculator",
    h1: "Net Worth Calculator",
    description:
      "Add up your assets, subtract your debts, and track exactly where your money stands today.",
    category: "finance",
    subcategory: "Savings & Net Worth",
    countryScope: "global",
    related: ["debt-payoff-calculator", "savings-goal-calculator", "retirement-calculator"],
    keywords: [
      "net worth calculator",
      "how to calculate net worth",
      "assets minus liabilities calculator",
    ],
  },
  {
    slug: "emergency-fund-calculator",
    path: "/emergency-fund-calculator/",
    title: "Emergency Fund Calculator",
    h1: "Emergency Fund Calculator",
    description:
      "Find out how much to keep in your emergency fund and how long it takes to build it with your monthly savings.",
    category: "finance",
    subcategory: "Savings & Net Worth",
    countryScope: "global",
    related: ["savings-goal-calculator", "net-worth-calculator", "debt-payoff-calculator"],
    keywords: [
      "emergency fund calculator",
      "how much should i save for emergencies",
      "emergency savings how many months expenses",
    ],
  },
  {
    slug: "biweekly-mortgage-calculator",
    path: "/biweekly-mortgage-calculator/",
    title: "Biweekly Mortgage Calculator",
    h1: "Biweekly Mortgage Calculator",
    description:
      "See how a biweekly payment schedule shrinks your mortgage term and saves thousands in interest.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US", "UK", "CA", "AU"],
    related: ["mortgage-calculator", "amortization-calculator", "loan-affordability-calculator"],
    keywords: [
      "biweekly mortgage calculator",
      "biweekly vs monthly mortgage payments",
      "can biweekly payments save mortgage interest",
    ],
  },
  {
    slug: "401k-calculator",
    path: "/401k-calculator/",
    title: "401(k) Calculator",
    h1: "401(k) Retirement Calculator",
    description:
      "Project your 401(k) balance by age, including employee contributions and employer match, with compound growth.",
    category: "investment",
    subcategory: "Retirement",
    countryScope: ["US"],
    related: ["retirement-calculator", "compound-savings-calculator", "compound-interest-calculator"],
    keywords: [
      "401k calculator with employer match",
      "how much will my 401k be worth",
      "retirement 401k projection",
    ],
  },
  {
    slug: "hourly-wage-calculator",
    path: "/hourly-wage-calculator/",
    title: "Hourly Wage Calculator",
    h1: "Hourly to Annual Salary Calculator",
    description:
      "Convert your hourly rate into annual, monthly, biweekly, and weekly pay based on hours worked per week.",
    category: "finance",
    subcategory: "Salary & Income",
    countryScope: "global",
    related: ["paycheck-calculator", "percentage-calculator", "retirement-calculator"],
    keywords: [
      "hourly to annual salary calculator",
      "how much is my hourly rate worth",
      "hourly wage to monthly salary",
    ],
  },
  {
    slug: "tax-bracket-calculator",
    path: "/tax-bracket-calculator/",
    title: "Tax Bracket Calculator",
    h1: "US Tax Bracket Calculator",
    description:
      "See which federal tax bracket you fall into — and exactly how much you owe — using the latest IRS brackets.",
    category: "tax",
    subcategory: "Income Tax",
    countryScope: ["US"],
    related: ["paycheck-calculator", "percentage-calculator", "dti-ratio-calculator"],
    keywords: [
      "federal tax bracket calculator",
      "what tax bracket am i in 2025",
      "marginal tax bracket vs effective tax rate",
    ],
  },
  {
    slug: "student-loan-calculator",
    path: "/student-loan-calculator/",
    title: "Student Loan Calculator",
    h1: "Student Loan Calculator",
    description: "Estimate your federal or private student loan monthly payment, total interest, and see a full payoff schedule.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: ["US"],
    related: ["loan-affordability-calculator", "debt-payoff-calculator", "personal-loan-calculator", "simple-interest-calculator"],
    keywords: [
      "student loan calculator",
      "monthly student loan payment",
      "how much will i pay for student loans",
      "student loan interest calculator",
      "private vs federal student loans",
    ],
  },
  {
    slug: "car-affordability-calculator",
    path: "/car-affordability-calculator/",
    title: "Car Affordability Calculator",
    h1: "Car Affordability Calculator",
    description: "Find the maximum car price you can afford based on your monthly budget, down payment, and loan term.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["auto-loan-calculator", "loan-affordability-calculator", "personal-loan-calculator", "loan-comparison-calculator"],
    keywords: [
      "car affordability calculator",
      "how much car can i afford",
      "auto loan budget",
      "car payment calculator",
      "vehicle financing",
    ],
  },
  {
    slug: "credit-card-payoff-calculator",
    path: "/credit-card-payoff-calculator/",
    title: "Credit Card Payoff Calculator",
    h1: "Credit Card Payoff Calculator",
    description: "See how long it takes to pay off your credit card balance and how much interest you will pay.",
    category: "finance",
    subcategory: "Debt Payoff",
    countryScope: "global",
    related: ["debt-payoff-calculator", "personal-loan-calculator", "loan-comparison-calculator", "compound-interest-calculator"],
    keywords: [
      "credit card payoff calculator",
      "how long to pay off credit card",
      "credit card interest calculator",
      "paying off credit card debt",
      "minimum payment credit card",
    ],
  },
  {
    slug: "roi-calculator",
    path: "/roi-calculator/",
    title: "ROI Calculator",
    h1: "ROI Calculator",
    description: "Calculate your return on investment (ROI) and annualized rate for any stock, property, or other investment.",
    category: "investment",
    subcategory: "Growth Metrics",
    countryScope: "global",
    related: ["cagr-calculator", "compound-interest-calculator", "rule-of-72-calculator", "net-worth-calculator"],
    keywords: [
      "roi calculator",
      "return on investment",
      "investment profit",
      "annualized return",
      "how to calculate roi",
    ],
  },
  {
    slug: "mortgage-refinance-calculator",
    path: "/mortgage-refinance-calculator/",
    title: "Mortgage Refinance Calculator",
    h1: "Mortgage Refinance Calculator",
    description: "Compare your current mortgage to a new refinance offer and find the break-even point on closing costs.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US", "UK", "CA", "AU"],
    related: ["mortgage-calculator", "biweekly-mortgage-calculator", "loan-comparison-calculator", "amortization-calculator"],
    keywords: [
      "mortgage refinance calculator",
      "when to refinance",
      "refinance savings",
      "closing costs vs monthly savings",
      "break even refinance",
    ],
  },
  {
    slug: "sales-tax-calculator",
    path: "/sales-tax-calculator/",
    title: "Sales Tax Calculator",
    h1: "Sales Tax Calculator",
    description: "Add or remove sales tax from any price instantly with our free sales tax calculator.",
    category: "tax",
    subcategory: "Sales & VAT",
    countryScope: "global",
    related: ["vat-calculator", "percentage-calculator", "paycheck-calculator", "inflation-calculator"],
    keywords: [
      "sales tax calculator",
      "add sales tax",
      "remove sales tax",
      "tax rate calculator",
      "calculate sales tax",
    ],
  },
  {
    slug: "australia-mortgage-payment-calculator",
    path: "/australia-mortgage-payment-calculator/",
    title: "Australia Mortgage Payment Calculator",
    h1: "Australia Mortgage Payment Calculator",
    description:
      "Estimate monthly Australian home loan repayments with deposit, interest rate and loan term. Includes guidance on LMI, stamp duty and offset accounts.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["AU"],
    related: ["mortgage-calculator", "loan-affordability-calculator", "emi-calculator"],
    keywords: [
      "australia mortgage calculator",
      "home loan repayment calculator australia",
      "australian mortgage payment calculator",
    ],
  },
  {
    slug: "canada-mortgage-payment-calculator",
    path: "/canada-mortgage-payment-calculator/",
    title: "Canada Mortgage Payment Calculator",
    h1: "Canada Mortgage Payment Calculator",
    description:
      "Calculate Canadian mortgage payments with down payment, interest rate and amortization. Covers CMHC insurance, the stress test and closing costs.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["CA"],
    related: ["mortgage-calculator", "loan-affordability-calculator", "emi-calculator"],
    keywords: [
      "canada mortgage payment calculator",
      "canadian mortgage calculator",
      "mortgage calculator canada stress test",
    ],
  },
  {
    slug: "uk-mortgage-payment-calculator",
    path: "/uk-mortgage-payment-calculator/",
    title: "UK Mortgage Payment Calculator",
    h1: "UK Mortgage Payment Calculator",
    description:
      "Estimate UK mortgage repayments by loan-to-value, interest rate and term. Covers product fees, early repayment charges, stamp duty and repayment types.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["UK"],
    related: ["mortgage-calculator", "loan-affordability-calculator", "emi-calculator"],
    keywords: [
      "uk mortgage payment calculator",
      "mortgage repayment calculator uk",
      "uk mortgage calculator free",
    ],
  },
  {
    slug: "15-vs-30-year-mortgage-calculator",
    path: "/15-vs-30-year-mortgage-calculator/",
    title: "15 vs 30 Year Mortgage Calculator",
    h1: "15 vs 30 Year Mortgage Calculator",
    description:
      "Compare a 15-year and 30-year mortgage side by side: monthly payment, total interest and how much the shorter term saves you.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US"],
    related: ["mortgage-calculator", "biweekly-mortgage-calculator", "amortization-calculator"],
    keywords: [
      "15 vs 30 year mortgage calculator",
      "15 year vs 30 year mortgage interest cost",
      "should i get a 15 or 30 year mortgage",
    ],
  },
  {
    slug: "mortgage-payment-on-250k",
    path: "/mortgage-payment-on-250k/",
    title: "Mortgage Payment on a $250,000 Loan",
    h1: "Mortgage Payment on a $250,000 Loan",
    description:
      "See the monthly payment and total interest on a $250,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "amortization-calculator", "mortgage-refinance-calculator"],
    keywords: [
      "mortgage payment on 250k loan",
      "monthly payment on a 250000 mortgage",
      "250k mortgage payment",
    ],
  },
  {
    slug: "mortgage-payment-on-300k",
    path: "/mortgage-payment-on-300k/",
    title: "Mortgage Payment on a $300,000 Loan",
    h1: "Mortgage Payment on a $300,000 Loan",
    description:
      "See the monthly payment and total interest on a $300,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "amortization-calculator", "mortgage-refinance-calculator"],
    keywords: [
      "mortgage payment on 300k loan",
      "monthly payment on a 300000 mortgage",
      "300k mortgage payment calculator",
    ],
  },
  {
    slug: "mortgage-payment-on-400k",
    path: "/mortgage-payment-on-400k/",
    title: "Mortgage Payment on a $400,000 Loan",
    h1: "Mortgage Payment on a $400,000 Loan",
    description:
      "See the monthly payment and total interest on a $400,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "amortization-calculator", "mortgage-refinance-calculator"],
    keywords: [
      "mortgage payment on 400k loan",
      "monthly payment on a 400000 mortgage",
      "400k mortgage payment calculator",
    ],
  },
  {
    slug: "mortgage-payment-on-500k",
    path: "/mortgage-payment-on-500k/",
    title: "Mortgage Payment on a $500,000 Loan",
    h1: "Mortgage Payment on a $500,000 Loan",
    description:
      "See the monthly payment and total interest on a $500,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "amortization-calculator", "mortgage-refinance-calculator"],
    keywords: [
      "mortgage payment on 500k loan",
      "monthly payment on a 500000 mortgage",
      "500k mortgage payment calculator",
    ],
  },
  {
    slug: "down-payment-on-300k-house",
    path: "/down-payment-on-300k-house/",
    title: "Down Payment on a $300,000 House",
    h1: "Down Payment on a $300,000 House",
    description:
      "How much cash you need for a $300,000 home: down payment options from 3% to 20%, closing costs, and the monthly payment each scenario produces.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["down-payment-calculator", "mortgage-calculator", "mortgage-payoff-calculator"],
    keywords: [
      "down payment on a 300k house",
      "how much down payment for 300000 house",
      "300k house down payment amounts",
    ],
  },
  {
    slug: "how-much-house-can-i-afford-100k-salary",
    path: "/how-much-house-can-i-afford-100k-salary/",
    title: "How Much House Can I Afford on a $100k Salary?",
    h1: "How Much House Can I Afford on a $100,000 Salary?",
    description:
      "A $100,000 salary supports roughly $300k-$350k of house under the 28/36 rule. See the exact payment-based ceiling with your debts and down payment.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["loan-affordability-calculator", "mortgage-calculator", "dti-ratio-calculator"],
    keywords: [
      "how much house can i afford on 100k salary",
      "home price on 100000 salary",
      "100k salary mortgage affordability",
    ],
  },
  {
    slug: "loan-payment-on-20000",
    path: "/loan-payment-on-20000/",
    title: "Loan Payment on $20,000",
    h1: "Loan Payment on $20,000",
    description:
      "Monthly payment and total interest on a $20,000 loan at any APR and term, with a balance-by-year view of what you would owe.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["personal-loan-calculator", "emi-calculator", "loan-comparison-calculator"],
    keywords: [
      "loan payment on 20000",
      "monthly payment on a 20000 loan",
      "20000 personal loan calculator",
    ],
  },
  {
    slug: "monthly-payment-on-30000-car-loan",
    path: "/monthly-payment-on-30000-car-loan/",
    title: "Monthly Payment on a $30,000 Car Loan",
    h1: "Monthly Payment on a $30,000 Car Loan",
    description:
      "Monthly payment and total interest on a $30,000 car loan, with down payment, APR and term inputs and a balance-by-year view.",
    category: "finance",
    subcategory: "Loans & EMI",
    countryScope: "global",
    related: ["auto-loan-calculator", "car-affordability-calculator", "emi-calculator"],
    keywords: [
      "monthly payment on 30000 car loan",
      "30000 car loan payment calculator",
      "car payment on 30k financing",
    ],
  },
  {
    slug: "rent-vs-buy-calculator",
    path: "/rent-vs-buy-calculator/",
    title: "Rent vs Buy Calculator",
    h1: "Rent vs Buy Calculator",
    description:
      "Compare the true cost of renting versus buying over any time horizon, including appreciation, down payment opportunity cost and rent growth.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US"],
    related: ["mortgage-calculator", "down-payment-calculator", "debt-payoff-calculator"],
    keywords: [
      "rent vs buy calculator",
      "is it cheaper to rent or buy",
      "rent or buy comparison calculator",
    ],
  },
  {
    slug: "down-payment-calculator",
    path: "/down-payment-calculator/",
    title: "Down Payment Calculator",
    h1: "Down Payment Calculator",
    description:
      "Work out your down payment, loan amount, monthly payment and cash to close for any home price and deposit percentage.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "mortgage-payoff-calculator", "loan-affordability-calculator"],
    keywords: [
      "down payment calculator",
      "how much down payment do i need",
      "home down payment and monthly payment",
    ],
  },
  {
    slug: "mortgage-payoff-calculator",
    path: "/mortgage-payoff-calculator/",
    title: "Mortgage Payoff Calculator",
    h1: "Mortgage Payoff Calculator",
    description:
      "See how extra monthly payments shorten your mortgage. Months and interest saved when you pay more than the minimum.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: "global",
    related: ["mortgage-calculator", "amortization-calculator", "mortgage-refinance-calculator"],
    keywords: [
      "mortgage payoff calculator",
      "extra payment mortgage payoff",
      "how much interest saved paying extra on mortgage",
    ],
  },
  {
    slug: "heloc-calculator",
    path: "/heloc-calculator/",
    title: "HELOC Calculator",
    h1: "HELOC Calculator",
    description:
      "Estimate HELOC interest-only draw payments and the repayment-phase payment on the amount you have drawn from your credit line.",
    category: "mortgage",
    subcategory: "Home Loans",
    countryScope: ["US"],
    related: ["mortgage-calculator", "mortgage-refinance-calculator", "debt-payoff-calculator"],
    keywords: [
      "heloc calculator",
      "home equity line of credit payment calculator",
      "heloc interest only payment",
    ],
  },
  {
    slug: "hsa-calculator",
    path: "/hsa-calculator/",
    title: "HSA Calculator",
    h1: "HSA Savings Calculator",
    description:
      "Project your Health Savings Account growth with your own and employer contributions, and estimate the income tax you save each year.",
    category: "investment",
    subcategory: "Retirement",
    countryScope: ["US"],
    related: ["retirement-calculator", "401k-calculator", "paycheck-calculator"],
    keywords: [
      "hsa calculator",
      "health savings account growth calculator",
      "hsa triple tax benefit calculator",
    ],
  },
  {
    slug: "social-security-calculator",
    path: "/social-security-calculator/",
    title: "Social Security Claiming Calculator",
    h1: "Social Security Claiming Calculator",
    description:
      "Compare monthly Social Security benefits at claim ages 62 to 70 and the total collected by age 85, using standard early and delayed adjustments.",
    category: "investment",
    subcategory: "Retirement",
    countryScope: ["US"],
    related: ["retirement-calculator", "401k-calculator", "paycheck-calculator"],
    keywords: [
      "social security calculator",
      "best age to claim social security",
      "social security benefit at 62 vs 70",
    ],
  },
  {
    slug: "roth-vs-traditional-calculator",
    path: "/roth-vs-traditional-calculator/",
    title: "Roth vs Traditional 401(k) Calculator",
    h1: "Roth vs Traditional 401(k) Calculator",
    description:
      "Compare Roth and traditional 401(k) contributions after tax at retirement, based on your current and expected future tax brackets.",
    category: "investment",
    subcategory: "Retirement",
    countryScope: ["US"],
    related: ["401k-calculator", "retirement-calculator", "paycheck-calculator"],
    keywords: [
      "roth vs traditional 401k calculator",
      "roth or traditional comparison",
      "401k tax bracket strategy calculator",
    ],
  },
  {
    slug: "debt-snowball-vs-avalanche-calculator",
    path: "/debt-snowball-vs-avalanche-calculator/",
    title: "Debt Snowball vs Avalanche Calculator",
    h1: "Debt Snowball vs Avalanche Calculator",
    description:
      "Simulate snowball and avalanche payoff strategies on your actual debts and compare months to debt-free and total interest paid.",
    category: "finance",
    subcategory: "Debt Payoff",
    countryScope: "global",
    related: ["debt-payoff-calculator", "credit-card-payoff-calculator", "dti-ratio-calculator"],
    keywords: [
      "debt snowball vs avalanche calculator",
      "snowball vs avalanche payoff simulator",
      "which debt payoff method saves more interest",
    ],
  },
];

export function getCalculatorBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((calc) => calc.slug === slug);
}

export function getCalculatorByPath(path: string): CalculatorMeta | undefined {
  return CALCULATORS.find((calc) => calc.path === path);
}

export function getRelatedCalculators(slug: string): CalculatorMeta[] {
  const calc = getCalculatorBySlug(slug);
  if (!calc) return [];
  return calc.related
    .map((relatedSlug) => getCalculatorBySlug(relatedSlug))
    .filter((x): x is CalculatorMeta => x !== undefined);
}

export function getCalculatorsByCategory(category: CalculatorCategory): CalculatorMeta[] {
  return CALCULATORS.filter((calc) => calc.category === category);
}

export function calculatorSupportsCountry(slug: string, countryCode: string): boolean {
  const calc = getCalculatorBySlug(slug);
  if (!calc) return false;
  if (calc.countryScope === "global") return true;
  return (calc.countryScope as string[]).includes(countryCode);
}

export function searchCalculators(query: string): CalculatorMeta[] {
  const q = query.toLowerCase().trim();
  if (!q) return CALCULATORS;
  const tokens = q.split(/\s+/).filter(Boolean);
  return CALCULATORS.filter((calc) => {
    const haystack = [
      calc.title,
      calc.description,
      calc.h1,
      calc.category,
      calc.slug,
      ...calc.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  });
}