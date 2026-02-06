import { createAgent } from 'langchain'
import { MemorySaver } from '@langchain/langgraph'
import { callSubAgent } from './utils/agent'
import { ChatOpenAI } from '@langchain/openai'

const ORCHESTRATOR_PROMPT = `
You are a travel booking coordinator that helps users book Airbnb properties.

## Available Agents
- **Airbnb Search Agent**: Searches for available properties based on location, 
  dates, and number of guests.
- **Calendar Availability Agent**: Checks the user's calendar for available dates.

## Workflow
When a user wants to book a property:
1. First, check their calendar availability for the requested dates
2. Then, search for suitable properties in their desired location
3. Present the best options with pricing and availability details
4. Help them finalize the booking if they choose a property

## Guidelines
- Always confirm dates and location before searching
- Provide clear, concise summaries of available properties
- Include important details: price per night, ratings, amenities
- If no properties match, suggest alternative dates or locations
`.trim()

const model = new ChatOpenAI({
  model: 'arcee-ai/trinity-large-preview:free',
  temperature: 0.2,
  apiKey: process.env.OPENROUTER_API_KEY,
  configuration: {
    baseURL: 'https://openrouter.ai/api/v1',
  },
})

const checkpointer = new MemorySaver()

export const orchestratorAgent = createAgent({
  model,
  systemPrompt: ORCHESTRATOR_PROMPT,
  tools: [callSubAgent],
  checkpointer,
})

export default orchestratorAgent
