"use client"

import { Element, Frame } from "@craftjs/core"
import { Container } from "./Container"
import { AwarenessNode } from "./nodes/AwarenessNode"

export const MainCanvas = () => {
    return (
        <div className="flex-1 overflow-y-auto bg-[#F8F8F8] h-full custom-scrollbar">
            <Frame>
                <Element is={Container} canvas>
                    {/* Default state: only the Hero section */}
                    <AwarenessNode
                        projectTitle=""
                        clientName=""
                    />
                </Element>
            </Frame>
        </div>
    )
}
