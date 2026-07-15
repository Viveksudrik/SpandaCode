import type { RefObject } from "react";
import { TextAttributes , type ScrollBoxRenderable} from "@opentui/core";
import { getFilteredCommands } from "./filter-commands";
import { COMMANDS } from "./commands";

const MAX_VISIBLE_COMMANDS = 7;

//Align all command names in fixed-width column so their description
//starts at the same horizontal postion fro clean tabular look.
//The width adjust to accomaodate longest command name

const COMMAND_COL_WIDTH = Math.max(...COMMANDS.map((cmd) => cmd.name.length)) + 4;

type CommandMenuProps = {
    query: string;
    selectedIndex: number;
    scrollRef: RefObject<ScrollBoxRenderable | null>;
    onSelect: (cmd: string) => void;
    onHighlight?: (index: number) => void;
    onExit: () => void;
}

export function CommandMenu({ query, selectedIndex, scrollRef, onSelect, onHighlight, onExit }: CommandMenuProps) {
    const filtered = getFilteredCommands(query);
    const visibleHeight = Math.min(filtered.length, MAX_VISIBLE_COMMANDS);

    if(filtered.length === 0){
        return(
            <box paddingX={1}>
                <text attributes={TextAttributes.DIM}>
                    No commands match
                </text>
            </box>
        )
    }

    return(
        <scrollbox ref={scrollRef} height={visibleHeight}>
            {filtered.map((cmd, i) => {
                const isSelected = i === selectedIndex;

                return(
                    <box
                       key = {cmd.value}
                       flexDirection="row"
                       paddingX={1}
                       height={1}
                       overflow="hidden"
                       backgroundColor={isSelected ? "#005599" : undefined}
                       onMouseMove = {() => onHighlight?.(i)}
                       onMouseDown = {() => onSelect(cmd.value)}
                    >
                        <box width={COMMAND_COL_WIDTH} flexShrink={0}>
                            <text selectable={false} fg={isSelected ? "black" : "white"}>
                                /{cmd.name}
                            </text>
                        </box>
                        <box flexGrow={1} flexShrink={1} overflow="hidden">
                            <text selectable={false} fg={isSelected ? "black" : "gray"}>
                                {cmd.description}
                            </text>
                        </box>
                    </box>
                )
            })}
        </scrollbox>
    )
}