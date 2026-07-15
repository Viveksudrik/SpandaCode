import type { Command } from "./types";

export const COMMANDS: Command[] = [
    {
        name: "new",
        description: "Start a new conversation",
        value: "/new",
    },
    {
        name: "clear",
        description: "Clear conversation history",
        value: "/clear",
    },
    {
        name: "help",
        description: "Show available commands and usage",
        value: "/help",
    },
    {
        name: "usage",
        description: "Show token usage and cost for this session",
        value: "/usage",
    },
    {
        name: "upgrade",
        description: "Check for updates and upgrade to latest version",
        value: "/upgrade",
    },
    {
        name: "logout",
        description: "Sign out of your account",
        value: "/logout",
    },
    {
        name: "login",
        description: "Sign in to your account",
        value: "/login",
    },
    {
        name: "config",
        description: "Open configuration settings",
        value: "/config",
    },
    {
        name: "compact",
        description: "Summarize and compact the conversation context",
        value: "/compact",
    },
    {
        name: "model",
        description: "Switch the active AI model",
        value: "/model",
    },
    {
        name: "bug",
        description: "Report a bug or issue",
        value: "/bug",
    },
    {
        name: "init",
        description: "Initialize project configuration",
        value: "/init",
    },
    {
        name: "exit",
        description: "Quit the application",
        value: "/exit",
        action: (ctx) => {
            ctx.exit();
        },
    },
];