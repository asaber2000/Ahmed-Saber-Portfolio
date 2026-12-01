'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { desc } from 'framer-motion/m';

const getImgSrc = (name: string) => encodeURI(`/${name}`);
interface TechnicalStep {
  title: string;
  desc: string;
  subPoints?: string[];
}
interface PhaseItem {
  name: string;
  tools: string;
  content?: React.ReactNode;
  desc?: string;
  detailedStepsTitle?: string;       // العنوان: "Detailed Technical Steps:"
  detailedSteps?: TechnicalStep[];   // قائمة الخطوات المرقمة
  howDataIsRead?: string;         // مثل مرحلة 4 ومرحلة 5
  sqlQuery?: string;              // لكود الـ SQL في مرحلة 4
  sqlQueryIntro?: string;         // تمهيد كود SQL
  thePowerOfVisualization?: string;// مثل مرحلة 5
  realValue?: string;             // مثل مرحلة 1 و3 و4
  realValueTitle?: string;        // عنوان القيمة (Why Serverless أو Cost & Speed)
  keyActions?: string[];          // مصفوفة تدعم أكثر من Key Action
  imagePath?: string | string[];
  figureCaption?: string | string[];
}

interface CloudProject {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  techStack: string[];
  summary: string;             // النص الخارجي (PROJECT OBJECTIVE)
  detailedOverview: string;    // النص الداخلي في التوثيق (PROJECT OVERVIEW)
  whyAws: string;
  phases: PhaseItem[];
  keyTakeaway?: string;
  conclusionContent?: React.ReactNode;
  coverImage: string;
}

const cloudProjects: CloudProject[] = [
  {
    id: 'seo-analytics-pipeline',
    tag: 'SERVERLESS STREAMING & ETL',
    title: 'Real-Time SEO Analytics Data Pipeline',
    subtitle: '🚀 End-to-End Real-Time SEO Analytics Pipeline: A Serverless Approach',
    techStack: ['AWS Kinesis Firehose', 'Amazon S3', 'AWS Glue', 'Amazon Athena', 'Amazon QuickSight'],
    summary:
      "Designed and deployed a serverless data pipeline to ingest, store, and analyze real-time SEO website traffic. This solution automates the journey of raw streaming data into actionable insights through an interactive dashboard, significantly reducing operational overhead by leveraging AWS's serverless architecture.",
    detailedOverview:
      "This project demonstrates a fully serverless, event-driven data architecture designed to ingest and process high-volume SEO streaming data. By leveraging AWS managed services, I built a scalable system that transforms raw web traffic into actionable business insights. The solution eliminates server management overhead while ensuring high availability and cost-optimization through a pay-as-you-go model.",
    whyAws:
      'Standard Google Analytics and Search Console reports have processing delays. By leveraging AWS Kinesis Firehose and S3 Data Lakes, streaming traffic data is automatically partitioned, cataloged via AWS Glue, and queried via serverless SQL (Athena) without running permanent expensive servers.',
    phases: [
      {
        name: 'Phase 1: Real-Time Data Ingestion',
        tools: 'Amazon Kinesis Data Firehose',
        desc: 'To handle live data, I configured a Kinesis Firehose delivery stream. This acts as the "smart pump" and the primary entry point for all incoming SEO events. Firehose automatically receives, organizes, and compresses the streaming data before delivering it to its final destination.',
        realValue: 'The true advantage of using Firehose is that it is a fully managed, serverless solution. I didn\'t need to write custom code or manage complex server infrastructures to ingest data; Firehose handles the entire ingestion lifecycle automatically and scales seamlessly with traffic.',
        keyActions: ['Configured buffering hints to balance data latency and storage cost-effectiveness.'],
        imagePath: 'Real-Time SEO Analytics Data Pipeline/Firehose-Streams1.webp',
        figureCaption: 'Figure 1: Real-time monitoring dashboard for the SEO data stream, showing active ingestion metrics.'
      },
      {
        name: 'Phase 2: Building the Data Lake',
        tools: 'Amazon S3',
        desc: 'Amazon S3 serves as the central Data Lake for this pipeline. I configured the storage to be highly organized and optimized for performance. The incoming data is automatically partitioned by date (Year/Month/Day).',
        keyActions: ['Implemented a structured folder hierarchy for "Raw Data" to maintain data integrity.'],
        imagePath: 'Real-Time SEO Analytics Data Pipeline/S3-Bucket2.webp',
        figureCaption: 'Figure 2: Automated date-based partitioning (Year/Month/Day) within the S3 Data Lake for optimized query performance and cost-efficiency.'
      },
      {
        name: 'Phase 3: Schema Discovery & Cataloging',
        tools: 'AWS Glue Crawler',
        desc: 'After storing the raw data in S3, I needed a way to translate these files into a structured format. I deployed an AWS Glue Crawler to automate this process. The crawler effectively "scanned" the S3 bucket, identified the data types (Schema), and automatically created a metadata table in the AWS Glue Data Catalog.',
        realValue: 'Instead of manually defining columns and data types, AWS Glue handles the discovery process. By clicking "Run crawler", the system detected our SEO fields (timestamp, country, clicks, etc.) and prepared them for instant analysis. This serverless approach ensures that even if our data structure changes slightly in the future, the Crawler can adapt and update the catalog without manual intervention.',
        keyActions: [
          'Executed a successful crawler run that mapped raw CSV objects into a relational table structure within the seo_data_pipeline_db.',
          'Created a centralized Data Catalog that maps raw files into a structured SQL table.'
        ],
        imagePath: 'Real-Time SEO Analytics Data Pipeline/S3-Bucket3.webp',
        figureCaption: 'Figure 3: Successful execution of the AWS Glue Crawler, showing the Completed status after discovering the data schema and updating the Data Catalog.'
      },
      {
        name: 'Phase 4: Serverless SQL Analytics',
        tools: 'Amazon Athena',
        desc: 'With the data cataloged by AWS Glue, I used Amazon Athena to perform this analysis using standard SQL. Athena is a serverless query service that allowed me to view and analyze the SEO traffic data directly from the S3 Data Lake without the need to manage any database servers.',
        howDataIsRead:
          'The magic happens through the AWS Glue Data Catalog. When I run a query in Athena, it looks at the table definition (created in Phase 3), understands where the files are located in S3 and what their format is (CSV), and then "projects" that data as a structured table. This allowed me to select the seo_final_db database and run queries against the raw_data table immediately.',
        sqlQueryIntro: 'To validate the pipeline, I executed the following query to retrieve all records:',
        sqlQuery: 'SELECT * FROM "seo_final_db"."raw_data" limit 10;',
        realValueTitle: 'The Real Value (Cost & Speed):',
        realValue:
          'The real advantage of Athena is its "Pay-per-query" model. It only charges for the amount of data scanned. Because I partitioned the data earlier, any future complex queries will be extremely fast and cost-effective, making it the perfect tool for big data analytics.',
        imagePath: 'Real-Time SEO Analytics Data Pipeline/Athena4.webp',
        figureCaption: 'Figure 4: Using Amazon Athena to execute SQL queries on the SEO dataset. The results window shows the successfully retrieved records (Country, Clicks, Device, etc.) directly from the S3 Data Lake.'
      },

      // Phase 5
      {
        name: 'Phase 5: Business Intelligence & Visualization',
        tools: 'Amazon QuickSight',
        desc: 'The final stage of the pipeline is data visualization. I used Amazon QuickSight to connect directly to the Athena dataset. This step is where raw numbers are transformed into interactive, easy-to-understand visual insights.',
        howDataIsRead:
          'QuickSight connects to Amazon Athena as its data source. It reads the table schema from the Glue Data Catalog and executes SQL queries in the background to fetch the latest data from the S3 Data Lake. I configured the dataset using Direct Query mode to ensure that the dashboard reflects the most current information available in the storage.',
        thePowerOfVisualization:
          'The true strength of this setup is its flexibility. I can create any type of visual representation—from Pie Charts and Bar Charts to complex Heatmaps—to analyze the data from any angle. Whether it\'s tracking clicks by country, monitoring device distribution, or identifying peak traffic times, QuickSight allows for deep exploratory analysis with just a few clicks.',
        keyActions: [
          'Designed an interactive dashboard that provides stakeholders with a 360-degree view of SEO performance, enabling data-driven decision-making.'
        ],
        imagePath: 'Real-Time SEO Analytics Data Pipeline/AWS-Quick5.webp',
        figureCaption: ''
      },
    ],
    conclusionContent: (
      <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed pt-2">
        <ul className="list-disc list-inside space-y-3 pl-2 text-zinc-300">
          <li>
            <strong className="text-white">Scalability: </strong>
            The system architecture is built to scale automatically[cite: 20]. Whether it&apos;s 100 or 1,000,000 records, the serverless components handle the load without any manual intervention[cite: 20].
          </li>
          <li>
            <strong className="text-white">Cost-Efficiency (FinOps): </strong>
            By leveraging a 100% serverless approach, I ensured a &quot;Pay-as-you-go&quot; model[cite: 20]. Costs are only incurred during active data processing, eliminating wasted budget on idle servers[cite: 20].
          </li>
          <li>
            <strong className="text-white">End-to-End Automation: </strong>
            The entire data journey—from a raw website click to a visual insight on a dashboard—is fully automated, ensuring real-time data availability for decision-makers[cite: 20].
          </li>
          <li>
            <strong className="text-white">Cloud Best Practices: </strong>
            Implemented industry standards, including date-based partitioning in S3 and automated schema discovery via Glue, ensuring the Data Lake is both high-performing and organized[cite: 20].
          </li>
        </ul>
      </div>
    ),
    coverImage: 'Real-Time SEO Analytics Data Pipeline/AWS-Quick5.webp'
  },
  {
    id: 'zero-touch-pipeline',
    tag: 'EVENT-DRIVEN ARCHITECTURE',
    title: 'AWS Serverless Architecture: The Zero-Touch Data Pipeline',
    subtitle: 'Real-Time Backlink & Local Environment Cloud Sync',
    techStack: ['AWS Aurora RDS', 'DynamoDB', 'AWS Lambda', 'Python (Boto3)', 'Watchdog', 'Streamlit', 'GitHub Webhooks', 'VS Code'],
    summary:
      "A professional demonstration of Serverless Cloud Architecture and Event-Driven Automation. This project features a high-speed data pipeline that synchronizes local environments with AWS Cloud databases in real-time. By leveraging AWS Lambda and DynamoDB, I built a 'zero-touch' system where local data updates trigger immediate cloud processing and live dashboard synchronization without any manual intervention.",
    detailedOverview:
      "This project focuses on building a fully automated Cloud Data Pipeline on AWS. It demonstrates how to handle streaming data with a (Zero-Maintenance) architecture, ensuring seamless synchronization between local environments and cloud databases without manual intervention.",
    whyAws:
      'Manual backlink monitoring across disparate platforms creates blind spots. By employing AWS Lambda, DynamoDB, and Aurora RDS connected through local Python event hooks, audit records synchronize immediately to a live web dashboard upon file modification.',
    phases: [
      {
        name: 'Phase 1: Cloud Database Integration & Connectivity',
        tools: 'AWS Aurora RDS (PostgreSQL/MariaDB) & Boto3 (Python SDK)',
        desc: 'The first and most critical step was establishing a secure "source of truth" for the data. I deployed an Amazon RDS instance to serve as the projects cloud database. To enable my Python application to communicate with AWS services, I integrated the Boto3 library, which is the official AWS SDK for Python.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Database Provisioning',
            desc: 'I launched a managed database instance on AWS RDS, ensuring high availability and secure storage for our datasets.'
          },
          {
            title: 'SDK Integration',
            desc: 'Installed and configured boto3 to bridge the gap between my local Python code and the AWS Cloud infrastructure.'
          },
          {
            title: 'Endpoint Configuration',
            desc: 'I retrieved the unique Database Endpoint from the RDS Connectivity dashboard.',
            subPoints: [
              'This endpoint acts as the digital address that allows my application to find and connect to the database in the cloud.'
            ]
          },
          {
            title: 'Security & IAM Roles',
            desc: 'I configured an IAM Role (Identity and Access Management) with the necessary permissions.',
            subPoints: [
              'This was a crucial security step to authorize my application to access RDS resources without exposing sensitive credentials.'
            ]
          }
        ],
        realValueTitle: 'The Real Value (Cloud-Native Development):',
        realValue: 'By connecting the Python backend directly to a cloud-managed database (RDS), I moved away from local storage limitations. This approach ensures the application is "Cloud-Native," meaning it is scalable, secure, and accessible from anywhere in the world while maintaining peak performance.',
        imagePath: ['AWS Serverless Architecture The Zero-Touch Data Pipeline/RDS1.webp', 'AWS Serverless Architecture The Zero-Touch Data Pipeline/RDS11.webp'],
        figureCaption: ['Figure 1: Provisioning the Amazon RDS instance (Aurora/PostgreSQL) and enabling IAM Database Authentication for enhanced cloud security and managed access control.', 'Figure 2: Identifying the unique Database Endpoints and Port settings (5432) to establish a secure link between the Python backend and the AWS cloud-hosted database.'],
      },
      {
        name: 'Phase 2: High-Performance NoSQL Storage Setup',
        tools: 'Amazon DynamoDB',
        desc: 'To support the real-time requirements of the dashboard, I implemented a NoSQL storage layer using Amazon DynamoDB. This was chosen specifically for its ability to handle high-frequency read/write operations with single-digit millisecond latency.',
        keyActions: [
          'Table Schema: I created a table named Backlinks designed to store SEO metric attributes.',
          'Performance Advantage: Unlike traditional RDS, DynamoDB’s serverless nature allows it to scale instantly with the applications traffic, making it the perfect backbone for a live SEO monitoring tool.'
        ],
        imagePath: ['AWS Serverless Architecture The Zero-Touch Data Pipeline/Dynamodp-2.webp', 'AWS Serverless Architecture The Zero-Touch Data Pipeline/dynamodp-22.webp'],
        figureCaption: ['Figure 3: Overview of the Amazon DynamoDB (Backlinks) table configuration, showing the partition key and storage metrics.', 'Figure 4: Verifying the successful data migration by exploring the table items, confirming that all SEO metrics have been correctly populated in DynamoDB.']
      },
      {
        name: 'Phase 3: Automated Data Ingestion (Python ETL Script)',
        tools: 'Python (Boto3, Watchdog, Pandas), CSV Dataset',
        desc: 'In this phase, I developed a custom Python ETL (Extract, Transform, Load) script to bridge the gap between local data and the AWS Cloud. Instead of manual data entry, the system detects updates in real-time and automates ingestion into Amazon DynamoDB.',
        content: (
          <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed">
            {/* Key Actions */}
            <div>
              <h4 className="text-sm font-semibold text-emerald-400 font-mono mb-2">
                Key Actions:
              </h4>
              <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Data Extraction: </strong>
                  The script reads raw SEO metrics (DA, DR, Traffic, etc.) directly from the local file system.
                </li>
                <li>
                  <strong className="text-white">Schema Mapping: </strong>
                  It dynamically maps CSV columns into a Python Dictionary format compatible with Amazon DynamoDB NoSQL structure.
                </li>
                <li>
                  <strong className="text-white">Batch Ingestion: </strong>
                  Using the <strong className="text-white">Boto3 SDK</strong>, the script performs automated <code className="text-amber-400 bg-zinc-900 px-1 py-0.5 rounded font-mono text-xs">PutItem</code> operations, ensuring that every backlink is accurately stored with its unique LinkID.
                </li>
                <li>
                  <strong className="text-white">Automation Logic: </strong>
                  This script serves as the engine for the &quot;Save-to-Update&quot; workflow, allowing for seamless data synchronization without touching the AWS Console.
                </li>
              </ul>
            </div>

            {/* 1. بلوك الكود بعرض كامل */}
            <div className="rounded-xl border border-zinc-800 bg-[#0d1117] p-4 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  Cloud-based SEO Dashboard.py
                </span>
                <span className="text-zinc-500 text-[11px]">Python 3.x</span>
              </div>

              <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-zinc-200 overflow-x-auto scrollbar-thin max-h-[380px]">
                <code>{`import boto3
import pandas as pd
from decimal import Decimal

# 1. Connect to AWS
dynamodb = boto3.resource('dynamodb', region_name='us-east-1')
table = dynamodb.Table('Backlinks')

# 2. Read the file
df = pd.read_csv('backlinks.csv')
df = df.fillna('')

print(f"Discovery: {len(df)} links found. Starting upload...")

# Get last registered ID to avoid duplicates
response = table.scan(ProjectionExpression='LinkID')
items = response.get('Items', [])
last_aws_id = max([int(i['LinkID']) for i in items]) if items else 0

# 3. Auto Upload Loop
for index, row in df.iterrows():
    current_id = index + 1
    if current_id <= last_aws_id:
        continue

    item = {
        'LinkID': current_id,
        'URL': str(row['Website URL']),
        'DR': Decimal(str(row['DR (Ahrefs)'] or 0)),
        'DA': Decimal(str(row['DA (Mangools)'] or 0)),
        'Traffic': str(row['Organic Traffic']),
        'SpamScore': str(row['Spam Score (%)']),
        'Status': str(row['Status']),
        'Country': str(row['Country'])
    }
    table.put_item(Item=item)`}</code>
              </pre>
            </div>

            {/* 2. الصورة تحت الكود بعرض كامل وواضح */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/AWS Serverless Architecture The Zero-Touch Data Pipeline/Automated-Data-Ingestion3.webp"
                  alt="Python ETL script in VS Code"
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 5: The Python ETL script implemented in VS Code, featuring automated data cleaning and deduplication logic using Boto3.
              </p>
            </div>
          </div>
        )
      },
      {
        name: 'Phase 4: Serverless Backend with AWS Lambda',
        tools: 'AWS Lambda (Python Runtime)',
        desc: 'Configured event-driven Lambda microservices to process inbound payloads, validate URL status codes, and atomically update destination records in DynamoDB.',
        content: (
          <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed">
            {/* قسم النصوص والشرح */}
            <div className="space-y-4">
              <div>
                <h4 className="text-white font-bold text-sm mb-1">How Lambda Connects the Whole Pipeline:</h4>
                <p className="italic text-zinc-400">
                  &quot;The real power of this Lambda function is that it acts as the <strong className="text-white">bridge</strong> between the data storage and the final application. I configured a <strong className="text-[#4f46e5]">DynamoDB Stream Trigger</strong> for this function.&quot;
                </p>
              </div>

              <div>
                <h5 className="text-amber-400 font-semibold mb-2">The Automated Workflow:</h5>
                <ol className="list-decimal list-inside space-y-1.5 pl-2 text-zinc-300">
                  <li><strong className="text-white">The Trigger:</strong> The moment my Python script saves a new link into DynamoDB, an &apos;Insert Event&apos; is created.</li>
                  <li><strong className="text-white">The Execution:</strong> AWS Lambda detects this event instantly and starts running my code to validate the link.</li>
                  <li><strong className="text-white">The Result:</strong> It updates the &apos;Status&apos; column in the database, which then reflects immediately on the <strong className="text-white">Streamlit Dashboard</strong>.</li>
                </ol>
              </div>

              <div>
                <h5 className="text-white font-bold mb-1">What did I do here?</h5>
                <p>
                  I developed a serverless backend function using <strong className="text-white">AWS Lambda</strong>. Instead of having the Streamlit dashboard talk directly to the database (which can be slow or insecure), Lambda acts as an intermediary layer. It fetches the required data from DynamoDB, processes it, and sends it back to the application.
                </p>
              </div>

              <div>
                <h5 className="text-emerald-400 font-semibold mb-2">The Benefits (Why Lambda?):</h5>
                <ol className="list-decimal list-inside space-y-1.5 pl-2 text-zinc-300">
                  <li><strong className="text-white">Event-Driven Execution:</strong> The code runs only when the dashboard requests data, so we don&apos;t pay for idle server time.</li>
                  <li><strong className="text-white">Zero Management:</strong> AWS handles all the infrastructure, scaling, and availability automatically.</li>
                  <li><strong className="text-white">Security:</strong> By using Lambda, we keep our database credentials and complex logic hidden from the front-end.</li>
                </ol>
              </div>

              <p className="border-l-2 border-[#4f46e5] pl-3 py-1 italic text-zinc-400">
                &quot;Without Lambda, the system would just be a static database. With it, the entire pipeline—from the local CSV file to the cloud dashboard—becomes a <strong className="text-white">fully automated, living ecosystem</strong>.&quot;
              </p>

              <div>
                <h5 className="text-white font-bold mb-2">Permissions &amp; IAM Roles:</h5>
                <ul className="list-disc list-inside space-y-1 pl-2 text-zinc-300">
                  <li><strong className="text-white">What I did:</strong> I manually attached an IAM Role to this Lambda function.</li>
                  <li><strong className="text-white">The Permission:</strong> I added a policy (like <code className="text-[#4f46e5] bg-zinc-900 px-1.5 py-0.5 rounded">AmazonDynamoDBReadOnlyAccess</code>) that grants this specific Lambda function the &quot;right&quot; to read data from our <code className="text-amber-400 bg-zinc-900 px-1.5 py-0.5 rounded">Backlinks</code> table.</li>
                </ul>
              </div>
            </div>

            {/* 1. الصورة الأولى: واجهة Lambda في كونسول AWS */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/AWS Serverless Architecture The Zero-Touch Data Pipeline/lambda4.webp"
                  alt="Figure 6: The AWS Lambda function written in Python, acting as a serverless API to query SEO metrics from DynamoDB."
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 6: The AWS Lambda function written in Python, acting as a serverless API to query SEO metrics from DynamoDB.
              </p>
            </div>

            {/* 2. بلوك الكود البرمجي لكود دالة Lambda */}
            <div className="rounded-xl border border-zinc-800 bg-[#0d1117] p-4 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  lambda_function.py
                </span>
                <span className="text-zinc-500 text-[11px]">Python 3.x</span>
              </div>

              <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-zinc-200 overflow-x-auto scrollbar-thin max-h-[420px]">
                <code>{`import boto3
import json
from decimal import Decimal

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Backlinks')

def decimal_default(obj):
    if isinstance(obj, Decimal):
        return int(obj) if obj % 1 == 0 else float(obj)
    raise TypeError

def lambda_handler(event, context):
    try:
        response = table.scan()
        items = response.get('Items', [])
        
        while 'LastEvaluatedKey' in response:
            response = table.scan(ExclusiveStartKey=response['LastEvaluatedKey'])
            items.extend(response.get('Items', []))
            
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps(items, default=decimal_default)
        }
    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps({'error': str(e)})
        }`}</code>
              </pre>
            </div>

            {/* 3. الصورة الثانية: إعدادات وصلاحيات IAM Role */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/AWS Serverless Architecture The Zero-Touch Data Pipeline/lambda44.webp"
                  alt="Figure 7: Configuring IAM Roles and Permissions to authorize the Lambda function to securely access DynamoDB resources."
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 7: Configuring IAM Roles and Permissions to authorize the Lambda function to securely access DynamoDB resources.
              </p>
            </div>
          </div>
        )
      },
      {
        name: 'Phase 5: Local Automation with Python Watchdog',
        tools: 'Python, Watchdog Library & Subprocess',
        desc: 'To ensure the dashboard is always up-to-date without manual intervention, I developed an automation script (auto_uploader.py). This script acts as a "File Watcher" that monitors the local dataset for any changes.',
        content: (
          <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed">
            {/* قسم الشرح وطريقة العمل */}
            <div>
              <h4 className="text-white font-bold text-sm mb-2">How it works:</h4>
              <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Real-time Monitoring: </strong>
                  Using the{' '}
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    watchdog
                  </code>{' '}
                  library, the script tracks the{' '}
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    backlinks.csv
                  </code>{' '}
                  file.
                </li>
                <li>
                  <strong className="text-white">Automatic Execution: </strong>
                  The moment a change is saved in the CSV file, the script triggers the main upload logic ({' '}
                  <code className="text-emerald-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    Cloud-based SEO Dashboard.py
                  </code>{' '}
                  ) via the{' '}
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    subprocess
                  </code>{' '}
                  module.
                </li>
                <li>
                  <strong className="text-white">The Real Value: </strong>
                  This eliminates the need for manual uploads, ensuring that any new SEO data added locally is reflected in the AWS Cloud environment and the Streamlit dashboard instantly.
                </li>
              </ul>
            </div>

            {/* 1. نافذة الكود البرمجي بعرض كامل */}
            <div className="rounded-xl border border-zinc-800 bg-[#0d1117] p-4 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  auto_uploader.py
                </span>
                <span className="text-zinc-500 text-[11px]">Python 3.x</span>
              </div>

              <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-zinc-200 overflow-x-auto scrollbar-thin max-h-[380px]">
                <code>{`import time
import subprocess
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

FILE_TO_WATCH = "backlinks.csv" 
UPLOAD_SCRIPT = "Cloud-based SEO Dashboard.py"

class MyHandler(FileSystemEventHandler):
    def on_modified(self, event):
        print(f"File modified: {event.src_path}")
        
        if event.src_path.endswith(FILE_TO_WATCH):
            print(f"🚀 Detected change in {FILE_TO_WATCH}... Uploading to AWS!")
            subprocess.run(["python", UPLOAD_SCRIPT])
            print("✅ Done! Changes uploaded to AWS.")

if __name__ == "__main__":
    event_handler = MyHandler()
    observer = Observer()
    observer.schedule(event_handler, path='.', recursive=False)
    observer.start()
    print(f"👀 Watcher is active! Waiting for saves on {FILE_TO_WATCH}...")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()`}</code>
              </pre>
            </div>

            {/* 2. الصورة تحت الكود بعرض كامل وواضح */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/AWS Serverless Architecture The Zero-Touch Data Pipeline/CODE_5.webp"
                  alt="Figure 8: Implementing a Python-based File Watcher to automate the data ingestion process whenever local records are updated."
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 8: Implementing a Python-based File Watcher to automate the data ingestion process whenever local records are updated.
              </p>
            </div>
          </div>
        ),
      },
      {
        name: 'Phase 6: Preparing the Project for the Cloud',
        tools: 'GitHub & Python & Requirements file',
        content: (
          <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed">
            <div>
              <h4 className="text-white font-bold text-sm mb-1">Moving from Local to Global:</h4>
              <p>
                After finishing the code on my laptop, it was time to move it to the cloud so anyone could see it. I uploaded everything to <strong className="text-white">GitHub</strong>. This wasn&apos;t just about saving the files; it was about making the code &quot;Cloud-Ready.&quot; I made sure the code is clean and doesn&apos;t rely on any specific folders on my personal computer, so it can run smoothly on any server.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm mb-1">The &quot;Requirements&quot; List:</h4>
              <p>
                Every cloud server needs to know which tools to use. I created a simple file called{' '}
                <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                  requirements.txt
                </code>
                . Think of it as a &quot;Manual&quot; for the server; it lists everything the project needs to run, like{' '}
                <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                  streamlit
                </code>{' '}
                and{' '}
                <code className="text-emerald-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                  Pandas
                </code>
                . This way, the server installs everything automatically, and the project works perfectly from the first second.
              </p>
            </div>
          </div>
        ),
        imagePath: ['AWS Serverless Architecture The Zero-Touch Data Pipeline/GITHUB6.webp', 'AWS Serverless Architecture The Zero-Touch Data Pipeline/GITHUB-66.webp'],
        figureCaption: ['Figure 9: My GitHub repository where I keep the final version of the code ready for the world to see.', 'Figure 9: A list of the Python tools the server needs to install to run the dashboard correctly.'],
      },
      {
        name: 'Phase 7: The Live Dashboard & Full Automation',
        tools: 'Streamlit Cloud, GitHub & Automation Script',
        content: (
          <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed">
            <div>
              <h4 className="text-white font-bold text-sm mb-1">Bringing the App to Life:</h4>
              <p>
                This is the final step where everything comes together. I linked my <strong className="text-white">GitHub</strong> repository to <strong className="text-white">Streamlit Cloud</strong>. Now, the dashboard is live on the internet and accessible via a public URL. In the setup (as shown in the screenshot), I pointed Streamlit to my main file{' '}
                <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                  my_seo_dashboard.py
                </code>
                , and it automatically built the entire interface.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-white font-bold text-sm mb-1">Magic Background Automation:</h4>
              <p>
                The best part of this project is that I don&apos;t need to touch any code anymore. I don&apos;t even need to open VS Code or Streamlit to update the data.
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong className="text-white">How it works: </strong>
                  I just open my local{' '}
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    backlinks.csv
                  </code>{' '}
                  file, add a new link, and save it.
                </li>
                <li>
                  <strong className="text-white">The Result: </strong>
                  My automation script detects the change, checks if the link is &quot;Live (200)&quot; or &quot;Broken,&quot; and pushes it to the AWS cloud. Seconds later, the live dashboard updates itself automatically with the new data.
                </li>
              </ul>
            </div>
          </div>
        ),
        realValue:
          'This creates a seamless workflow. I can manage my entire SEO backlink portfolio just by editing a simple spreadsheet, while the complex AWS infrastructure and the Streamlit app handle all the heavy lifting in the background.',
        imagePath: ['AWS Serverless Architecture The Zero-Touch Data Pipeline/streamlit-7.webp', 'AWS Serverless Architecture The Zero-Touch Data Pipeline/STREAMLIT8.webp'],
        figureCaption: ['Figure 10: Connecting my GitHub code to Streamlit Cloud to launch the live web application.', 'Figure 11: The final step where the app is running live, perfectly synced with my GitHub repository and AWS database.'],
      },
    ],
    conclusionContent: (
      <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed pt-2">
        <div>
          <h4 className="text-sm font-semibold text-emerald-400 font-mono mb-2">
            The &quot;Save-to-Update&quot; Workflow:
          </h4>
          <p className="mb-3">
            The true innovation in this system is the <strong className="text-white">hands-off automation</strong>[cite: 25]. It transforms a simple manual task into a sophisticated cloud operation:[cite: 25]
          </p>
          <ul className="list-disc list-inside space-y-2.5 pl-2 text-zinc-300">
            <li>
              <strong className="text-white">One-Click Update: </strong>
              I don&apos;t need to open VS Code, Streamlit, or the AWS Console[cite: 25]. The moment I edit the local{' '}
              <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                backlinks.csv
              </code>{' '}
              and press <strong className="text-white">Save</strong>, the background automation script instantly detects the change[cite: 25].
            </li>
            <li>
              <strong className="text-white">Instant Cloud Ingestion: </strong>
              The script automatically validates each link (checking for 200 OK vs. Broken status) and pushes the fresh data to the <strong className="text-white">AWS Cloud</strong> backend[cite: 25].
            </li>
            <li>
              <strong className="text-white">Real-Time Sync: </strong>
              The Live Dashboard reflects these changes immediately, ensuring that stakeholders always have access to the most accurate and up-to-date SEO metrics[cite: 25].
            </li>
          </ul>
        </div>

        <div className="pt-2 border-t border-zinc-800/60">
          <h4 className="text-sm font-semibold text-amber-400 font-mono mb-2">
            See it in Action:
          </h4>
          <p className="text-zinc-300 mb-3">
            You can explore the live, interactive version of the dashboard and see the results of this AWS automation here:[cite: 25]
          </p>
          <a
            href="https://your-live-demo-url-here.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-amber-300 hover:text-amber-200 font-mono text-xs transition-colors"
          >
            <span>👉</span>
            <span className="underline underline-offset-4">Live SEO Backlinks Dashboard</span>[cite: 25]
          </a>
        </div>
      </div>
    ),
    coverImage: 'AWS Serverless Architecture The Zero-Touch Data Pipeline/STREAMLIT8.webp',
  },
  {
    id: 'conversational-agent',
    tag: 'AI & NATURAL LANGUAGE (ARABIC)',
    title: 'AI Conversational Agent: Automated Booking Solution',
    subtitle: 'Arabic NLU-Powered WhatsApp Enterprise Booking System',
    techStack: ['Amazon Lex', 'AWS Lambda', 'Twilio WhatsApp API', 'AWS Budgets', 'Python'],
    summary:
      'A sophisticated, AI-driven conversational agent built to automate customer inquiries and service bookings. By integrating Amazon Lex with Twilio, I developed a seamless WhatsApp interface that processes natural language requests in Arabic (UAE). The system features an event-driven backend using AWS Lambda to handle logic, while maintaining a Zero-Spend Budget architecture to ensure high performance with zero operational cost.',
    detailedOverview:
      "This project demonstrates the deployment of a Serverless AI Chatbot designed to automate the reservation process for (Bait Al-Nokhada). By leveraging Natural Language Understanding (NLU), the system interacts with customers via WhatsApp to collect booking details (Tent type, size, and location) without human intervention. The core focus was to build a robust, scalable, and cost-efficient solution that bridges the gap between AI cloud services and popular messaging platforms.",
    whyAws:
      'Commercial event procurement in the GCC demands immediate conversational engagement. Amazon Lex delivers localized Arabic natural language understanding (NLU), while AWS Lambda executes slot validation and fulfillment under a zero-spend architecture.',
    phases: [
      {
        name: 'Phase 1: Financial Guardrails & Cloud Security',
        tools: 'AWS Budgets',
        desc: 'The first and most critical step was establishing a "Safety First" environment. Before deploying any AI services, I prioritized cost management and cloud governance to ensure the project remains sustainable and within the Free Tier limits.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Implementing "My Zero-Spend Budget"',
            desc: 'I designed a custom budget monitoring system to prevent any unintended cloud expenditures.'
          },
          {
            title: 'Threshold Configuration',
            desc: 'I set a strict budget limit of $1.00, allowing me to experiment with advanced AI services without financial risk.'
          },
          {
            title: 'Anomaly Detection & Alerts',
            desc: 'The system was configured to monitor usage in real-time, sending immediate notifications if the forecasted spending approached the defined threshold. This proactive approach ensures 100% financial visibility throughout the development lifecycle.'
          }
        ],
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/1.webp',
        figureCaption: 'Figure 1: Implementing AWS Budgets with a Zero-Spend threshold to ensure full cost control and operational financial safety during the AI development phase.'
      },
      {
        name: 'Phase 2: Conversational AI Infrastructure Provisioning',
        tools: 'Amazon Lex (V2)',
        desc: 'Once the financial safeguards were in place, I moved to the core infrastructure phase. This involved provisioning the Amazon Lex V2 engine, which serves as the "brain" of the conversational agent, capable of understanding natural language and managing complex dialogue flows.',
        detailedStepsTitle: 'Key Technical Details:',
        detailedSteps: [
          {
            title: 'Bot Instance Deployment',
            desc: 'I initiated the deployment of the AI agent, specifically tailored for self-service automation. This involved choosing the V2 console for its advanced NLU (Natural Language Understanding) capabilities.'
          },
          {
            title: 'Localized Configuration',
            desc: 'I configured the bot instance, named "BaitAlNokhada_Helper", specifically to support the linguistic nuances of the target audience.'
          },
          {
            title: 'Availability Verification',
            desc: 'I successfully validated the bot\'s status as "Available", confirming that the cloud resources were correctly provisioned and the environment was ready for the logic and integration phases.'
          }
        ],
        imagePath: ['AI Conversational Agent Automated Booking Solution (Arabic Project)/2.webp', 'AI Conversational Agent Automated Booking Solution (Arabic Project)/22.webp'],
        figureCaption: ['Figure 2: Amazon Lex Dashboard (Build a bot using Generative AI).', 'Figure 3: Provisioning the Amazon Lex V2 bot instance and verifying its (Available) status, marking the readiness of the NLU (Natural Language Understanding) core for the project.'],
      },
      {
        name: 'Phase 3: Intent Architecture & Language Localization',
        tools: 'Amazon Lex (V2) - Language Support: Arabic (UAE)',
        desc: 'In this stage, I architected the interaction model by defining specific Intents to categorize user goals. A crucial part of this phase was localizing the bot to support Arabic (UAE), ensuring the agent can effectively process regional dialects and cultural nuances within the conversational flow.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Intent Categorization',
            desc: 'I established a set of core intents, including GreetingIntent for initial engagement and the primary business intent: OrderTent.'
          },
          {
            title: 'Dynamic Language Processing',
            desc: 'By selecting the UAE-specific Arabic model, I enabled the bot to handle localized phrasing, which is essential for a high-quality user experience in the regional market.'
          },
          {
            title: 'Intent Build Verification',
            desc: 'I successfully executed the build process, as confirmed by the "Successfully built" status, ensuring the NLU model was ready for utterance training.'
          }
        ],
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/3(1).webp',
        figureCaption: 'Figure 4: Establishing the Intent hierarchy within the Arabic (UAE) localized environment to ensure the bot effectively categorizes user goals.'
      },
      {
        name: 'Phase 4: Utterance Engineering & NLU Confidence Tuning',
        tools: 'Natural Language Understanding (NLU) - Sample Utterances',
        desc: 'To ensure high accuracy in user request recognition, I implemented "Utterance Engineering." This involved training the bot on a diverse set of sample phrases while fine-tuning the NLU engines sensitivity to handle variations in human speech.',
        detailedStepsTitle: 'Key Technical Details:',
        detailedSteps: [
          {
            title: 'Sample Utterance Development',
            desc: 'I curated 13 high-impact sample utterances in Arabic, ranging from direct requests like "أريد خيمة" to complex inquiries involving specific variables like {TentType} and {TentSize}.'
          },
          {
            title: 'Confidence Threshold Optimization',
            desc: 'I configured the bot with a 40% Confidence Threshold. This allows the Lex engine to intelligently predict user intent even when the input isn\'t a 100% match, recognizing phrases that are conceptually close to the trained samples (e.g., identifying "أسعار" as a trigger for a pricing or ordering inquiry).'
          },
          {
            title: 'Contextual Slot Integration',
            desc: 'I integrated dynamic slots within the utterances to capture essential data points in real-time, allowing for a more natural and fluid interaction during the tent ordering process.'
          }
        ],
        imagePath: ['AI Conversational Agent Automated Booking Solution (Arabic Project)/4.webp', 'AI Conversational Agent Automated Booking Solution (Arabic Project)/44.webp'],
        figureCaption: ['Figure 5: Designing the OrderTent intent core and initiating the training phase with diverse linguistic samples for better Natural Language Understanding.', 'Figure 6: Engineering 13 Sample Utterances with dynamic slot placeholders to capture variables like type and size directly from the user\'s initial message.'],
      },
      {
        name: 'Phase 5: Advanced Slot Architecture & Multi-Turn Data Collection',
        tools: 'Amazon Lex (V2) - Custom & Built-in Slot Types',
        desc: 'In this phase, I engineered the "Slots" system, which acts as the data-gathering engine of the bot. I configured a multi-turn dialogue flow to ensure the agent captures all necessary variables required to fulfill a tent reservation inquiry accurately.',
        content: (
          <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed">
            <div>
              <h4 className="text-white font-bold text-sm mb-2 font-mono text-emerald-400">
                Detailed Technical Steps:
              </h4>
              <ul className="list-disc list-inside space-y-3 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Custom Slot Type Engineering ( </strong>
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    TentType
                  </code>
                  <strong className="text-white"> ): </strong>
                  I manually created a custom slot type named{' '}
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    Tent_Kinds
                  </code>{' '}
                  to categorize specific inventory (e.g., Wedding, Events, Majesty). This ensures the bot only accepts valid categories predefined by the business.
                </li>

                <li className="space-y-2">
                  <div>
                    <strong className="text-white">Built-in Entity Extraction: </strong>
                    I leveraged Amazon&apos;s built-in slot types for high-precision data extraction:
                  </div>
                  <ul className="pl-6 space-y-1.5 list-circle list-inside text-zinc-400">
                    <li>
                      <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        TentSize
                      </code>
                      {' '}: Using{' '}
                      <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        AMAZON.AlphaNumeric
                      </code>{' '}
                      to capture dimensions.
                    </li>
                    <li>
                      <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        Location
                      </code>
                      {' '}: Using{' '}
                      <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        AMAZON.City
                      </code>{' '}
                      to identify the specific emirate or city.
                    </li>
                    <li>
                      <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        PhoneNumber
                      </code>
                      {' '}: Using{' '}
                      <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                        AMAZON.PhoneNumber
                      </code>{' '}
                      to ensure the contact data is in the correct format for follow-ups.
                    </li>
                  </ul>
                </li>

                <li>
                  <strong className="text-white">Contextual Prompting: </strong>
                  For each slot, I designed localized Arabic prompts (e.g., &quot;في أي إمارة محتاج الخيمة؟&quot;) to guide the user naturally through the data collection process.
                </li>
              </ul>
            </div>
          </div>
        ),
        imagePath: '',
        figureCaption: ''
      },
      {
        name: 'Phase 6: Fulfillment Logic & Transactional Confirmation',
        tools: 'Confirmation Prompts, Fulfillment Logic, Closing Responses',
        desc: 'The final stage of the intent design focused on the "Handshake" between the user and the system. I implemented a robust verification and fulfillment flow to transition the conversation from data gathering to successful service execution.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Confirmation Management',
            desc: 'I activated a Confirmation Prompt to act as a final checkpoint. The bot summarizes the user\'s choices (e.g., "...تمام يا فندم، هل نود تأكيد طلب خيمة") before proceeding, reducing errors and improving user trust.'
          },
          {
            title: 'Fulfillment Strategy',
            desc: 'I configured the Fulfillment layer to trigger once the user confirms. This stage is designed to bridge the Lex bot with backend logic (like AWS Lambda) to record the order in a database.'
          },
          {
            title: 'Closing Response & Dynamic Variables',
            desc: 'I designed a professional Closing Response that dynamically references captured data, such as the user\'s phone number {PhoneNumber}, to provide a personalized exit message (e.g., "...تم استلام طلبك بنجاح... سنتواصل معك على الرقم").'
          },
          {
            title: 'Session Termination',
            desc: 'Configured the "Next step in conversation" to End Conversation, ensuring a clean session closure and resource optimization.'
          }
        ],
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/6.webp',
        figureCaption: 'Figure 7: Engineering a complete Conversational Flow; featuring multi-turn Slot collection for booking data, followed by a secure Confirmation and Fulfillment logic to ensure accurate transaction processing and personalized user engagement.'
      },
      {
        name: 'Phase 7: Conversational Experience & Dialogue Management',
        tools: 'Amazon Lex (V2) - Greeting Intent Configuration',
        desc: 'To enhance the User Experience (UX) and ensure a natural conversational flow, I implemented a dedicated GreetingIntent. This phase was crucial to prevent interaction failures when users initiate conversations with social cues (like "Hello" or "Good Morning") rather than direct service requests. By handling these introductory utterances, the bot creates a welcoming environment and maintains high engagement levels.',
        content: (
          <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed">
            <div>
              <h4 className="text-white font-bold text-sm mb-2 font-mono text-emerald-400">
                How it works:
              </h4>
              <ul className="list-disc list-inside space-y-3 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Intent Design ( </strong>
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    GreetingIntent
                  </code>
                  <strong className="text-white"> ): </strong>
                  I created a specific intent to capture all forms of introductory salutations. This acts as a &quot;Gatekeeper&quot; that recognizes the start of a conversation and prepares the bot for subsequent business requests.
                </li>

                <li className="space-y-2">
                  <div>
                    <strong className="text-white">Multilingual Utterance Training: </strong>
                    I trained the intent on a diverse range of social triggers in both Arabic and English (as shown in the configuration), such as:
                  </div>
                  <ul className="pl-6 space-y-1.5 list-circle list-inside text-zinc-400">
                    <li>
                      <strong className="text-zinc-300">Arabic (UAE): </strong>
                      &quot;السلام عليكم&quot;, &quot;صباح الخير&quot;, &quot;مرحبا&quot;, &quot;هلا&quot;.
                    </li>
                    <li>
                      <strong className="text-zinc-300">English/Transliterated: </strong>
                      &quot;Good Morning&quot;, &quot;Hello&quot;.
                    </li>
                  </ul>
                </li>

                <li>
                  <strong className="text-white">Contextual Response Logic: </strong>
                  I configured the bot to respond with appropriate counter-greetings (e.g., &quot;وعليكم السلام&quot;) while subtly prompting the user toward the main service intent (
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    OrderTent
                  </code>
                  ). This ensures the conversation doesn&apos;t hit a dead-end and guides the user smoothly to the goal.
                </li>

                <li>
                  <strong className="text-white">NLU Accuracy Optimization: </strong>
                  By separating social greetings from business logic, I reduced the &quot;Noise&quot; in the NLU model, ensuring that the primary ordering intent remains highly accurate and focused only on booking-related phrases.
                </li>
              </ul>
            </div>
          </div>
        ),
        imagePath: ['AI Conversational Agent Automated Booking Solution (Arabic Project)/7.webp', 'AI Conversational Agent Automated Booking Solution (Arabic Project)/77.webp'],
        figureCaption: ['Figure 8: Implementing a GreetingIntent to handle social conversational triggers in Arabic and English, ensuring a natural and frictionless user experience while preventing NLU classification errors.', 'Figure 9: Implementing a GreetingIntent to handle social conversational triggers in Arabic and English, ensuring a natural and frictionless user experience while preventing NLU classification errors.'],
      },
      {
        name: 'Phase 8: Error Handling & Fallback Strategy',
        tools: 'Amazon Lex (V2) - FallbackIntent',
        desc: 'To ensure the bot never leaves a user without a response, I configured the FallbackIntent. This is the (Safety Net) of the conversational flow. If the user input doesn\'t match any trained intents, this intent triggers a polite response, maintaining the professional image of the bot and preventing (dead-end)conversations. It’s a critical step for maintaining a robust User Experience (UX).',
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/8(1).webp',
        figureCaption: 'Figure 10: Configuring the FallbackIntent as a fail-safe mechanism to handle unrecognized user inputs gracefully and maintain conversation continuity.'
      },
      {
        name: 'Phase 9: API Gateway Provisioning & Security',
        tools: 'Twilio Console & REST API Credentials',
        desc: 'To enable external communication, I provisioned a Twilio Cloud Communications account. This served as the primary gateway for the WhatsApp integration. I secured the essential API credentials, including the Account SID and Auth Token, which are required to authenticate and authorize requests sent from the AWS environment. This step ensures that the communication channel is both private and secure.',
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/9.webp',
        figureCaption: 'Figure 11: Generating and securing the Account SID and Auth Token in the Twilio Console to establish a trusted API connection between AWS and the messaging gateway.'
      },
      {
        name: 'Phase 10: WhatsApp Sandbox Activation & Handshake',
        tools: 'Twilio WhatsApp Sandbox',
        desc: 'The final integration step involved the "Digital Handshake" between my device and the Twilio server. I utilized the Twilio Sandbox for WhatsApp, which allows for real-time testing in a developer environment. By scanning the unique QR code and sending the activation command, I successfully linked my phone number to the service. This activation allows the bot to send and receive automated messages, effectively turning a cloud-native AI into a mobile-accessible tool.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Sandbox Initiation',
            desc: 'Accessed the "Try it out" messaging suite to initiate the WhatsApp environment.'
          },
          {
            title: 'Device Handshake',
            desc: 'Scanned the QR code and sent the verification string to establish a secure link with the sandbox.'
          },
          {
            title: 'Outbound Validation',
            desc: 'Verified the integration by triggering a Business-Initiated message from the console to my device, confirming the API\'s ability to deliver content templates.'
          }
        ],
        imagePath: ['AI Conversational Agent Automated Booking Solution (Arabic Project)/10.webp', 'AI Conversational Agent Automated Booking Solution (Arabic Project)/1010.webp'],
        figureCaption: ['Figure 12: Executing the WhatsApp Sandbox Handshake to link the development device and verifying real-time message delivery through the Twilio gateway.', 'Figure 13: WhatsApp Message from Twilio.'],
      },
      {
        name: 'Phase 11: Serverless Logic & Real-Time Alert Automation',
        tools: 'AWS Lambda (Python 3.x), Twilio REST API, JSON, Base64 Encoding',
        desc: 'This phase represents the "Central Processing Unit" of the system. I developed a serverless Python function deployed via AWS Lambda to bridge the gap between AI understanding and real-world communication. The function is designed to handle "Exceptions" or "Fallback" scenarios. When the bot encounters an unknown query, the Lambda function triggers an automated WhatsApp API call to notify the administrator with the exact transcript of the user\'s message, ensuring no customer inquiry goes unnoticed.',
        content: (
          <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed">
            {/* قسم الخطوات الفنية التفصيلية */}
            <div>
              <h4 className="text-white font-bold text-sm mb-3 font-mono text-emerald-400">
                Detailed Technical Steps:
              </h4>
              <ul className="list-disc list-inside space-y-2.5 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Transcript Extraction: </strong>
                  The function dynamically extracts the{' '}
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    inputTranscript
                  </code>{' '}
                  from the Lex event, capturing the user&apos;s raw input for analysis.
                </li>
                <li>
                  <strong className="text-white">API Authentication (Basic Auth): </strong>
                  I implemented a secure Base64 encoding mechanism to handle Twilio&apos;s HTTP Basic Authentication, ensuring that the{' '}
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    account_sid
                  </code>{' '}
                  and{' '}
                  <code className="text-amber-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    auth_token
                  </code>{' '}
                  are transmitted securely via the request headers.
                </li>
                <li>
                  <strong className="text-white">Payload Engineering: </strong>
                  Using <code className="text-emerald-400 font-mono text-xs">urllib.parse</code>, I engineered a URL-encoded payload containing the destination number, the Twilio source number, and a custom alert message that includes the user&apos;s query.
                </li>
                <li>
                  <strong className="text-white">Asynchronous Error Handling: </strong>
                  Integrated a <code className="text-amber-400 font-mono text-xs">try-except</code> block to manage API request failures gracefully, ensuring that any communication errors with Twilio are logged without crashing the bot session.
                </li>
                <li>
                  <strong className="text-white">Dynamic Response Management: </strong>
                  I configured the function to return a structured JSON response back to Amazon Lex, using the <code className="text-cyan-400 font-mono text-xs">Close</code> dialog action to provide the user with a personalized message while the administrator is being notified.
                </li>
              </ul>
            </div>

            {/* 1. صورة شاشة كونسول AWS Lambda */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/AI Conversational Agent Automated Booking Solution (Arabic Project)/11.webp"
                  alt="Figure 14: Developing the Python-based Lambda handler to process Lex events and automate outbound WhatsApp notifications via Twilio’s REST API using secure HTTP Basic Authentication."
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 11: Developing the Python-based Lambda handler to process Lex events and automate outbound WhatsApp notifications via Twilio&apos;s REST API using secure HTTP Basic Authentication.
              </p>
            </div>

            {/* 2. نافذة كود الـ Lambda البرمجي */}
            <div className="rounded-xl border border-zinc-800 bg-[#0d1117] p-4 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  lambda_function.py
                </span>
                <span className="text-zinc-500 text-[11px]">Python 3.x</span>
              </div>

              <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-zinc-200 overflow-x-auto scrollbar-thin max-h-[460px]">
                <code>{`import json
import urllib.parse
import urllib.request
import os
import base64

def lambda_handler(event, context):
    user_msg = event.get('inputTranscript', 'Unknown question')
    
    account_sid = os.environ.get('TWILIO_ACCOUNT_SID', 'ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
auth_token = os.environ.get('TWILIO_AUTH_TOKEN', 'your_twilio_auth_token_here')
to_number = os.environ.get('MANAGER_WHATSAPP_NUMBER', 'whatsapp:+201000000000')
from_number = 'whatsapp:+14155238886'
    
    alert_text = f"🚨 A user asked an unhandled question: \\"{user_msg}\\""
    
    data = urllib.parse.urlencode({
        'To': to_number,
        'From': from_number,
        'Body': alert_text
    }).encode()
    
    request = urllib.request.Request(
        f"https://api.twilio.com/2010-04-01/Accounts/{account_sid}/Messages.json",
        data=data,
        method="POST"
    )
    
    auth_str = base64.b64encode(f"{account_sid}:{auth_token}".encode()).decode()
    request.add_header("Authorization", f"Basic {auth_str}")
    
    try:
        urllib.request.urlopen(request)
    except Exception as e:
        print(f"Error sending alert: {e}")

    return {
        "sessionState": {
            "dialogAction": {
                "type": "Close"
            },
            "intent": {
                "name": event['sessionState']['intent']['name'],
                "state": "Fulfilled"
            }
        },
        "messages": [
            {
                "contentType": "PlainText",
                "content": "Thank you for reaching out! Our team has been notified via WhatsApp and will follow up shortly."
            }
        ]
    }`}</code>
              </pre>
            </div>
          </div>
        ),
      },
      {
        name: 'Phase 12: Omnichannel Deployment & Channel Integration',
        tools: 'Amazon Lex (V2) - Channel Integrations',
        desc: 'To make the AI agent accessible to end-users, I executed an Omnichannel deployment strategy. This involved creating a dedicated communication channel within the Amazon Lex console to bridge the bot with external messaging platforms. By choosing the Twilio SMS/WhatsApp platform, I enabled the bot to send and receive real-time data beyond the AWS management console.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Channel Provisioning',
            desc: 'I navigated to the Deployment section and initiated a new Channel Integration named WhatsApp_BaitAlNokhada.'
          },
          {
            title: 'IAM Role Configuration',
            desc: 'I associated the integration with the necessary IAM roles to grant Lex the permissions required to communicate with third-party APIs.'
          },
          {
            title: 'Endpoint Generation',
            desc: 'Successfully generated a unique Callback URL (Endpoint). This URL serves as the secure "Digital Address" where Lex listens for incoming messages from the Twilio gateway.'
          }
        ],
        imagePath: ['AI Conversational Agent Automated Booking Solution (Arabic Project)/12.webp', 'AI Conversational Agent Automated Booking Solution (Arabic Project)/1212.webp'],
        figureCaption: ['', 'Figure 15: Generating the Callback URL from Lex to act as the primary endpoint for WhatsApp integration.'],
      },
      {
        name: 'Phase 13: Omnichannel Deployment & Channel Integration',
        tools: 'Amazon Lex (V2) - Channel Integrations',
        desc: 'The final step in the integration architecture was establishing a Two-Way Webhook. This "Handshake" ensures that every message a customer sends on WhatsApp is instantly routed to the Amazon Lex NLU engine for processing and that the AI\'s response is sent back to the user\'s phone.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Webhook Configuration',
            desc: 'I integrated the Lex Callback URL into the Twilio Sandbox settings under the "When a message comes in" field.'
          },
          {
            title: 'Protocol Alignment',
            desc: 'Configured the communication method to HTTP POST, ensuring that the message payload (text, sender ID, and metadata) is transmitted securely and efficiently.'
          },
          {
            title: 'Verification & Synchronization',
            desc: 'Saved the configuration to synchronize the two platforms. This established a live, event-driven connection where Twilio acts as the delivery agent and Lex acts as the intelligent processor.'
          }
        ],
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/13(1).webp',
        figureCaption: 'Figure 16: Configuring the Webhook in Twilio Sandbox to bridge incoming WhatsApp messages with the Lex bot.'
      },
      {
        name: 'Final Phase: Live Demonstration & Real-World Validation',
        tools: 'WhatsApp Messenger & Amazon Lex Runtime',
        desc: 'The culmination of this project is a fully functional, localized AI agent operating within WhatsApp. As shown in the final demonstration, the bot seamlessly handles the end-to-end booking journey in Arabic (UAE). It initiates the conversation, collects specific requirements through structured slots, and provides a personalized confirmation—all within seconds and without any manual intervention.',
        imagePath: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/14.webp',
        figureCaption: 'Figure 17: A live demonstration of the Bait Al-Nokhedha AI on WhatsApp, successfully processing a complete tent reservation through automated Natural Language Understanding.'
      },
    ],
    conclusionContent: (
      <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed pt-2">
        <div>
          <p className="mb-3">
            The Bait Al-Nokhedha AI Project showcases the power of combining Serverless Cloud Architecture with Conversational AI to solve real-world business challenges[cite: 24]. By bridging <strong className="text-white">Amazon Lex, AWS Lambda, and Twilio</strong>, I built a solution that is not only highly intelligent but also 100% cost-efficient[cite: 24].
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-emerald-400 font-mono mb-2">
            Key Achievements:
          </h4>
          <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-white">Zero-Maintenance Scalability: </strong>
              Built on a serverless stack that handles thousands of users with zero infrastructure management[cite: 24].
            </li>
            <li>
              <strong className="text-white">Localized User Experience: </strong>
              Optimized the NLU model to support regional dialects, ensuring a frictionless experience for the local UAE market[cite: 24].
            </li>
            <li>
              <strong className="text-white">Operational Efficiency: </strong>
              Automated the lead generation and booking process, reducing administrative overhead and increasing response speed[cite: 24].
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-amber-400 font-mono mb-1">
            Future Scalability &amp; Use Cases:
          </h4>
          <p className="text-xs text-zinc-400 mb-2">
            This architecture is highly adaptable and can be further expanded to:
          </p>
          <ol className="list-decimal list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-white">Website Lead Integration: </strong>
              Connecting the bot to a professional WordPress/WooCommerce site to sync leads directly into a CRM or Database[cite: 24].
            </li>
            <li>
              <strong className="text-white">Automated Customer Support: </strong>
              Expanding the intent library to handle FAQs, order tracking, and payment processing[cite: 24].
            </li>
            <li>
              <strong className="text-white">Multi-Channel Deployment: </strong>
              Deploying the same AI logic across Facebook Messenger, Instagram, and Telegram to reach a wider audience[cite: 24].
            </li>
            <li>
              <strong className="text-white">AI-Driven Analytics: </strong>
              Using <strong className="text-white">AWS CloudWatch</strong> to analyze conversation patterns and further optimize the marketing funnel[cite: 24].
            </li>
          </ol>
        </div>
      </div>
    ),
    coverImage: 'AI Conversational Agent Automated Booking Solution (Arabic Project)/14.webp'
  },
  {
    id: 'slack-performance-engine',
    tag: 'ENTERPRISE BUSINESS INTELLIGENCE',
    title: 'End-to-End Real-Time SEO Analytics Pipeline: A Serverless Approach',
    subtitle: 'Automated Serverless Data Lake & Instant Morning Slack Notifications',
    techStack: ['Amazon S3', 'AWS Glue', 'Amazon Athena', 'AWS Lambda', 'EventBridge(CloudWatch Events)', 'Slack API', 'Python (Boto3, Pandas)'],
    summary:
      'An advanced SEO infrastructure that automates the transition from raw search data to real-time business intelligence. By architecting a Serverless Data Lake, this system allows for (zero-touch) reporting; simply landing your Google Search Console data into the cloud triggers a full ETL pipeline. The engine automatically catalogs schemas, executes complex SQL analytics, and pushes critical performance alerts directly to a professional Slack dashboard, ensuring data-driven decisions are made every single morning without human intervention.',
    detailedOverview: `This project showcases an advanced, serverless data pipeline designed to automate the extraction and analysis of SEO performance metrics. By integrating AWS Cloud infrastructure with Google Search Console (GSC), I built a system that eliminates manual reporting and provides deep insights into organic search trends.

The core of this solution lies in its automated ETL architecture: simply uploading a raw GSC export to the cloud triggers a background process that catalogs the data, performs complex SQL analysis, and delivers real-time insights via an automated notification system. The final result is a scalable, low-cost analytics engine that empowers SEO specialists to make data-driven decisions without ever touching a spreadsheet.`,
    whyAws:
      'Manual monitoring of enterprise search data fails to deliver timely notifications on rankings. Uniting EventBridge automated schedules, S3 storage, and Athena SQL queries allows daily organic movements to be evaluated and delivered automatically before business hours.',
    phases: [
      {
        name: 'Phase 1: Precision Data Ingestion & SEO Performance Extraction',
        tools: 'Google Search Console (GSC)',
        desc: 'The foundation of the automated pipeline begins with strategic data ingestion. I extracted granular search performance data directly from Google Search Console to capture the core metrics that drive organic growth. This process ensures that the "Raw Data" layer of our pipeline is populated with high-fidelity information, enabling precise analysis of how users discover the brand online.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Performance Metrics Targeting',
            desc: 'I focused on exporting the "Queries" report, which includes critical KPIs such as Clicks, Impressions, CTR, and Average Position.'
          },
          {
            title: 'Format Standardization',
            desc: 'I exported the data as a CSV (Comma Separated Values) file, ensuring a standardized format that is natively compatible with cloud storage and automation scripts.'
          },
          {
            title: 'Data Integrity',
            desc: 'By utilizing the "Queries.csv" file as the primary source, I established a consistent data schema for the serverless pipeline, capturing a 3-month performance snapshot for comprehensive trend analysis.'
          }
        ],
        imagePath: 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/1.webp',
        figureCaption: 'Figure 1: Executing the data export from Google Search Console (GSC) to obtain the raw (Queries.csv) file, forming the primary ingestion layer for the analytics pipeline.'
      },
      {
        name: 'Phase 2: Data Lake Provisioning & S3 Architecture',
        tools: 'Amazon S3 (Simple Storage Service)',
        desc: 'In this phase, I architected the storage layer by provisioning a scalable Data Lake on Amazon S3. This involves creating a highly durable and secure environment to host our raw SEO data. By establishing a structured folder hierarchy, I ensured that the data is organized for efficient discovery and processing by downstream AWS services.',
        detailedStepsTitle: 'Key Technical Details:',
        detailedSteps: [
          {
            title: 'Bucket Creation',
            desc: 'I provisioned a dedicated S3 bucket named quires-seo to serve as the centralized repository for all SEO-related datasets.'
          },
          {
            title: 'Storage Hierarchical Design',
            desc: 'Within the bucket, I created a specific directory named gsc_queries/ to isolate Search Console data from other potential data sources.'
          },
          {
            title: 'Data Landing',
            desc: 'I successfully uploaded the Queries.csv file into the designated folder, establishing the "Bronze" or raw layer of the data lake, ready for cataloging and analysis.'
          }
        ],
        imagePath: 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/2.webp',
        figureCaption: 'Figure 2: Architecting the Amazon S3 Data Lake structure, featuring the quires-seo bucket and the organized deployment of raw CSV data.'
      },
      {
        name: 'Phase 3: Automated Data Cataloging & Schema Discovery',
        tools: 'AWS Glue & AWS Glue Crawler',
        desc: 'In this phase, I transitioned the raw data from a storage state to a queryable state. I implemented an AWS Glue Crawler to automate the process of "Schema Discovery." This service acts as a bridge, scanning the S3 Data Lake to infer the data types, headers, and structures of the CSV files, then cataloging them into a centralized metadata repository.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Database Provisioning',
            desc: 'I created a dedicated logical database named seo_analytics_db within the AWS Glue Data Catalog to serve as the structural home for our SEO tables.'
          },
          {
            title: 'Crawler Configuration ( gsc_crawler )',
            desc: 'I engineered a crawler specifically targeted at the s3://quires-seo/gsc_queries/ path. I assigned a secure IAM Role ( AWSGlueServiceRole-Ahmed... ) to grant the crawler the necessary permissions to read and classify the data.'
          },
          {
            title: 'Schema Inference',
            desc: 'Upon execution, the crawler successfully analyzed the Queries.csv file, automatically identifying column headers like Query, Clicks, and Impressions, and mapped them to their respective data formats (String, Integer, etc.).'
          },
          {
            title: 'Metadata Synchronization',
            desc: 'I executed the crawler (Run Crawler), which automatically created the data table in our database, as confirmed by the "Succeeded" status and the "Table changes: 1 created" log.'
          }
        ],
        imagePath: ['End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/3(1).webp', 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/33.webp'],
        figureCaption: ['Figure 3: Monitoring the AWS Glue Crawler dashboard, showing the successful execution of the gsc_crawler with a (Ready) state for automated data sync.', 'Figure 4: Detailed Crawler logs confirming the successful population of the seo_analytics_db database and the creation of metadata tables from raw S3 files.'],
      },
      {
        name: 'Phase 4: Serverless Analytics & SQL Intelligence',
        tools: 'Amazon Athena & SQL (Standard Query Language)',
        desc: 'In this strategic phase, I unlocked the true value of the SEO data by implementing a Serverless Analytics layer. Using Amazon Athena, I executed standard SQL queries directly against the data cataloged by AWS Glue. This approach allows for high-speed analysis of organic search trends without the overhead of managing database infrastructure, providing a cost-efficient way to derive business insights.',
        detailedStepsTitle: 'Key Technical Details:',
        detailedSteps: [
          {
            title: 'Query Environment Setup',
            desc: 'I configured Athena to point to the seo_analytics_db database. I also designated a specific S3 location to store the results of the queries, ensuring a clean and organized output history.'
          },
          {
            title: 'Data Validation',
            desc: 'I executed the initial SELECT * FROM "gsc_queries" query (as seen in the screenshot) to validate the data integrity. This confirmed that the column mapping—including Query, Clicks, Impressions, CTR, and Position—was perfectly synchronized between S3 and the Glue Data Catalog.'
          },
          {
            title: 'Metric Analysis',
            desc: 'By running SQL commands, I transformed raw CSV rows into a structured result set. This allows for complex filtering, such as identifying "Striking Distance" keywords (keywords with high impressions but ranking on page 2) that require immediate SEO optimization.'
          },
          {
            title: 'Execution Efficiency',
            desc: 'The query engine processed the dataset in milliseconds, demonstrating the scalability of the architecture to handle millions of rows of SEO data as the project grows.'
          }
        ],
        imagePath: 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/4.webp',
        figureCaption: 'Figure 5: Utilizing Amazon Athena to run serverless SQL queries on the GSC dataset; successfully validating the data schema and retrieving organic performance metrics for analysis.'
      },
      {
        name: 'Phase 5: API Integration & Messaging Gateway',
        tools: 'Slack API (Incoming Webhooks',
        desc: 'To transform cloud analytics into accessible business intelligence, I established a dedicated communication gateway using the Slack API. By configuring a secure outbound webhook, I enabled the AWS environment to push automated reports directly into the corporate environment. This bridge is the final link in the data pipeline, ensuring that SEO insights reach the decision-makers in real-time.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Slack App Provisioning',
            desc: 'I created a custom application within the Slack API console specifically for the "Bait Al-Nokhada" workspace.'
          },
          {
            title: 'Incoming Webhook Configuration',
            desc: 'I activated and configured an Incoming Webhook unique to the #bait-al-nokhada channel, providing a secure URL for automated data delivery.'
          },
          {
            title: 'Security Scoping',
            desc: 'Assigned specific OAuth scopes to the app, ensuring it has the minimum necessary permissions to post formatted messages and rich-text reports to the designated channel.'
          }
        ],
        imagePath: ['End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/5.webp', 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/55.webp'],
        figureCaption: ['', 'Figure 6: Configuring the Slack API and generating the secure Incoming Webhook URL to enable automated report delivery to the company channel.'],
      },
      {
        name: 'Phase 6: Serverless Orchestration & Secure Automation',
        tools: 'AWS Lambda (Python 3.x) & AWS IAM',
        desc: 'In this phase, I developed the "Orchestrator" of the entire pipeline using AWS Lambda. I engineered a serverless Python function that fetches the latest SEO metrics from the Data Lake and processes them into a human-readable format. I prioritized security by implementing a custom IAM Execution Role, ensuring the function operates within a highly secure, "Least Privilege" cloud environment.',
        content: (
          <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed">
            {/* Detailed Technical Steps */}
            <div>
              <h4 className="text-white font-bold text-sm mb-3 font-mono text-emerald-400">
                Detailed Technical Steps:
              </h4>
              <ul className="list-disc list-inside space-y-2.5 pl-2 text-zinc-300">
                <li>
                  <strong className="text-white">Serverless Logic Development: </strong>
                  I wrote a Python script using the <strong className="text-white">Boto3 SDK</strong> to retrieve raw CSV data from S3 and execute structured query results from Athena.
                </li>
                <li>
                  <strong className="text-white">Identity &amp; Access Management (IAM): </strong>
                  I configured a specific Execution Role (e.g.,{' '}
                  <code className="text-[#4f46e5] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-xs">
                    SEO_Slack_Alert-role
                  </code>{' '}
                  ) with tailored policies, allowing the function to securely interact with S3 and Athena services.
                </li>
                <li>
                  <strong className="text-white">Payload Formatting: </strong>
                  The function processes the raw SEO data, identifies the top-performing queries, and formats them into a rich-text payload—complete with emojis and headers—for a professional Slack presentation.
                </li>
              </ul>
            </div>

            {/* 1. الصورة الأولى: كونسول دالة AWS Lambda و Code Source */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/6.webp"
                  alt=""
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 6A: The AWS Lambda console interface showing trigger configuration and the serverless execution environment.
              </p>
            </div>

            {/* 2. نافذة الكود البرمجي لدالة Lambda */}
            <div className="rounded-xl border border-zinc-800 bg-[#0d1117] p-4 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  lambda_function.py
                </span>
                <span className="text-zinc-500 text-[11px]">Python 3.x</span>
              </div>

              <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-zinc-200 overflow-x-auto scrollbar-thin max-h-[440px]">
                <code>{`import boto3
import os
import json
import urllib3
import csv
from io import StringIO

def lambda_handler(event, context):
    s3 = boto3.client('s3')
    slack_url = os.environ.get("SLACK_WEBHOOK_URL") # Configured via AWS Lambda Env Vars
    http = urllib3.PoolManager()
    
    bucket = 'quires-seo'
    key = 'gsc_queries/Queries.csv'
    
    try:
        # 1. Fetch CSV file from S3
        response = s3.get_object(Bucket=bucket, Key=key)
        content = response['Body'].read().decode('utf-8')
        
        # 2. Parse CSV dataset
        f = StringIO(content)
        reader = csv.DictReader(f)
        
        report = "🚀 *BAIT AL NOKHADA - DAILY SEO REPORT* \\n"
        report += "📅 تقرير أهم الكلمات من ملف الـ CSV الخاص بك:\\n"
        report += "------------------------------------------\\n"
        
        # Extract top 5 performing queries
        count = 0
        for row in reader:
            if count < 5:
                query = row.get('Top queries', 'N/A')
                clicks = row.get('Clicks', '0')
                report += f"🔹 *Keyword:* {query} | *Clicks:* {clicks}\\n"
                count += 1
        
        # 3. Dispatch alert payload to Slack incoming webhook
        msg = {'text': report}
        encoded_msg = json.dumps(msg).encode('utf-8')
        resp = http.request('POST', slack_url, body=encoded_msg)
        
        return {
            'statusCode': 200,
            'body': "Report sent successfully to Slack!"
        }
        
    except Exception as e:
        print(f"Error: {e}")
        return {
            'statusCode': 500,
            'body': str(e)
        }`}</code>
              </pre>
            </div>

            {/* 3. الصورة الثانية: إعدادات IAM Execution Role */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
              <div className="rounded-lg overflow-hidden border border-zinc-900 bg-black/50">
                <img
                  src="/End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/66.webp"
                  alt="Figure 7: Developing the AWS Lambda handler and configuring the custom IAM Execution Role to ensure secure and automated cross-service data processing."
                  className="w-full h-auto object-contain max-h-[600px] mx-auto rounded-md"
                />
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-zinc-400">
                Figure 6B: IAM Execution Role configuration (`SEO_Slack_Alert-role`) implementing least-privilege policies for S3 and Athena services[cite: 22].
              </p>
            </div>
          </div>
        ),
      },
      {
        name: 'Phase 7: Final Delivery & Stakeholder Communication',
        tools: 'Slack Messenger',
        desc: 'The final stage of the pipeline translates complex cloud operations into simplified, actionable business intelligence. By delivering formatted reports directly into the corporate communication stream, the system empowers stakeholders to monitor organic growth without technical barriers. This phase validates the entire architecture, proving that raw search data can be autonomously converted into strategic daily alerts.',
        detailedStepsTitle: 'Detailed Technical Steps:',
        detailedSteps: [
          {
            title: 'Real-World Validation',
            desc: 'As demonstrated in the final Slack output, the system successfully processes Arabic (UAE) search queries, maintaining full encoding integrity for regional dialects.'
          },
          {
            title: 'KPI Visualization',
            desc: 'The report highlights critical performance metrics, specifically focusing on "Top Queries" and their corresponding "Clicks," providing a snapshot of daily brand visibility.'
          },
          {
            title: 'Operational Impact',
            desc: 'By providing these automated updates every morning at 9:00 AM, the project reduces manual reporting time by 100%, allowing the marketing team to focus on optimization rather than data collection.'
          }
        ],
        imagePath: 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/7.webp',
        figureCaption: 'Figure 8: A live demonstration of the final SEO-Alert-Bot output within the Slack channel, displaying consistent, automated daily reports of search performance for Bait Al Nokhada.'
      }
    ],
    conclusionContent: (
      <div className="space-y-6 text-xs md:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/80 pt-6 mt-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-3">
            Conclusion &amp; Key Takeaways
          </h3>
          <p className="mb-3">
            The AWS-Powered SEO Data Lake represents a paradigm shift in how digital marketing data is handled[cite: 20]. By moving away from static spreadsheets and embracing a <strong className="text-white">Cloud-Native, Serverless architecture</strong>, I have built a system that not only analyzes the past but provides a foundation for real-time strategic action[cite: 20].
          </p>
          <p>
            This project proves that the synergy between <strong className="text-white">SEO expertise</strong> and <strong className="text-white">Cloud Engineering</strong> can drastically reduce operational overhead while increasing data accuracy and accessibility[cite: 20].
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-emerald-400 font-mono mb-2">
            Key Achievements:
          </h4>
          <ul className="list-disc list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-white">Infrastructure as a Solution: </strong>
              Built a fully scalable data repository using Amazon S3 and Glue, capable of handling years of search data with near-zero maintenance[cite: 20].
            </li>
            <li>
              <strong className="text-white">Actionable Intelligence: </strong>
              Automated the transformation of raw GSC exports into meaningful SQL-driven insights via Amazon Athena[cite: 20].
            </li>
            <li>
              <strong className="text-white">Zero-Latency Reporting: </strong>
              Eliminated the &quot;reporting lag&quot; by implementing a serverless Python orchestrator that delivers results directly to the team&apos;s communication hub (Slack)[cite: 20].
            </li>
            <li>
              <strong className="text-white">Cost Optimization: </strong>
              Leveraged the AWS Pay-as-you-go model, ensuring that the entire analytics suite costs only a few cents per month[cite: 20].
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-amber-400 font-mono mb-2">
            Future Scalability &amp; Use Cases:
          </h4>
          <ol className="list-decimal list-inside space-y-2 pl-2 text-zinc-300">
            <li>
              <strong className="text-white">Multi-Source Integration: </strong>
              Expanding the Data Lake to ingest data from Google Ads, SEMrush, and Screaming Frog for a 360-degree digital marketing view[cite: 20].
            </li>
            <li>
              <strong className="text-white">Machine Learning Forecaster: </strong>
              Implementing Amazon SageMaker to predict future traffic trends based on historical search patterns and seasonality[cite: 20].
            </li>
            <li>
              <strong className="text-white">Automated On-Page Suggestions: </strong>
              Enhancing the Lambda function to not only report drops in ranking but also suggest specific on-page optimizations via AI[cite: 20].
            </li>
            <li>
              <strong className="text-white">Executive Dashboards: </strong>
              Connecting the Athena data source to <strong className="text-white">Amazon QuickSight</strong> for interactive, high-level visual reporting for stakeholders[cite: 20].
            </li>
          </ol>
        </div>
      </div>
    ),
    coverImage: 'End-to-End Real-Time SEO Analytics Pipeline A Serverless Approach/7.webp'
  }
];

export default function CloudEngineeringPage() {
  const [selectedProject, setSelectedProject] = useState<CloudProject | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div
      className="min-h-screen bg-black text-white selection:bg-[#4f46e5] selection:text-white"
      style={{ fontFamily: 'var(--font-body-en), Montserrat, sans-serif' }}
    >
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 md:px-8 pt-12 pb-28">

        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition-colors mb-10"
        >
          ← BACK TO HOME
        </Link>

        {/* 1. HERO: THE CAUSE & EFFECT */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: luxuryEase }}
          className="relative p-8 md:p-14 rounded-3xl bg-gradient-to-b from-[#0e0e12] via-[#09090b] to-black border border-zinc-850 shadow-2xl mb-20 overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#4f46e5]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#4f46e5]/15 border border-[#4f46e5]/30 text-[#4f46e5] font-mono text-xs font-semibold">
                INFRASTRUCTURE & AUTOMATION
              </span>
              <span className="px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs">
                AWS Certified • Cloud Solutions Architecture
              </span>
            </div>

            <h1
              className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
              style={{ fontFamily: 'var(--font-heading-en), Cinzel, serif' }}
            >
              Cloud Architecture & Search Intelligence Pipelines
            </h1>

            <p className="text-sm md:text-base text-zinc-300 leading-relaxed font-normal max-w-3xl">
              My transition into AWS was born out of real-world necessity. Managing high-volume search data, tracking hundreds of live backlinks, and converting search traffic into automated client bookings exposed the limits of static spreadsheets and manual reporting.
            </p>

            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-normal max-w-3xl">
              I turned to Amazon Web Services to build robust, serverless data pipelines, event-driven databases, and Arabic NLU conversational bots—bridging the gap between raw search algorithms and autonomous cloud infrastructure.
            </p>

            {/* Tech Badges Row */}
            <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-zinc-850">
              {['AWS Lambda', 'Amazon S3', 'DynamoDB', 'AWS Glue', 'Amazon Athena', 'Amazon Lex', 'Python Boto3', 'Aurora RDS', 'CloudWatch'].map(
                (skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.section>

        {/* 2. FEATURED PROJECTS SHOWCASE (4 CARDS) */}
        <section className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: luxuryEase }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-zinc-850"
          >
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#4f46e5] mb-1">
                Engineering Implementations
              </div>
              <h2
                className="text-2xl md:text-4xl font-bold text-white tracking-wide"
                style={{ fontFamily: 'var(--font-heading-en), Cinzel, serif' }}
              >
                Featured Cloud Architecture Projects
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-500">
              Click any project card to inspect full technical documentation & stages ↗
            </p>
          </motion.div>

          <div className="space-y-16">
            {cloudProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: luxuryEase }}
                className="p-8 md:p-12 rounded-3xl bg-[#0a0a0c] border border-zinc-850 shadow-2xl space-y-8 group hover:border-zinc-700 transition-colors"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-850">
                  <div>
                    <span className="text-[11px] font-mono text-[#4f46e5] uppercase tracking-wider">
                      {project.tag}
                    </span>
                    <h3
                      className="text-2xl md:text-3xl font-bold text-white tracking-wide mt-1"
                      style={{ fontFamily: 'var(--font-heading-en), Cinzel, serif' }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-mono mt-1">{project.subtitle}</p>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[#4f46e5] text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#4f46e5] text-xs font-mono transition-all self-start md:self-auto shrink-0 flex items-center gap-1.5"
                  >
                    <span>Read Full Documentation</span>
                    <span>↗</span>
                  </button>
                </div>

                {/* Summary & Why AWS Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                      Project Objective
                    </div>
                    <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-normal">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-widest text-amber-400">
                      Why AWS & The SEO Connection
                    </div>
                    <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-normal">
                      {project.whyAws}
                    </p>
                  </div>
                </div>

                {/* Cover Image / Diagram Preview */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative h-64 md:h-84 w-full rounded-2xl overflow-hidden border border-zinc-800 bg-[#070709] cursor-pointer group/img flex items-center justify-center"
                >
                  <img
                    src={getImgSrc(project.coverImage)}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover/img:scale-102 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/Website audit.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-black/90 border border-zinc-700 text-xs font-mono text-white">
                      Inspect Architectural Blueprint & Execution Stages
                    </span>
                  </div>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-850">
                  <span className="text-xs font-mono text-zinc-500 mr-2">Built with:</span>
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      {/* 3. FULL NOTION-STYLE DOCUMENTATION MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto cursor-zoom-out"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 18 }}
              transition={{ duration: 0.45, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[92vh] bg-[#0c0c0e] border border-zinc-800 rounded-3xl p-8 md:p-14 overflow-y-auto cursor-default space-y-12 shadow-2xl selection:bg-[#4f46e5]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="sticky top-0 float-right -mt-4 -mr-4 w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 hover:border-[#4f46e5] text-zinc-400 hover:text-white flex items-center justify-center text-sm font-mono transition-colors z-20"
              >
                ✕
              </button>

              {/* Modal Header */}
              <div className="space-y-4 pb-8 border-b border-zinc-850">
                <span className="px-3.5 py-1 rounded-full bg-[#4f46e5]/15 border border-[#4f46e5]/30 text-[#4f46e5] font-mono text-xs font-semibold">
                  {selectedProject.tag}
                </span>
                <h2
                  className="text-3xl md:text-5xl font-black text-white tracking-wide mt-2"
                  style={{ fontFamily: 'var(--font-heading-en), Cinzel, serif' }}
                >
                  {selectedProject.title}
                </h2>
                <p className="text-xs md:text-sm text-zinc-400 font-mono">
                  {selectedProject.subtitle}
                </p>
              </div>

              {/* Project Deep Dive Context */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#4f46e5]">
                  Architecture Overview
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  {selectedProject.detailedOverview}
                </p>
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-850 text-xs md:text-sm text-zinc-400 leading-relaxed">
                  <span className="text-amber-400 font-bold block mb-1">Engineering Rationale:</span>
                  {selectedProject.whyAws}
                </div>
              </div>

              {/* Execution Phases with Images */}
              <div className="space-y-10">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                  Execution Phases & Technical Details
                </h3>
              </div>

              <div className="space-y-8">
                {selectedProject.phases.map((phase, pIdx) => (
                  <div
                    key={pIdx}
                    className="p-6 md:p-8 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-900">
                      <span className="text-base font-bold text-white">{phase.name}</span>
                      <span className="text-xs font-mono text-[#4f46e5]">{phase.tools}</span>
                    </div>


                    <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                      {phase.desc}
                    </p>
                    {/* إذا كانت المرحلة مكتوبة بنظام content الجديد ستظهر هنا */}
                    {phase.content}
                    {/* How the Data is Read (إذا وجد) */}
                    {phase.howDataIsRead && (
                      <div className="space-y-1">
                        <strong className="text-white text-xs md:text-sm block">How the Data is Read:</strong>
                        <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                          {phase.howDataIsRead}
                        </p>
                      </div>

                    )}

                    {/* The SQL Query Block (إذا وجد) */}
                    {phase.sqlQuery && (
                      <div className="space-y-2">
                        {phase.sqlQueryIntro && (
                          <p className="text-xs md:text-sm text-zinc-300">
                            <strong className="text-white">The SQL Query: </strong>
                            {phase.sqlQueryIntro}
                          </p>
                        )}
                        <div className="p-4 rounded-xl bg-black border border-zinc-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                          {phase.sqlQuery}
                        </div>
                      </div>

                    )}

                    {/* The Power of Visualization (إذا وجد) */}
                    {phase.thePowerOfVisualization && (
                      <div className="space-y-1">
                        <strong className="text-white text-xs md:text-sm block">The Power of Visualization:</strong>
                        <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                          {phase.thePowerOfVisualization}
                        </p>
                      </div>

                    )}

                    {/* Detailed Technical Steps (إن وُجدت) */}
                    {phase.detailedSteps && (
                      <div className="space-y-3 pt-2">
                        <strong className="text-white text-xs md:text-sm block font-mono text-emerald-400">
                          {phase.detailedStepsTitle || 'Detailed Technical Steps:'}
                        </strong>
                        <ol className="space-y-3 text-xs md:text-sm text-zinc-300 list-decimal list-inside leading-relaxed">
                          {phase.detailedSteps.map((step, sIdx) => (
                            <li key={sIdx} className="space-y-1">
                              <strong className="text-white font-semibold">{step.title}: </strong>
                              <span>{step.desc}</span>
                              {step.subPoints && (
                                <ul className="pl-6 pt-1 space-y-1 list-disc list-inside text-zinc-400 text-xs">
                                  {step.subPoints.map((sub, subIdx) => (
                                    <li key={subIdx}>{sub}</li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>

                    )}

                    {/* Real Value Box (إذا وجد) */}
                    {phase.realValue && (
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-850 text-xs md:text-sm text-zinc-300 leading-relaxed">
                        <strong className="text-amber-400 block mb-1">
                          {phase.realValueTitle || 'The Real Value:'}
                        </strong>
                        {phase.realValue}
                      </div>
                    )}

                    {/* Key Actions List (إذا وجد) */}
                    {phase.keyActions && phase.keyActions.map((action, aIdx) => (
                      <div key={aIdx} className="text-xs font-mono text-emerald-400 flex items-start gap-1.5 pt-1">
                        <span className="font-bold">Key Action:</span>
                        <span>{action}</span>
                      </div>

                    ))}

                    {/* Phase Image Container */}
                    {phase.imagePath && (
                      <div className="space-y-2 pt-2">
                        {Array.isArray(phase.imagePath) ? (
                          /* إذا كانت مصفوفة صور (صورتين أو أكثر) */
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {phase.imagePath.map((img, idx) => (
                              <div
                                key={idx}
                                onClick={() => setLightboxImg(img ? getImgSrc(img) : null)}
                                className="group relative h-56 md:h-64 w-full rounded-xl overflow-hidden border border-zinc-800 bg-[#070709] cursor-pointer"
                              >
                                <img
                                  src={getImgSrc(img)}
                                  alt={`${phase.name || 'Phase screenshot'} ${idx + 1}`}
                                  className="w-full h-full object-contain group-hover:scale-101 transition-transform"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/Website audit.jpg';
                                  }}
                                />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="text-xs font-mono text-white bg-black/80 px-3 py-1.5 rounded-lg border border-zinc-700">
                                    Click to inspect screenshot ↗
                                  </span>
                                </div>
                              </div>

                            ))}
                          </div>
                        ) : (
                          /* إذا كانت صورة واحدة فقط كالمعتاد */
                          <div
                            onClick={() => setLightboxImg(phase.imagePath ? getImgSrc(phase.imagePath as string) : null)}
                            className="group relative h-64 md:h-80 w-full rounded-xl overflow-hidden border border-zinc-800 bg-[#070709] cursor-pointer"
                          >
                            <img
                              src={getImgSrc(phase.imagePath as string)}
                              alt={phase.name || 'Phase screenshot'}
                              className="w-full h-full object-contain group-hover:scale-101 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/Website audit.jpg';
                              }}
                            />
                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <span className="text-xs font-mono text-white bg-black/80 px-3 py-1.5 rounded-lg border border-zinc-700">
                                Click to inspect screenshot ↗
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Caption */}
                        {phase.figureCaption && (
                          <p className="text-center font-mono text-xs text-zinc-400 mt-2">
                            {Array.isArray(phase.figureCaption)
                              ? phase.figureCaption.join(' | ')
                              : phase.figureCaption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 flex items-start gap-4">
                <span className="text-xl">⚡</span>
                <div className="w-full">
                  <div className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                    Conclusion & Key Deliverables
                  </div>
                  {selectedProject.conclusionContent ? (
                    <div className="mt-3">
                      {selectedProject.conclusionContent}
                    </div>
                  ) : (
                    <p className="text-xs md:text-sm text-zinc-300 mt-1 font-medium">
                      {selectedProject.keyTakeaway}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX FOR SINGLE IMAGE EXPANSION */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img src={lightboxImg} alt="Enlarged Phase Evidence" className="max-w-full max-h-full object-contain" />
          </div>
          <span className="absolute top-6 right-8 text-zinc-400 font-mono text-sm">Click anywhere to close ✕</span>
        </div>
      )}

      <Footer />
    </div>
  );
}