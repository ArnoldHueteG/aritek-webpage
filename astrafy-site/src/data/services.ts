export interface ServiceSolution {
  title: string
  useCase: string
  description: string
}

export interface ServiceStep {
  title: string
  description: string
  duration?: string
}

export interface ServiceDifferentiator {
  title: string
  description: string
}

export interface ServiceStat {
  value: string
  description: string
}

export interface Service {
  slug: string
  title: string
  category: 'build' | 'scale' | 'operate'
  hero: {
    title: string
    subtitle: string
  }
  valueProp: {
    headline: string
    description: string
  }
  stats: ServiceStat[]
  solutions: ServiceSolution[]
  methodology: {
    intro: string
    steps: ServiceStep[]
  }
  differentiators: ServiceDifferentiator[]
  cta: {
    headline: string
    description?: string
  }
  relatedServices: string[]
}

export const services: Service[] = [
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    category: 'build',
    hero: {
      title: 'AI Agents',
      subtitle: 'Intelligent Automation That Works For You',
    },
    valueProp: {
      headline: 'Build agents that think, decide, and act.',
      description: 'Our AI agents go beyond simple automation. They understand context, make intelligent decisions, and interact naturally with users and systems. From customer service to complex workflow automation, we build agents that deliver real business value.',
    },
    stats: [
      { value: '40%', description: 'reduction in manual tasks with intelligent agents' },
      { value: '24/7', description: 'availability for customer interactions' },
      { value: '3x', description: 'faster response times compared to manual processes' },
      { value: '85%', description: 'accuracy in task completion with proper training' },
    ],
    solutions: [
      {
        title: 'Conversational Agents',
        useCase: 'Customer support and internal helpdesk',
        description: 'Build sophisticated chatbots and virtual assistants that understand natural language, maintain context across conversations, and integrate with your existing systems to resolve queries autonomously.',
      },
      {
        title: 'Task Automation Agents',
        useCase: 'Workflow automation and data processing',
        description: 'Deploy agents that can navigate complex multi-step workflows, make decisions based on rules and learned patterns, and handle exceptions intelligently without constant human oversight.',
      },
      {
        title: 'Research & Analysis Agents',
        useCase: 'Market research and competitive analysis',
        description: 'Leverage agents that can gather, synthesize, and analyze information from multiple sources, providing actionable insights and comprehensive reports on demand.',
      },
      {
        title: 'Integration Agents',
        useCase: 'System orchestration and data synchronization',
        description: 'Create agents that seamlessly connect disparate systems, transform data between formats, and ensure consistency across your technology ecosystem.',
      },
    ],
    methodology: {
      intro: 'We follow a structured approach to ensure your AI agents deliver measurable results from day one.',
      steps: [
        {
          title: 'Discovery & Design',
          description: 'We analyze your workflows, identify automation opportunities, and design agent architectures that align with your business goals and technical requirements.',
          duration: '1-2 weeks',
        },
        {
          title: 'Prototype & Validate',
          description: 'We build rapid prototypes to test agent capabilities, gather feedback, and refine the approach before full implementation.',
          duration: '2-4 weeks',
        },
        {
          title: 'Build & Train',
          description: 'We develop production-ready agents with comprehensive training, testing, and quality assurance to ensure reliable performance.',
          duration: '4-8 weeks',
        },
        {
          title: 'Deploy & Monitor',
          description: 'We deploy agents to production with full monitoring, logging, and alerting to ensure optimal performance and quick issue resolution.',
          duration: '1-2 weeks',
        },
        {
          title: 'Optimize & Scale',
          description: 'We continuously improve agent performance based on real-world data and scale capabilities as your needs grow.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Context-Aware Intelligence',
        description: 'Our agents understand business context and adapt their behavior accordingly, providing relevant responses and actions.',
      },
      {
        title: 'Seamless Integration',
        description: 'We build agents that work with your existing tools and systems, not against them, ensuring smooth adoption.',
      },
      {
        title: 'Human-in-the-Loop',
        description: 'We design appropriate escalation paths and oversight mechanisms to maintain control while maximizing automation.',
      },
    ],
    cta: {
      headline: 'Ready to build intelligent agents for your business?',
      description: 'Let\'s discuss how AI agents can transform your operations.',
    },
    relatedServices: ['machine-learning', 'internal-tools', 'integration'],
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning',
    category: 'build',
    hero: {
      title: 'Machine Learning',
      subtitle: 'From Models To Production: Your ML Journey Starts Here',
    },
    valueProp: {
      headline: 'Turn your data into predictive power.',
      description: 'We develop custom machine learning models that solve real business problems. From demand forecasting to fraud detection, our ML solutions are built for accuracy, scalability, and production readiness.',
    },
    stats: [
      { value: '33%', description: 'of ML projects make it to production—we help you beat those odds' },
      { value: '10x', description: 'faster model iteration with proper MLOps practices' },
      { value: '95%+', description: 'accuracy achievable with quality data and tuning' },
      { value: '60%', description: 'reduction in time-to-insight with automated pipelines' },
    ],
    solutions: [
      {
        title: 'Predictive Analytics',
        useCase: 'Sales forecasting and demand prediction',
        description: 'Build models that forecast future outcomes based on historical data and patterns. Optimize inventory, budget allocation, and strategic planning with data-driven predictions.',
      },
      {
        title: 'Classification & Segmentation',
        useCase: 'Customer segmentation and churn prediction',
        description: 'Categorize data into meaningful groups for targeted marketing, risk assessment, and personalized experiences. Identify at-risk customers before they leave.',
      },
      {
        title: 'Anomaly Detection',
        useCase: 'Fraud detection and quality control',
        description: 'Identify unusual patterns and outliers in your data to catch fraudulent transactions, equipment failures, or quality issues before they cause damage.',
      },
      {
        title: 'Recommendation Systems',
        useCase: 'Product recommendations and content personalization',
        description: 'Deliver personalized recommendations that increase engagement and conversion. From e-commerce to content platforms, drive value through relevance.',
      },
    ],
    methodology: {
      intro: 'Our methodology bridges the gap between experimentation and production, ensuring your ML investments deliver lasting value.',
      steps: [
        {
          title: 'Problem Definition',
          description: 'We work with you to clearly define the business problem, success metrics, and data requirements before writing any code.',
          duration: '1 week',
        },
        {
          title: 'Data Exploration',
          description: 'We analyze your data quality, identify features, and establish a baseline understanding of what\'s possible with your dataset.',
          duration: '1-2 weeks',
        },
        {
          title: 'Model Development',
          description: 'We iterate through model architectures, feature engineering, and hyperparameter tuning to achieve optimal performance.',
          duration: '2-6 weeks',
        },
        {
          title: 'Validation & Testing',
          description: 'We rigorously test models against holdout data and edge cases to ensure they generalize well to real-world scenarios.',
          duration: '1-2 weeks',
        },
        {
          title: 'Production Deployment',
          description: 'We deploy models with proper versioning, monitoring, and rollback capabilities for reliable production operation.',
          duration: '1-2 weeks',
        },
      ],
    },
    differentiators: [
      {
        title: 'Production-First Mindset',
        description: 'We design for deployment from day one, avoiding the common trap of models that work in notebooks but fail in production.',
      },
      {
        title: 'Explainable AI',
        description: 'Our models provide clear explanations for their predictions, building trust and enabling informed decision-making.',
      },
      {
        title: 'Continuous Learning',
        description: 'We implement retraining pipelines that keep your models accurate as data patterns evolve.',
      },
    ],
    cta: {
      headline: 'Ready to unlock the power of machine learning?',
      description: 'Let\'s explore how ML can drive your business forward.',
    },
    relatedServices: ['mlops', 'data-analytics', 'ai-agents'],
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    category: 'build',
    hero: {
      title: 'Data Analytics',
      subtitle: 'Transform Raw Data Into Strategic Advantage',
    },
    valueProp: {
      headline: 'See clearly. Decide confidently.',
      description: 'We build analytics solutions that turn your data into actionable insights. From executive dashboards to deep-dive analysis, we help you understand what\'s happening, why, and what to do about it.',
    },
    stats: [
      { value: '5x', description: 'faster decision-making with real-time dashboards' },
      { value: '70%', description: 'of data goes unused—we help you unlock its value' },
      { value: '40%', description: 'increase in operational efficiency with data-driven insights' },
      { value: '90%', description: 'reduction in report generation time with automation' },
    ],
    solutions: [
      {
        title: 'Executive Dashboards',
        useCase: 'Business performance monitoring',
        description: 'Build intuitive dashboards that give leadership real-time visibility into KPIs, trends, and anomalies without requiring technical expertise.',
      },
      {
        title: 'Operational Analytics',
        useCase: 'Process optimization and efficiency tracking',
        description: 'Monitor and analyze operational metrics to identify bottlenecks, track efficiency, and drive continuous improvement across your organization.',
      },
      {
        title: 'Customer Analytics',
        useCase: 'Customer behavior and journey analysis',
        description: 'Understand your customers through comprehensive analysis of behavior patterns, preferences, and lifetime value to inform strategy and improve retention.',
      },
      {
        title: 'Financial Analytics',
        useCase: 'Revenue analysis and cost optimization',
        description: 'Gain deep insight into financial performance with detailed analysis of revenue streams, cost drivers, and profitability across dimensions.',
      },
    ],
    methodology: {
      intro: 'We combine business understanding with technical expertise to deliver analytics that drive action.',
      steps: [
        {
          title: 'Requirements Discovery',
          description: 'We interview stakeholders to understand what decisions need to be supported and what questions need answering.',
          duration: '1 week',
        },
        {
          title: 'Data Assessment',
          description: 'We evaluate available data sources, quality, and gaps to create a realistic plan for analytics delivery.',
          duration: '1-2 weeks',
        },
        {
          title: 'Data Modeling',
          description: 'We design and build the analytical data models that power your dashboards and reports.',
          duration: '2-4 weeks',
        },
        {
          title: 'Visualization Design',
          description: 'We create intuitive, actionable visualizations that communicate insights clearly to their intended audience.',
          duration: '2-3 weeks',
        },
        {
          title: 'Training & Adoption',
          description: 'We ensure your team can effectively use and maintain the analytics solutions we deliver.',
          duration: '1 week',
        },
      ],
    },
    differentiators: [
      {
        title: 'Business-First Approach',
        description: 'We start with business questions, not data. Every metric and visualization serves a clear decision-making purpose.',
      },
      {
        title: 'Self-Service Enablement',
        description: 'We build solutions that empower your team to explore data independently, not just consume pre-built reports.',
      },
      {
        title: 'Actionable Insights',
        description: 'We don\'t just show what happened—we help you understand why and what to do next.',
      },
    ],
    cta: {
      headline: 'Ready to become a data-driven organization?',
      description: 'Let\'s build analytics that drive real business value.',
    },
    relatedServices: ['data-infrastructure', 'machine-learning', 'internal-tools'],
  },
  {
    slug: 'internal-tools',
    title: 'Internal Tools',
    category: 'build',
    hero: {
      title: 'Internal Tools',
      subtitle: 'Custom Apps That Streamline Your Operations',
    },
    valueProp: {
      headline: 'Build the tools your team actually needs.',
      description: 'We create custom internal applications that automate data entry, streamline workflows, and connect your systems. From admin panels to approval workflows, we build tools that save time and reduce errors.',
    },
    stats: [
      { value: '80%', description: 'reduction in manual data entry with smart forms' },
      { value: '50%', description: 'faster approvals with automated workflows' },
      { value: '3x', description: 'improvement in data accuracy with validation' },
      { value: '10hrs', description: 'saved per employee per week on average' },
    ],
    solutions: [
      {
        title: 'Admin Dashboards',
        useCase: 'Content and user management',
        description: 'Build powerful admin interfaces that let your team manage content, users, and configurations without needing developer intervention for every change.',
      },
      {
        title: 'Approval Workflows',
        useCase: 'Purchase orders and access requests',
        description: 'Automate multi-step approval processes with proper routing, notifications, audit trails, and escalation handling.',
      },
      {
        title: 'Data Entry Apps',
        useCase: 'Field data collection and form processing',
        description: 'Create smart forms that validate input, auto-populate fields, and integrate directly with your backend systems.',
      },
      {
        title: 'Search & Lookup Tools',
        useCase: 'Knowledge base and inventory search',
        description: 'Build powerful search interfaces that help your team quickly find information across databases, documents, and external sources.',
      },
    ],
    methodology: {
      intro: 'We build internal tools iteratively, ensuring each release delivers immediate value to your team.',
      steps: [
        {
          title: 'Workflow Analysis',
          description: 'We shadow your team to understand current processes, pain points, and opportunities for automation.',
          duration: '1 week',
        },
        {
          title: 'Rapid Prototyping',
          description: 'We build clickable prototypes to validate the user experience before investing in full development.',
          duration: '1-2 weeks',
        },
        {
          title: 'Iterative Development',
          description: 'We deliver working software in short sprints, incorporating feedback and adjusting priorities as we learn.',
          duration: '4-8 weeks',
        },
        {
          title: 'Integration & Testing',
          description: 'We connect your tools to existing systems and thoroughly test all workflows before launch.',
          duration: '1-2 weeks',
        },
        {
          title: 'Rollout & Support',
          description: 'We train users, manage the rollout, and provide ongoing support to ensure successful adoption.',
          duration: '1 week',
        },
      ],
    },
    differentiators: [
      {
        title: 'User-Centered Design',
        description: 'We build tools people actually want to use, with intuitive interfaces that require minimal training.',
      },
      {
        title: 'Rapid Delivery',
        description: 'We use modern low-code platforms and frameworks to deliver working tools in weeks, not months.',
      },
      {
        title: 'Enterprise Integration',
        description: 'Our tools integrate seamlessly with your existing systems—ERP, CRM, databases, and more.',
      },
    ],
    cta: {
      headline: 'Ready to streamline your internal operations?',
      description: 'Let\'s build tools that make your team more productive.',
    },
    relatedServices: ['ai-agents', 'data-analytics', 'integration'],
  },
  {
    slug: 'mlops',
    title: 'MLOps & LLMOps',
    category: 'scale',
    hero: {
      title: 'MLOps & LLMOps',
      subtitle: 'Operationalize AI At Scale With Confidence',
    },
    valueProp: {
      headline: 'From experiments to production, reliably.',
      description: 'We implement the practices and infrastructure needed to deploy, monitor, and maintain ML and LLM systems at scale. Stop fighting fires and start delivering value with production-grade AI operations.',
    },
    stats: [
      { value: '90%', description: 'of ML projects fail to reach production without proper MLOps' },
      { value: '10x', description: 'faster deployment cycles with automated pipelines' },
      { value: '50%', description: 'reduction in model drift with continuous monitoring' },
      { value: '99.9%', description: 'uptime achievable with proper infrastructure' },
    ],
    solutions: [
      {
        title: 'Training Pipelines',
        useCase: 'Automated model training and versioning',
        description: 'Build reproducible training pipelines that track experiments, version models, and enable easy comparison and rollback.',
      },
      {
        title: 'Deployment Automation',
        useCase: 'CI/CD for machine learning models',
        description: 'Implement automated deployment pipelines with proper testing, staging, and production promotion workflows.',
      },
      {
        title: 'Model Monitoring',
        useCase: 'Performance tracking and drift detection',
        description: 'Set up comprehensive monitoring for model performance, data drift, and system health with automated alerting.',
      },
      {
        title: 'LLM Operations',
        useCase: 'Prompt management and cost optimization',
        description: 'Manage prompt versions, track token usage, optimize costs, and ensure consistent LLM behavior across your applications.',
      },
    ],
    methodology: {
      intro: 'We implement MLOps practices that match your maturity level and grow with your needs.',
      steps: [
        {
          title: 'Assessment',
          description: 'We evaluate your current ML workflows, infrastructure, and pain points to create a targeted improvement plan.',
          duration: '1 week',
        },
        {
          title: 'Foundation',
          description: 'We establish core practices: version control, experiment tracking, and basic automation.',
          duration: '2-4 weeks',
        },
        {
          title: 'Automation',
          description: 'We build automated pipelines for training, testing, and deployment with proper CI/CD integration.',
          duration: '4-6 weeks',
        },
        {
          title: 'Monitoring',
          description: 'We implement comprehensive monitoring, alerting, and observability for production models.',
          duration: '2-3 weeks',
        },
        {
          title: 'Optimization',
          description: 'We continuously improve pipeline efficiency, reduce costs, and enhance reliability.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Battle-Tested Practices',
        description: 'We implement patterns proven at scale, adapted to your specific technology stack and constraints.',
      },
      {
        title: 'LLM Expertise',
        description: 'We understand the unique challenges of operating LLMs: prompt management, cost control, and output quality.',
      },
      {
        title: 'Platform Agnostic',
        description: 'We work with your preferred cloud and ML platforms, implementing best practices regardless of vendor.',
      },
    ],
    cta: {
      headline: 'Ready to operationalize your AI investments?',
      description: 'Let\'s build the foundation for reliable ML at scale.',
    },
    relatedServices: ['machine-learning', 'platform-engineering', 'monitoring'],
  },
  {
    slug: 'data-infrastructure',
    title: 'Data Infrastructure',
    category: 'scale',
    hero: {
      title: 'Data Infrastructure',
      subtitle: 'Build Data Foundations That Scale With Your Business',
    },
    valueProp: {
      headline: 'Reliable data pipelines, from source to insight.',
      description: 'We design and build data infrastructure that handles growth, ensures reliability, and enables your analytics and AI initiatives. From data lakes to real-time pipelines, we build the foundation for data-driven success.',
    },
    stats: [
      { value: '99.9%', description: 'pipeline reliability with proper architecture' },
      { value: '10x', description: 'faster data processing with modern tooling' },
      { value: '60%', description: 'cost reduction with optimized infrastructure' },
      { value: 'PB', description: 'scale—we build for petabyte-scale data volumes' },
    ],
    solutions: [
      {
        title: 'Data Pipelines',
        useCase: 'ETL/ELT and data integration',
        description: 'Build robust pipelines that extract data from any source, transform it reliably, and load it into your analytics platforms with full observability.',
      },
      {
        title: 'Data Warehousing',
        useCase: 'Centralized analytics storage',
        description: 'Design and implement modern data warehouses that provide fast query performance, cost efficiency, and easy access for analysts.',
      },
      {
        title: 'Data Lakes',
        useCase: 'Raw data storage and processing',
        description: 'Build scalable data lakes that store data in its native format while enabling efficient processing and analysis.',
      },
      {
        title: 'Real-Time Streaming',
        useCase: 'Event processing and live analytics',
        description: 'Implement streaming architectures for real-time data processing, enabling immediate insights and responsive applications.',
      },
    ],
    methodology: {
      intro: 'We build data infrastructure that balances immediate needs with long-term scalability.',
      steps: [
        {
          title: 'Architecture Design',
          description: 'We design a target architecture based on your data sources, volumes, latency requirements, and budget.',
          duration: '1-2 weeks',
        },
        {
          title: 'Foundation Setup',
          description: 'We provision core infrastructure: storage, compute, networking, and security foundations.',
          duration: '2-3 weeks',
        },
        {
          title: 'Pipeline Development',
          description: 'We build data pipelines incrementally, starting with the highest-value data sources.',
          duration: '4-8 weeks',
        },
        {
          title: 'Quality & Governance',
          description: 'We implement data quality checks, lineage tracking, and governance policies.',
          duration: '2-3 weeks',
        },
        {
          title: 'Optimization',
          description: 'We tune performance, optimize costs, and enhance reliability based on production usage.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Cost-Conscious Design',
        description: 'We optimize for total cost of ownership, not just initial setup—avoiding expensive surprises down the road.',
      },
      {
        title: 'Modern Stack',
        description: 'We leverage modern tools like dbt, Airflow, and cloud-native services for efficiency and maintainability.',
      },
      {
        title: 'Built for Change',
        description: 'We design flexible architectures that accommodate new data sources and requirements without major rework.',
      },
    ],
    cta: {
      headline: 'Ready to build a world-class data foundation?',
      description: 'Let\'s design infrastructure that powers your data ambitions.',
    },
    relatedServices: ['data-analytics', 'mlops', 'platform-engineering'],
  },
  {
    slug: 'platform-engineering',
    title: 'Platform Engineering',
    category: 'scale',
    hero: {
      title: 'Platform Engineering',
      subtitle: 'Build Platforms That Accelerate Your Teams',
    },
    valueProp: {
      headline: 'Enable self-service without sacrificing control.',
      description: 'We build internal developer platforms that let your teams move fast while maintaining security, compliance, and operational excellence. Stop being a bottleneck and start being an enabler.',
    },
    stats: [
      { value: '70%', description: 'faster time-to-production with self-service platforms' },
      { value: '50%', description: 'reduction in DevOps tickets with proper automation' },
      { value: '10x', description: 'more deployments per day with platform enablement' },
      { value: '80%', description: 'improvement in developer satisfaction' },
    ],
    solutions: [
      {
        title: 'Developer Platforms',
        useCase: 'Self-service infrastructure provisioning',
        description: 'Build internal platforms that let developers provision environments, deploy applications, and access resources without waiting for ops tickets.',
      },
      {
        title: 'Infrastructure as Code',
        useCase: 'Reproducible and auditable infrastructure',
        description: 'Implement IaC practices with Terraform, Pulumi, or similar tools for version-controlled, reviewable infrastructure changes.',
      },
      {
        title: 'Kubernetes Platforms',
        useCase: 'Container orchestration at scale',
        description: 'Design and operate Kubernetes platforms that provide the right abstractions for your development teams.',
      },
      {
        title: 'Golden Paths',
        useCase: 'Standardized development workflows',
        description: 'Create paved roads for common scenarios—new service creation, database provisioning, CI/CD setup—that teams can follow with confidence.',
      },
    ],
    methodology: {
      intro: 'We build platforms iteratively, delivering value early while working toward a comprehensive solution.',
      steps: [
        {
          title: 'User Research',
          description: 'We interview your development teams to understand their pain points, workflows, and needs.',
          duration: '1-2 weeks',
        },
        {
          title: 'Platform Design',
          description: 'We design a platform architecture that balances developer experience with operational requirements.',
          duration: '2-3 weeks',
        },
        {
          title: 'MVP Delivery',
          description: 'We build an initial platform with core capabilities that address the highest-value use cases.',
          duration: '6-10 weeks',
        },
        {
          title: 'Adoption & Feedback',
          description: 'We onboard teams, gather feedback, and iterate on the platform based on real usage.',
          duration: '4-8 weeks',
        },
        {
          title: 'Evolution',
          description: 'We continuously expand platform capabilities based on user needs and organizational priorities.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Developer Experience Focus',
        description: 'We build platforms that developers actually want to use, not just ones that check compliance boxes.',
      },
      {
        title: 'Incremental Approach',
        description: 'We deliver value early and iterate, rather than building a massive platform that takes years to complete.',
      },
      {
        title: 'Operational Excellence',
        description: 'We bake in observability, security, and reliability from the start—not as afterthoughts.',
      },
    ],
    cta: {
      headline: 'Ready to accelerate your engineering teams?',
      description: 'Let\'s build a platform that multiplies your capacity.',
    },
    relatedServices: ['data-infrastructure', 'mlops', 'monitoring'],
  },
  {
    slug: 'integration',
    title: 'Integration & APIs',
    category: 'scale',
    hero: {
      title: 'Integration & APIs',
      subtitle: 'Connect Systems, Unlock Data, Enable Innovation',
    },
    valueProp: {
      headline: 'Break down silos. Enable seamless data flow.',
      description: 'We design and implement integrations that connect your systems, expose data through well-designed APIs, and enable the seamless data flow that modern AI and analytics require.',
    },
    stats: [
      { value: '85%', description: 'of enterprises struggle with system integration' },
      { value: '30%', description: 'of IT budgets spent on integration challenges' },
      { value: '60%', description: 'faster feature delivery with proper API design' },
      { value: '99.9%', description: 'reliability achievable with robust integration patterns' },
    ],
    solutions: [
      {
        title: 'API Development',
        useCase: 'Data exposure and service integration',
        description: 'Design and build RESTful and GraphQL APIs that expose your data and capabilities securely to internal teams and external partners.',
      },
      {
        title: 'System Integration',
        useCase: 'ERP, CRM, and SaaS connectivity',
        description: 'Connect disparate systems—legacy and modern—to enable data flow and process automation across your organization.',
      },
      {
        title: 'Event-Driven Architecture',
        useCase: 'Real-time system synchronization',
        description: 'Implement event-driven patterns that keep systems synchronized in real-time without tight coupling.',
      },
      {
        title: 'API Management',
        useCase: 'Gateway, security, and lifecycle management',
        description: 'Set up API gateways, implement security policies, manage versions, and monitor usage across your API portfolio.',
      },
    ],
    methodology: {
      intro: 'We approach integration strategically, building sustainable solutions rather than point-to-point spaghetti.',
      steps: [
        {
          title: 'Integration Assessment',
          description: 'We map your current systems, data flows, and integration pain points to identify opportunities.',
          duration: '1-2 weeks',
        },
        {
          title: 'Architecture Design',
          description: 'We design an integration architecture that balances current needs with future flexibility.',
          duration: '1-2 weeks',
        },
        {
          title: 'API Design',
          description: 'We design APIs using industry best practices for consistency, usability, and evolvability.',
          duration: '1-2 weeks',
        },
        {
          title: 'Implementation',
          description: 'We build integrations incrementally, prioritizing high-value connections first.',
          duration: '4-8 weeks',
        },
        {
          title: 'Documentation & Governance',
          description: 'We document APIs, establish governance processes, and set up developer portals.',
          duration: '2-3 weeks',
        },
      ],
    },
    differentiators: [
      {
        title: 'API-First Thinking',
        description: 'We design APIs as products, not afterthoughts—with developer experience and evolvability in mind.',
      },
      {
        title: 'Pattern Library',
        description: 'We bring proven integration patterns for common scenarios, reducing risk and accelerating delivery.',
      },
      {
        title: 'Future-Proof Design',
        description: 'We build integrations that accommodate change—new systems, evolving requirements, growing scale.',
      },
    ],
    cta: {
      headline: 'Ready to connect your systems and unlock your data?',
      description: 'Let\'s build integrations that enable your ambitions.',
    },
    relatedServices: ['ai-agents', 'data-infrastructure', 'internal-tools'],
  },
  {
    slug: 'monitoring',
    title: 'Monitoring & Observability',
    category: 'operate',
    hero: {
      title: 'Monitoring & Observability',
      subtitle: 'See Everything. Fix Issues Before They Impact Users',
    },
    valueProp: {
      headline: 'Know what\'s happening. Act before problems escalate.',
      description: 'We implement comprehensive observability solutions that give you visibility into system health, model performance, and user experience. From metrics to traces to logs, we help you understand and optimize your systems.',
    },
    stats: [
      { value: '70%', description: 'of issues detected before user impact with proper monitoring' },
      { value: '5x', description: 'faster incident resolution with good observability' },
      { value: '90%', description: 'reduction in blind spots with comprehensive coverage' },
      { value: '99.9%', description: 'uptime achievable with proactive monitoring' },
    ],
    solutions: [
      {
        title: 'Infrastructure Monitoring',
        useCase: 'System health and resource tracking',
        description: 'Monitor servers, containers, databases, and cloud resources with comprehensive metrics, dashboards, and alerts.',
      },
      {
        title: 'Application Performance',
        useCase: 'Latency, errors, and throughput tracking',
        description: 'Instrument applications to track performance metrics, identify bottlenecks, and ensure optimal user experience.',
      },
      {
        title: 'ML Model Monitoring',
        useCase: 'Drift detection and performance tracking',
        description: 'Monitor model predictions, detect data drift, track accuracy over time, and alert on degradation.',
      },
      {
        title: 'Distributed Tracing',
        useCase: 'Request flow and dependency analysis',
        description: 'Trace requests across services to understand dependencies, identify slow paths, and debug complex issues.',
      },
    ],
    methodology: {
      intro: 'We implement observability incrementally, starting with high-impact visibility and expanding coverage over time.',
      steps: [
        {
          title: 'Current State Assessment',
          description: 'We evaluate existing monitoring, identify gaps, and prioritize improvements based on risk and value.',
          duration: '1 week',
        },
        {
          title: 'Instrumentation',
          description: 'We add metrics, logs, and traces to applications and infrastructure using appropriate tools.',
          duration: '2-4 weeks',
        },
        {
          title: 'Dashboard Creation',
          description: 'We build dashboards that provide actionable visibility for operators and stakeholders.',
          duration: '1-2 weeks',
        },
        {
          title: 'Alert Configuration',
          description: 'We set up intelligent alerts that notify the right people about real issues, minimizing noise.',
          duration: '1-2 weeks',
        },
        {
          title: 'Runbook Development',
          description: 'We create runbooks that help teams respond effectively to common alert scenarios.',
          duration: '1-2 weeks',
        },
      ],
    },
    differentiators: [
      {
        title: 'Signal Over Noise',
        description: 'We design alerting that surfaces real problems while minimizing alert fatigue.',
      },
      {
        title: 'Business Context',
        description: 'We connect technical metrics to business outcomes, helping you understand real impact.',
      },
      {
        title: 'AI-Specific Expertise',
        description: 'We understand the unique monitoring needs of ML systems: drift, bias, and performance degradation.',
      },
    ],
    cta: {
      headline: 'Ready to gain visibility into your systems?',
      description: 'Let\'s build observability that enables confident operations.',
    },
    relatedServices: ['mlops', 'managed-services', 'platform-engineering'],
  },
  {
    slug: 'managed-services',
    title: 'Managed Services',
    category: 'operate',
    hero: {
      title: 'Managed Services',
      subtitle: 'Focus On Your Business. We\'ll Handle The Operations',
    },
    valueProp: {
      headline: 'Expert operations, without the overhead.',
      description: 'We take on the day-to-day operations of your AI and data systems, providing 24/7 monitoring, incident response, and continuous optimization. Your team focuses on innovation while we ensure reliability.',
    },
    stats: [
      { value: '24/7', description: 'monitoring and incident response coverage' },
      { value: '99.9%', description: 'SLA uptime for managed systems' },
      { value: '60%', description: 'reduction in operational burden for your team' },
      { value: '4hr', description: 'average response time for critical issues' },
    ],
    solutions: [
      {
        title: 'Data Platform Operations',
        useCase: 'Pipeline monitoring and maintenance',
        description: 'We manage your data pipelines, warehouses, and lakes—handling failures, optimizing performance, and keeping data flowing.',
      },
      {
        title: 'ML System Operations',
        useCase: 'Model monitoring and retraining',
        description: 'We operate your ML infrastructure, monitoring model performance, triggering retraining, and ensuring predictions stay accurate.',
      },
      {
        title: 'Infrastructure Management',
        useCase: 'Cloud resource optimization',
        description: 'We manage your cloud infrastructure—scaling resources, patching systems, and optimizing costs.',
      },
      {
        title: 'Incident Response',
        useCase: '24/7 on-call support',
        description: 'We provide round-the-clock incident response, resolving issues quickly and conducting thorough post-mortems.',
      },
    ],
    methodology: {
      intro: 'We transition operations smoothly, ensuring continuity while improving reliability over time.',
      steps: [
        {
          title: 'Knowledge Transfer',
          description: 'We learn your systems, processes, and context through documentation review and shadowing.',
          duration: '2-4 weeks',
        },
        {
          title: 'Operational Setup',
          description: 'We set up monitoring, alerting, and runbooks to enable effective operations.',
          duration: '2-3 weeks',
        },
        {
          title: 'Gradual Transition',
          description: 'We take on operational responsibility gradually, starting with lower-risk systems.',
          duration: '4-8 weeks',
        },
        {
          title: 'Full Operations',
          description: 'We assume full operational responsibility with established SLAs and escalation paths.',
          duration: 'Ongoing',
        },
        {
          title: 'Continuous Improvement',
          description: 'We continuously improve reliability, efficiency, and cost-effectiveness of managed systems.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'AI/ML Expertise',
        description: 'We understand the unique operational challenges of AI systems—not just generic infrastructure.',
      },
      {
        title: 'Proactive Approach',
        description: 'We don\'t just react to incidents—we proactively identify and address issues before they impact users.',
      },
      {
        title: 'Knowledge Sharing',
        description: 'We document everything and share knowledge, so you\'re never locked in or left in the dark.',
      },
    ],
    cta: {
      headline: 'Ready to offload your operational burden?',
      description: 'Let\'s discuss how managed services can free your team.',
    },
    relatedServices: ['monitoring', 'support', 'mlops'],
  },
  {
    slug: 'support',
    title: 'Support & Training',
    category: 'operate',
    hero: {
      title: 'Support & Training',
      subtitle: 'Empower Your Team With Knowledge And Confidence',
    },
    valueProp: {
      headline: 'Your success is our success.',
      description: 'We provide ongoing support, training, and knowledge transfer to ensure your team can effectively use, maintain, and evolve the solutions we build together. From workshops to documentation to on-call support, we\'re here to help.',
    },
    stats: [
      { value: '95%', description: 'support ticket resolution within SLA' },
      { value: '4hr', description: 'average response time for support requests' },
      { value: '80%', description: 'of teams self-sufficient after training program' },
      { value: '100%', description: 'documentation coverage for delivered solutions' },
    ],
    solutions: [
      {
        title: 'Technical Support',
        useCase: 'Issue resolution and guidance',
        description: 'Get expert help when you need it—troubleshooting issues, answering questions, and providing guidance on best practices.',
      },
      {
        title: 'Training Programs',
        useCase: 'Team skill development',
        description: 'Structured training programs that build your team\'s capabilities in AI, data engineering, and platform technologies.',
      },
      {
        title: 'Documentation',
        useCase: 'Knowledge preservation',
        description: 'Comprehensive documentation that captures architecture decisions, operational procedures, and troubleshooting guides.',
      },
      {
        title: 'Office Hours',
        useCase: 'Ongoing consultation',
        description: 'Regular office hours where your team can ask questions, discuss challenges, and get guidance from our experts.',
      },
    ],
    methodology: {
      intro: 'We design support and training programs that build lasting capability in your organization.',
      steps: [
        {
          title: 'Needs Assessment',
          description: 'We evaluate your team\'s current skills and identify gaps relative to the solutions we\'ve delivered.',
          duration: '1 week',
        },
        {
          title: 'Training Design',
          description: 'We design a training program tailored to your team\'s needs, roles, and learning preferences.',
          duration: '1-2 weeks',
        },
        {
          title: 'Training Delivery',
          description: 'We deliver hands-on training through workshops, pair programming, and guided exercises.',
          duration: '2-4 weeks',
        },
        {
          title: 'Documentation Handoff',
          description: 'We provide comprehensive documentation and ensure your team knows how to find and use it.',
          duration: '1 week',
        },
        {
          title: 'Ongoing Support',
          description: 'We provide continued support through tickets, office hours, and escalation paths.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Practical Focus',
        description: 'Our training is hands-on and directly relevant to the systems you\'re working with—not generic theory.',
      },
      {
        title: 'Multi-Modal Learning',
        description: 'We use workshops, documentation, videos, and pair programming to accommodate different learning styles.',
      },
      {
        title: 'Long-Term Partnership',
        description: 'We\'re invested in your team\'s success and available for ongoing questions and guidance.',
      },
    ],
    cta: {
      headline: 'Ready to empower your team?',
      description: 'Let\'s discuss how we can support your success.',
    },
    relatedServices: ['managed-services', 'continuous-improvement', 'monitoring'],
  },
  {
    slug: 'continuous-improvement',
    title: 'Continuous Improvement',
    category: 'operate',
    hero: {
      title: 'Continuous Improvement',
      subtitle: 'Evolve Your AI Solutions With Changing Business Needs',
    },
    valueProp: {
      headline: 'Your AI solutions should get better over time.',
      description: 'We help you continuously improve your AI and data solutions based on new data, user feedback, and evolving business requirements. Through regular reviews, experimentation, and optimization, we ensure your investments keep delivering value.',
    },
    stats: [
      { value: '20%', description: 'average annual improvement in model performance' },
      { value: '30%', description: 'cost reduction through continuous optimization' },
      { value: '4x', description: 'faster iteration with established feedback loops' },
      { value: '90%', description: 'of insights come from post-deployment data' },
    ],
    solutions: [
      {
        title: 'Model Improvement',
        useCase: 'Accuracy and performance enhancement',
        description: 'Continuously improve model accuracy through retraining, feature engineering, and architecture refinement based on production data.',
      },
      {
        title: 'A/B Testing',
        useCase: 'Data-driven decision making',
        description: 'Run controlled experiments to validate improvements before full rollout, ensuring changes actually deliver value.',
      },
      {
        title: 'Performance Optimization',
        useCase: 'Speed and cost improvements',
        description: 'Optimize system performance—faster queries, lower latency, reduced resource consumption—without sacrificing quality.',
      },
      {
        title: 'Feature Enhancement',
        useCase: 'New capabilities and use cases',
        description: 'Extend your solutions with new features and use cases as business needs evolve and new opportunities emerge.',
      },
    ],
    methodology: {
      intro: 'We establish a continuous improvement rhythm that delivers steady progress without disruption.',
      steps: [
        {
          title: 'Performance Review',
          description: 'We regularly review system performance, user feedback, and business metrics to identify improvement opportunities.',
          duration: 'Monthly',
        },
        {
          title: 'Opportunity Prioritization',
          description: 'We prioritize improvements based on potential impact, effort required, and alignment with business goals.',
          duration: 'Quarterly',
        },
        {
          title: 'Experimentation',
          description: 'We test improvements through controlled experiments before committing to full implementation.',
          duration: 'As needed',
        },
        {
          title: 'Implementation',
          description: 'We implement validated improvements with proper testing and gradual rollout.',
          duration: 'As needed',
        },
        {
          title: 'Impact Measurement',
          description: 'We measure the actual impact of changes and feed learnings back into future planning.',
          duration: 'Ongoing',
        },
      ],
    },
    differentiators: [
      {
        title: 'Data-Driven Decisions',
        description: 'Every improvement is validated with data, not just intuition or best practice arguments.',
      },
      {
        title: 'Business Alignment',
        description: 'We tie improvements to business outcomes, ensuring optimization efforts deliver real value.',
      },
      {
        title: 'Sustainable Pace',
        description: 'We balance improvement velocity with system stability—no breaking changes for marginal gains.',
      },
    ],
    cta: {
      headline: 'Ready to keep improving your AI solutions?',
      description: 'Let\'s establish a continuous improvement program.',
    },
    relatedServices: ['machine-learning', 'monitoring', 'support'],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}

export function getRelatedServices(slugs: string[]): Service[] {
  return slugs.map(slug => getServiceBySlug(slug)).filter((s): s is Service => s !== undefined)
}
