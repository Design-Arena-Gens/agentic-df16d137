const { LegalAISystem } = require('../../../lib/system');

let systemInstance = null;

function getSystemInstance() {
  if (!systemInstance) {
    systemInstance = new LegalAISystem({
      enableMemory: true,
      enableVectorStore: false, // Disable for serverless
    });
  }
  return systemInstance;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { query, sessionId, workflow } = body;

    if (!query) {
      return Response.json(
        { error: 'Query is required' },
        { status: 400 }
      );
    }

    const system = getSystemInstance();

    let result;
    if (workflow && workflow !== 'auto') {
      // Execute specific workflow
      result = await system.executeWorkflow(workflow, { input: query }, sessionId);
    } else {
      // Auto-detect and process
      result = await system.processQuery(query, sessionId);
    }

    return Response.json(result);
  } catch (error) {
    console.error('Process error:', error);
    return Response.json(
      { error: error.message || 'Failed to process query' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
