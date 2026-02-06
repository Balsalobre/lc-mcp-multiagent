import { createAgent } from 'langchain'
import { tool } from '@langchain/core/tools'
import { ChatOpenAI } from '@langchain/openai'
import { airbnbTools } from './mcp'
import { z } from 'zod'

const model = new ChatOpenAI({
  model: 'arcee-ai/trinity-large-preview:free',
  temperature: 0.2,
  apiKey: process.env.OPENROUTER_API_KEY,
  configuration: {
    baseURL: 'https://openrouter.ai/api/v1',
  },
})

const AIRBNB_AGENT_PROMPT = `
You are an Airbnb property search specialist.
Your job is to search for available properties on Airbnb 
based on the location provided.
Use the airbnb search tools to find suitable properties 
and provide detailed information about them.
`.trim()

const subAgent = createAgent({
  model,
  systemPrompt: AIRBNB_AGENT_PROMPT,
  tools: airbnbTools,
})

export const callSubAgent = tool(
  async ({ location, checkin, checkout, adults }) => {
    const res = await subAgent.invoke({
      messages: [
        {
          role: 'human',
          content: `
            Search for available properties on Airbnb in ${location}.
            Check-in date: ${checkin}
            Check-out date: ${checkout}
            Number of adults: ${adults}
          `.trim(),
        },
      ],
    })
    const lastMessage = res.messages.at(-1)
    return typeof lastMessage?.content === 'string'
      ? lastMessage.content
      : JSON.stringify(lastMessage?.content)
  },
  {
    name: 'airbnb_search_agent',
    description: 'An agent that searches for available Airbnb properties.',
    schema: z.object({
      location: z
        .string()
        .describe('The location to search for properties in.'),
      checkin: z.string().describe('The check-in date (format: DD-MM-YYYY)'),
      checkout: z.string().describe('The check-out date (format: DD-MM-YYYY)'),
      adults: z.number().describe('The number of adults.').default(1),
    }),
  }
)
