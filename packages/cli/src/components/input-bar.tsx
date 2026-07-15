import { useRef, useCallback, useEffect } from "react";
import { useRenderer } from "@opentui/react";
import type { KeyBinding } from "@opentui/core";
import { CommandMenu } from "./command-menu";
import { useCommandMenu } from "./command-menu/use-command-menu";
import type { Command } from "./command-menu/types";
import { getFilteredCommands } from "./command-menu/filter-commands";
import { StatusBar } from "./status-bar";


type Props = {
    onSubmit: (text: string) => void;
    disabled?: boolean;
};

export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
    {name: "return", action: "submit"},
    {name: "enter", action: "submit"},
    // Newline triggers (including Alt+Enter and Ctrl+Enter as terminal fallbacks)
    {name: "return", shift: true, action: "newline"},
    {name: "enter", shift: true, action: "newline"},
    {name: "return", meta: true, action: "newline"}, // Option/Alt + Enter on macOS
    {name: "enter", meta: true, action: "newline"},
    {name: "linefeed", action: "newline"},           // Ctrl + Enter (often maps to linefeed)
]

export function InputBar({ onSubmit, disabled }: Props) {
    const textareaRef = useRef<any>(null);
    const onSubmitRef = useRef<() => void>(() => {});
    const renderer = useRenderer();

    const {
        selectedIndex,
        showCommandMenu,
        commandQuery,
        scrollRef,
        handleContentChange: updateCommandMenuContent,
        resolveCommand,
        setSelectedIndex,
    } = useCommandMenu();

    const handleContentChange = useCallback(() => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        updateCommandMenuContent(textarea.plainText);
    }, [updateCommandMenuContent]);

    const handleSubmit = useCallback(() => {
        if (disabled) return;

        const textarea = textareaRef.current;
        if (!textarea) return;

        const text = textarea.plainText.trim();
        if (text.length === 0) return;

        onSubmit(text);
        textarea.setText("");
    }, [disabled, onSubmit]);

    const handleCommand = useCallback((command: Command | undefined) => {
        const textarea = textareaRef.current;
        if (!textarea || !command) return;

        textarea.setText("");
        if (command.action) {
            command.action({
                exit: () => renderer.destroy(),
            });
        } else {
            textarea.insertText(command.value + " ");
        }
    }, [renderer]);

    // Execute a command picked from the CommandMenu by click
    // onSelect fires with the command's value string (e.g. "/exit")
    const handleCommandSelect = useCallback((cmdValue: string) => {
        const filtered = getFilteredCommands(commandQuery);
        const index = filtered.findIndex((cmd) => cmd.value === cmdValue);
        if (index === -1) return;

        const command = resolveCommand(index);
        handleCommand(command);
    }, [commandQuery, resolveCommand, handleCommand]);

    // Wire up textarea submit handler once so it always reads latest state.
    useEffect(() => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        textarea.onSubmit = () => {
            onSubmitRef.current();
        };
    }, []);

    onSubmitRef.current = () => {
        if (disabled) return;

        if (showCommandMenu) {
            const command = resolveCommand(selectedIndex);
            handleCommand(command);
            return;
        }
        handleSubmit();
    };


    return (
        <box width="100%" alignItems="center">
            <box
                width="100%"
                border={["left"]}
                borderColor="#8B5CF6"
                borderStyle="heavy"
            >
                {showCommandMenu && (
                    <CommandMenu
                        query={commandQuery}
                        selectedIndex={selectedIndex}
                        scrollRef={scrollRef}
                        onSelect={handleCommandSelect}
                        onHighlight={setSelectedIndex}
                        onExit={() => updateCommandMenuContent("")}
                    />
                )}
                <box
                    position="relative"
                    justifyContent="center"
                    paddingX={2}
                    paddingY={1}
                    backgroundColor="#18181B"
                    width="100%"
                    gap={1}
                >
                    <textarea
                    ref={textareaRef}
                    width="100%"
                    height="auto"
                    minHeight={1}
                    maxHeight={10}
                    focused={!disabled}
                    keyBindings={TEXTAREA_KEY_BINDINGS}
                    onContentChange={handleContentChange}
                    placeholder={`Ask anything..."Fix a bug in the Database"`}
                    />
                    <StatusBar />
                </box>
             </box>
        </box>
    );
}