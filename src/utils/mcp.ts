import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { StructuredTool } from "@langchain/core/tools";

// https://mcpservers.org/ web to search for mcp servers
const mcpClient = new MultiServerMCPClient({
    airbnb: {
        transport: "stdio",
        command: "bunx",
        args: [
            "-y",
            "@openbnb/mcp-server-airbnb",
            "--ignore-robots-txt",
        ],
    }
})


export const airbnbTools = (await mcpClient.getTools()) as (StructuredTool & {
    name: "airbnb_search" | "airbnb_listing_details";
})[];
