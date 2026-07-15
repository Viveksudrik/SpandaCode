import type { Command } from "./types";
import { COMMANDS } from "./commands";

export const getFilteredCommands = (query: string): Command[] => {
    if (!query) {
        return COMMANDS;
    }

    const lowerQuery = query.toLowerCase().trimStart(); // Remove leading spaces
    
    return COMMANDS.filter((cmd) => cmd.value.startsWith(lowerQuery));
};