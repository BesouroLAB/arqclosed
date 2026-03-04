"use client"

import React from "react"
import { Editor, Frame, Element } from "@craftjs/core"
import { Container } from "@/components/builder/Container"
import { AwarenessNode } from "@/components/builder/nodes/AwarenessNode"
import { AuthorityNode } from "@/components/builder/nodes/AuthorityNode"
import { ScopeNode } from "@/components/builder/nodes/ScopeNode"
import { InvestmentNode } from "@/components/builder/nodes/InvestmentNode"
import { GuaranteeNode } from "@/components/builder/nodes/GuaranteeNode"
import { ClosingNode } from "@/components/builder/nodes/ClosingNode"
import { ImageNode } from "@/components/builder/nodes/ImageNode"
import { VideoNode } from "@/components/builder/nodes/VideoNode"
import { TimelineNode } from "@/components/builder/nodes/TimelineNode"
import { MethodologyNode } from "@/components/builder/nodes/MethodologyNode"
import { BrandingNode } from "@/components/builder/nodes/BrandingNode"
import { StickyFooterMenuNode } from "@/components/builder/nodes/StickyFooterMenuNode"
import { TextNode } from "@/components/builder/nodes/TextNode"
import { DividerNode } from "@/components/builder/nodes/DividerNode"
import { TestimonialNode } from "@/components/builder/nodes/TestimonialNode"

const StateLoader = ({ state }: { state: string }) => {
    const editorActions = (window as any).__craftEditorActions

    React.useEffect(() => {
        // Small delay to ensure editor is mounted
        const timer = setTimeout(() => {
            try {
                const event = new CustomEvent("craft-load-state", { detail: state })
                window.dispatchEvent(event)
            } catch (e) {
                console.error("Failed to load proposal state:", e)
            }
        }, 100)
        return () => clearTimeout(timer)
    }, [state])

    return null
}

const InnerLoader = ({ state }: { state: string }) => {
    const { useEditor } = require("@craftjs/core")
    const { actions } = useEditor()

    React.useEffect(() => {
        if (state) {
            try {
                actions.deserialize(state)
            } catch (e) {
                console.error("Failed to deserialize:", e)
            }
        }
    }, [state, actions])

    return null
}

export default function ProposalViewer({
    proposal,
    builderState,
}: {
    proposal: any
    builderState: string
}) {
    return (
        <div className="min-h-screen bg-white">
            <Editor
                enabled={false}
                resolver={{
                    Container,
                    AwarenessNode,
                    AuthorityNode,
                    ScopeNode,
                    InvestmentNode,
                    GuaranteeNode,
                    ClosingNode,
                    ImageNode,
                    VideoNode,
                    TimelineNode,
                    MethodologyNode,
                    BrandingNode,
                    StickyFooterMenuNode,
                    TextNode,
                    DividerNode,
                    TestimonialNode,
                }}
            >
                <InnerLoader state={builderState} />
                <div className="max-w-[1200px] mx-auto">
                    <Frame>
                        <Element is={Container} canvas />
                    </Frame>
                </div>
            </Editor>
        </div>
    )
}
