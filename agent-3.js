import 'dotenv/config';
import { AgentFactory } from './AgentFactory.js';

async function main() {
  const factory = new AgentFactory();

  try {
    const agentConfigs = factory.loadConfig('agent-3.json');

    const agents = factory.createAgents(agentConfigs);
    
    const helloWorldAgent = agents.helloWorldAgent;
    
    if (helloWorldAgent) {
      console.log(`Running ${helloWorldAgent.name}...`);
      const agentResponse = await helloWorldAgent.run("hi");
      console.log('Agent Response:', agentResponse);
    } else {
      console.error("Error: 'helloWorldAgent' not found in the loaded configurations.");
    }
  } catch (error) {
    console.error('Error during agent creation or configuration loading:', error);
  }
}

main();