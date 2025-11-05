# Legal AI Agent System

A production-quality, modular Legal AI system built with LangChain, LangGraph, and Next.js. This system demonstrates advanced multi-agent orchestration, real-world safety/ethics measures, and end-to-end testable workflows.

## 🏗️ Architecture

### Multi-Agent System

The system consists of an **Orchestrator Agent** that coordinates six specialized sub-agents:

1. **Legal Researcher** - Researches case law, statutes, and legal precedents
2. **Contract Analyzer** - Reviews contracts, identifies risks, and assesses terms
3. **Clause Generator** - Drafts contract clauses and legal language
4. **Compliance Checker** - Verifies regulatory compliance (GDPR, HIPAA, etc.)
5. **Case Summarizer** - Summarizes legal cases and documents
6. **User Interviewer** - Conducts structured legal intake interviews

### Core Components

- **Orchestrator**: Routes requests to appropriate agents and manages workflows
- **Conversation Memory**: Tracks session history and context
- **Document Loader**: Processes various document formats (TXT, JSON, PDF)
- **Vector Store**: Enables semantic search over legal documents
- **Workflow Graph**: Orchestrates complex multi-agent workflows using LangGraph

### Technology Stack

- **Frontend**: Next.js 15, React 19
- **AI/ML**: LangChain, LangGraph, OpenAI GPT-4
- **Embeddings**: OpenAI Embeddings
- **Vector Store**: FAISS (in-memory)
- **Document Processing**: pdf-parse

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

### Environment Variables

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## 📚 System Capabilities

### Workflows

1. **Contract Review Workflow**
   - Contract analysis
   - Risk identification
   - Compliance checking
   - Executive summary generation

2. **Legal Research Workflow**
   - User intent analysis
   - Case law research
   - Precedent finding
   - Comprehensive reporting

3. **Clause Drafting Workflow**
   - Requirement gathering
   - Clause generation
   - Compliance verification
   - Final review

### Key Features

- ✅ Multi-agent orchestration with LangGraph
- ✅ Conversation memory and session management
- ✅ Document processing (TXT, JSON, PDF)
- ✅ Vector-based semantic search
- ✅ Modular, extensible architecture
- ✅ Production-ready error handling
- ✅ Ethics and safety measures built-in

## 🛡️ Ethics & Safety

The system implements several safety measures:

1. **Disclaimer System**: All outputs include clear disclaimers that this is not legal advice
2. **Professional Referral**: Recommends consulting licensed attorneys for important matters
3. **Confidentiality Awareness**: Maintains data protection and privacy considerations
4. **Bias Detection**: Flags potentially problematic or one-sided terms
5. **Compliance Focus**: Emphasizes regulatory compliance and best practices

## 📖 Usage Examples

### Basic Query Processing

```javascript
const { LegalAISystem } = require('./lib/system');

const system = new LegalAISystem();
await system.initialize();

const result = await system.processQuery(
  "What are the key risks in a non-compete clause?",
  "session_123"
);
```

### Execute Specific Workflow

```javascript
const result = await system.executeWorkflow(
  'contractReview',
  { input: contractText },
  'session_123'
);
```

### Document Processing

```javascript
const doc = await system.processDocument(documentContent, 'pdf');
```

## 🏛️ Project Structure

```
├── lib/
│   ├── agents/
│   │   ├── base.js                 # Base agent class
│   │   ├── orchestrator.js         # Main orchestrator
│   │   ├── legalResearcher.js      # Legal research agent
│   │   ├── contractAnalyzer.js     # Contract analysis agent
│   │   ├── clauseGenerator.js      # Clause generation agent
│   │   ├── complianceChecker.js    # Compliance checking agent
│   │   ├── caseSummarizer.js       # Case summarization agent
│   │   └── userInterviewer.js      # User interview agent
│   ├── memory/
│   │   └── conversationMemory.js   # Session memory management
│   ├── tools/
│   │   ├── documentLoader.js       # Document processing
│   │   └── vectorStore.js          # Vector embeddings
│   ├── graph/
│   │   └── workflowGraph.js        # LangGraph workflows
│   └── system.js                   # Main system coordinator
├── app/
│   ├── api/
│   │   ├── process/route.js        # Query processing API
│   │   └── system-info/route.js    # System info API
│   ├── page.js                     # Main UI
│   ├── page.module.css             # Styles
│   └── layout.js                   # Layout
├── package.json
├── next.config.js
└── README.md
```

## 🧪 Testing Workflow

Test the system with these sample queries:

1. **Contract Analysis**: "Review this employment contract for potential issues: [paste contract]"
2. **Legal Research**: "What are the legal precedents for breach of non-disclosure agreements in California?"
3. **Compliance Check**: "Does this privacy policy comply with GDPR requirements?"
4. **Clause Generation**: "Generate a limitation of liability clause for a SaaS agreement"

## ⚠️ Important Disclaimers

- This system provides legal information for educational purposes only
- It does NOT constitute legal advice
- Always consult with a licensed attorney for legal matters
- Not a replacement for professional legal counsel
- Use at your own risk

## 📄 License

ISC

## 🔗 Resources

- [LangChain Documentation](https://js.langchain.com/)
- [LangGraph Documentation](https://langchain-ai.github.io/langgraphjs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)