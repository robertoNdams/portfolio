export interface Client {
  id: string
  sector: string
  name: string
  summary: string
  detail: {
    title: string
    body: string
    stack: string
  }
}

export const clients: Client[] = [
  {
    id: 'dubreuil',
    sector: 'RETAIL',
    name: 'Group Dubreuil',
    summary: 'Search catalog · Server-side tagging',
    detail: {
      title: 'Group Dubreuil — Retail search & tagging',
      body: 'Implemented a retail search catalog using BigQuery and set up server-side tagging infrastructure with Cloud Run.',
      stack: 'BIGQUERY · CLOUD RUN · SEARCH CATALOG · SERVER-SIDE TAGGING',
    },
  },
  {
    id: 'elis',
    sector: 'SERVICES',
    name: 'ELIS',
    summary: 'Legacy platform · Azure Synapse · dbt',
    detail: {
      title: 'ELIS — Legacy data platform evolution',
      body: 'Analyzed and gained expertise in a legacy data platform built on Azure Synapse, while maintaining and evolving the solution using dbt.',
      stack: 'AZURE SYNAPSE · DBT',
    },
  },
  {
    id: 'chanel',
    sector: 'LUXURY',
    name: 'Chanel',
    summary: 'Microsoft Fabric · CI/CD · ETL automation',
    detail: {
      title: 'Chanel — Fabric CI/CD & ETL automation',
      body: 'Implemented CI/CD pipelines on Microsoft Fabric to synchronize workspaces and Git branches through APIs. Streamlined ETL workflows from workspace initialization through parameterization and deployment.',
      stack: 'MICROSOFT FABRIC · PYTHON · PYSPARK · AZURE PIPELINES · POWERSHELL',
    },
  },
  {
    id: 'sonepar',
    sector: 'DISTRIBUTION',
    name: 'Sonepar',
    summary: 'Databricks · Medallion · Data quality',
    detail: {
      title: 'Sonepar — Databricks transformation & quality',
      body: 'Designed scalable data transformation pipelines across the Databricks medallion architecture, with technical and business-oriented data quality frameworks.',
      stack: 'DATABRICKS · APACHE SPARK · SCALA · MEDALLION ARCHITECTURE',
    },
  },
  {
    id: 'lcl',
    sector: 'BANKING',
    name: 'LCL',
    summary: 'Online banking · Real-time data backbone',
    detail: {
      title: 'LCL — Real-time online banking backbone',
      body: 'Building the data backbone of an online banking application for real-time operations such as card payments and bank transfers. Work spans architecture, conception and implementation.',
      stack: 'CONFLUENT CLOUD · KAFKA · FLINK · SCHEMA REGISTRY · JAVA · KUBERNETES · GCP · GITLAB',
    },
  },
  {
    id: 'hdh',
    sector: 'HEALTH DATA',
    name: 'Health Data Hub',
    summary: 'Data provisioning · Spark on Kubernetes',
    detail: {
      title: 'Health Data Hub — Provisioning & compute',
      body: 'Designed HDHOperations, a Python package for end-to-end data provisioning and dynamic validation. Designed Spark-on-Kubernetes workloads and contributed to SNDS OMOP-CDM standardization.',
      stack: 'PYTHON · APACHE SPARK · KUBERNETES · DBT · POSTGRESQL · AZURE STORAGE',
    },
  },
  {
    id: 'casino',
    sector: 'RETAIL',
    name: 'Casino',
    summary: 'Hadoop · MapR · Secure analytics platform',
    detail: {
      title: 'Casino — Hadoop analytics platform',
      body: 'Designed and deployed Hadoop clusters across development, pre-production and production on MapR and Outscale. Implemented secure access controls and analytical workspaces.',
      stack: 'MAPR · OUTSCALE · OPENVPN · OPENLDAP · MFA · JUPYTERHUB · SPARK',
    },
  },
  {
    id: 'camaieu',
    sector: 'RETAIL',
    name: 'Camaïeu',
    summary: 'Google Cloud · Event-driven migration',
    detail: {
      title: 'Camaïeu — Event-driven cloud migration',
      body: 'Migrated a brand discount application to Google Cloud using an event-driven architecture to trigger and process files automatically.',
      stack: 'GOOGLE CLOUD STORAGE · PUB/SUB · CLOUD FUNCTIONS',
    },
  },
  {
    id: 'ccfa',
    sector: 'AUTOMOTIVE',
    name: 'CCFA',
    summary: 'Entity resolution · Spark GraphX',
    detail: {
      title: 'CCFA — Identity resolution',
      body: 'Designed an individual ID system to link people across automotive-related events using address, street name and date-of-birth attributes, with connected-components algorithms.',
      stack: 'APACHE SPARK GRAPHX · ENTITY RESOLUTION',
    },
  },
]
