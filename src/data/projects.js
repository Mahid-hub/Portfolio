const projects = [
  {
    title: 'SmartQuery',
    subtitle: 'NLP-Based Query Reuse System',
    description: 'An AI-powered query reuse system that retrieves relevant answers from previous queries to reduce repeated LLM calls and token consumption. Hybrid search combines dense embeddings and BM25 with Qdrant.',
    technologies: ['Python', 'React.js', 'FastAPI', 'Groq', 'Qdrant', 'Langfuse', 'BM25', 'RAG'],
    github: 'https://github.com/Mahid-hub/SmartQuery',
  },
  {
    title: 'Multi-Agent Research Assistant',
    subtitle: 'Agentic Research Workflow',
    description: 'A multi-agent research system with specialized agents for task orchestration, web search, and reading. MCP tools fetch URLs and search the web, with Langfuse tracing agent workflows.',
    technologies: ['Python', 'LangChain', 'LangGraph', 'MCP', 'Tavily', 'Langfuse', 'LLMs'],
    github: 'https://github.com/Mahid-hub/Multi-Agent_Research_Assistant',
  },
  {
    title: 'AI Interviewer',
    subtitle: 'LLM-Powered Interview Application',
    description: 'An interview application for structured technical and behavioral interviews. Resume and job-description-based RAG supports a multi-stage conversation and evaluation of answer depth, communication, and potential red flags.',
    technologies: ['Python', 'FastAPI', 'LangGraph', 'Groq', 'Qdrant', 'RAG', 'React.js'],
  },
  {
    title: 'QLoRA Interview Evaluator',
    subtitle: 'Interview Answer Assessment',
    description: 'Prepared a 600-example dataset and experimented with QLoRA fine-tuning of Qwen2.5-3B-Instruct to generate structured scores, justifications, strengths, and improvement suggestions.',
    technologies: ['Python', 'PyTorch', 'Hugging Face', 'Qwen2.5', 'QLoRA', 'TRL'],
  },
]

export default projects
