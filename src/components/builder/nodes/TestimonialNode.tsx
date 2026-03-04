"use client"

import React from "react"
import { useNode } from "@craftjs/core"
import { Quote, Upload } from "lucide-react"
import { BackgroundProps, BackgroundSettingsControl } from "../shared/BackgroundSettingsControl"
import { PaddingProps, PADDING_CLASSES, PaddingSettingsControl } from "../shared/PaddingSettingsControl"
import { ColorPickerControl } from "../shared/ColorPickerControl"
import { InlineEditable } from "../shared/InlineEditable"

interface TestimonialProps extends BackgroundProps, PaddingProps {
    quote: string
    authorName: string
    authorRole: string
    authorImage: string
    textColor: string
    accentColor: string
}

export const TestimonialNode = ({
    quote,
    authorName,
    authorRole,
    authorImage,
    textColor = "#000000",
    accentColor = "#FF4D00",
    paddingType = "lg",
    bgType = "color",
    bgColor = "#FAFAFA",
    bgGradient = "none",
    bgImageUrl = "",
    bgOverlayOpacity = 0,
}: TestimonialProps) => {
    const { connectors: { connect, drag }, selected } = useNode((node) => ({
        selected: node.events.selected,
    }));

    let backgroundStyle: React.CSSProperties = {}
    if (bgType === "color") backgroundStyle.backgroundColor = bgColor
    else if (bgType === "gradient") backgroundStyle.background = bgGradient
    else if (bgType === "image" && bgImageUrl) {
        backgroundStyle.backgroundImage = `linear-gradient(rgba(0,0,0,${bgOverlayOpacity / 100}), rgba(0,0,0,${bgOverlayOpacity / 100})), url(${bgImageUrl})`
        backgroundStyle.backgroundSize = "cover"
        backgroundStyle.backgroundPosition = "center"
    }

    return (
        <div
            ref={ref => { if (ref) connect(drag(ref)) }}
            className={`${PADDING_CLASSES[paddingType]} border-b border-black/5 transition-colors cursor-move`}
            style={{ ...backgroundStyle, color: textColor }}
        >
            <div className="max-w-2xl mx-auto">
                {/* Quote icon */}
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${accentColor}15` }}
                >
                    <Quote className="w-5 h-5" style={{ color: accentColor }} />
                </div>

                {/* Quote text */}
                <InlineEditable
                    propKey="quote"
                    value={quote || ""}
                    placeholder="&ldquo;O projeto superou todas as nossas expectativas. Cada detalhe foi pensado com carinho e profissionalismo.&rdquo;"
                    as="p"
                    className="text-lg @md:text-xl leading-relaxed italic opacity-80 mb-8"
                    isSelected={selected}
                />

                {/* Author */}
                <div className="flex items-center gap-4">
                    {authorImage ? (
                        <img
                            src={authorImage}
                            alt={authorName}
                            className="w-12 h-12 rounded-full object-cover border-2"
                            style={{ borderColor: `${accentColor}30` }}
                        />
                    ) : (
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                        >
                            {(authorName || "C").charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div>
                        <InlineEditable
                            propKey="authorName"
                            value={authorName || ""}
                            placeholder="Nome do Cliente"
                            as="p"
                            className="font-bold text-sm tracking-tight"
                            isSelected={selected}
                        />
                        <InlineEditable
                            propKey="authorRole"
                            value={authorRole || ""}
                            placeholder="Projeto Residencial · 2024"
                            as="p"
                            className="text-xs opacity-50"
                            isSelected={selected}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

const TestimonialSettings = () => {
    const { setProp, props } = useNode((node) => ({
        props: node.data.props as TestimonialProps,
    }));

    return (
        <div className="space-y-6">
            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Depoimento</label>
                <textarea
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all min-h-[100px] resize-none"
                    value={props.quote || ''}
                    onChange={(e) => setProp((p) => (p.quote = e.target.value))}
                    placeholder="O depoimento do cliente..."
                />
            </div>

            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Nome do Cliente</label>
                <input
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-bold"
                    type="text"
                    value={props.authorName || ''}
                    onChange={(e) => setProp((p) => (p.authorName = e.target.value))}
                    placeholder="Maria Silva"
                />
            </div>

            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Projeto / Cargo</label>
                <input
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all"
                    type="text"
                    value={props.authorRole || ''}
                    onChange={(e) => setProp((p) => (p.authorRole = e.target.value))}
                    placeholder="Residência Alto Padrão · 2024"
                />
            </div>

            <div>
                <label className="text-[10px] font-bold text-black/50 uppercase mb-2 block tracking-widest">Foto do Cliente</label>
                <div className="relative mb-2">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                    setProp((p: any) => (p.authorImage = reader.result as string));
                                };
                                reader.readAsDataURL(file);
                            }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex items-center justify-center gap-2 p-3 border border-dashed border-[#FF4D00]/40 rounded-xl bg-[#FF4D00]/5 text-[#FF4D00] hover:bg-[#FF4D00]/10 transition-colors">
                        <Upload className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">Subir Foto</span>
                    </div>
                </div>
                <input
                    className="w-full p-3 bg-black/5 border border-transparent rounded-xl text-xs focus:outline-none focus:bg-white focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 transition-all font-mono"
                    type="text"
                    value={props.authorImage || ''}
                    onChange={(e) => setProp((p) => (p.authorImage = e.target.value))}
                    placeholder="Ou cole a URL da foto..."
                />
            </div>

            <div className="space-y-0 pt-4 border-t border-black/5">
                <ColorPickerControl
                    label="Cor do Texto"
                    value={props.textColor}
                    onChange={(color) => setProp((p) => p.textColor = color)}
                />
                <ColorPickerControl
                    label="Cor de Destaque"
                    value={props.accentColor}
                    onChange={(color) => setProp((p) => p.accentColor = color)}
                />
                <BackgroundSettingsControl props={props} setProp={setProp} />
                <PaddingSettingsControl props={props} setProp={setProp} />
            </div>
        </div>
    );
};

TestimonialNode.craft = {
    displayName: 'Depoimento de Cliente',
    props: {
        quote: '',
        authorName: '',
        authorRole: '',
        authorImage: '',
        textColor: '#000000',
        accentColor: '#FF4D00',
        paddingType: 'lg',
        bgType: 'color',
        bgColor: '#FAFAFA',
        bgGradient: 'none',
        bgImageUrl: '',
        bgOverlayOpacity: 0,
    },
    related: {
        settings: TestimonialSettings,
    },
}
