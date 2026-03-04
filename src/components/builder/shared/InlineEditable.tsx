"use client"

import React, { useRef, useState, useCallback, useEffect } from "react"
import { useNode } from "@craftjs/core"

interface InlineEditableProps {
    /** The prop name in Craft.js to update (e.g. "projectTitle") */
    propKey: string
    /** Current value to display */
    value: string
    /** Placeholder when empty */
    placeholder?: string
    /** HTML tag to render */
    as?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
    /** Additional className */
    className?: string
    /** Additional inline style */
    style?: React.CSSProperties
    /** Whether this node is currently selected in the editor */
    isSelected?: boolean
}

export const InlineEditable = ({
    propKey,
    value,
    placeholder = "Clique duas vezes para editar...",
    as: Tag = "p",
    className = "",
    style,
    isSelected = false,
}: InlineEditableProps) => {
    const { setProp } = useNode()
    const [isEditing, setIsEditing] = useState(false)
    const editRef = useRef<HTMLElement>(null)

    const handleDoubleClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation()
        setIsEditing(true)
    }, [])

    useEffect(() => {
        if (isEditing && editRef.current) {
            editRef.current.focus()

            // Place cursor at end of text
            const range = document.createRange()
            const sel = window.getSelection()
            range.selectNodeContents(editRef.current)
            range.collapse(false)
            sel?.removeAllRanges()
            sel?.addRange(range)
        }
    }, [isEditing])

    const commitEdit = useCallback(() => {
        if (editRef.current) {
            const newValue = editRef.current.innerText.trim()
            setProp((props: any) => {
                props[propKey] = newValue
            })
        }
        setIsEditing(false)
    }, [propKey, setProp])

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            commitEdit()
        }
        if (e.key === "Escape") {
            // Revert — reset text to original value
            if (editRef.current) {
                editRef.current.innerText = value || ""
            }
            setIsEditing(false)
        }
    }, [commitEdit, value])

    const displayValue = value || placeholder

    return (
        <Tag
            ref={editRef as any}
            className={`${className} ${isEditing
                ? "outline-none ring-2 ring-[#FF4D00]/40 ring-offset-2 rounded-lg px-2 -mx-2 bg-white/10"
                : isSelected
                    ? "cursor-text hover:ring-1 hover:ring-[#FF4D00]/20 hover:ring-offset-1 rounded-lg transition-all"
                    : ""
                } ${!value && !isEditing ? "opacity-40 italic" : ""}`}
            style={style}
            contentEditable={isEditing}
            suppressContentEditableWarning
            onDoubleClick={handleDoubleClick}
            onBlur={commitEdit}
            onKeyDown={isEditing ? handleKeyDown : undefined}
            dangerouslySetInnerHTML={isEditing ? undefined : { __html: displayValue }}
        >
            {isEditing ? value || "" : undefined}
        </Tag>
    )
}
