const { LegalAISystem } = require('../../../lib/system');

let systemInstance = null;

function getSystemInstance() {
  if (!systemInstance) {
    systemInstance = new LegalAISystem({
      enableMemory: true,
      enableVectorStore: false,
    });
  }
  return systemInstance;
}

export async function GET() {
  try {
    const system = getSystemInstance();
    const info = system.getSystemInfo();

    return Response.json(info);
  } catch (error) {
    console.error('System info error:', error);
    return Response.json(
      { error: error.message || 'Failed to get system info' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
