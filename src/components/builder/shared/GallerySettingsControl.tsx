import React from "react"
import { Image, Trash2, Plus } from "lucide-react"

export interface GalleryProps {
    galleryImages?: string[]
}

export const GallerySettingsControl = ({ props, setProp }: { props: GalleryProps, setProp: any }) => {
    const images = props.galleryImages || []

    const addImage = () => {
        setProp((p: any) => {
            const current = p.galleryImages || []
            p.galleryImages = [...current, ""]
        })
    }

    const updateImage = (index: number, url: string) => {
        setProp((p: any) => {
            if (p.galleryImages) {
                p.galleryImages[index] = url
            }
        })
    }

    const removeImage = (index: number) => {
        setProp((p: any) => {
            if (p.galleryImages) {
                p.galleryImages = p.galleryImages.filter((_: string, i: number) => i !== index)
            }
        })
    }

    return (
        <div className="py-4 border-t border-black/5 space-y-4">
            <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-bold text-black/50 uppercase tracking-widest flex items-center gap-1">
                    <Image className="w-3 h-3" />
                    Galeria do Bloco
                </label>
                <button
                    onClick={addImage}
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#FF4D00] hover:bg-[#FF4D00]/10 px-2 py-1 rounded transition-colors"
                >
                    <Plus className="w-3 h-3" /> Add Foto
                </button>
            </div>

            {images.length === 0 ? (
                <p className="text-xs text-black/40 text-center italic">Nenhuma imagem adicionada.</p>
            ) : (
                <div className="space-y-3">
                    {images.map((url, idx) => (
                        <div key={idx} className="flex gap-2 items-center group">
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => updateImage(idx, e.target.value)}
                                placeholder="URL da imagem (https://...)"
                                className="flex-1 bg-black/5 border border-transparent rounded-lg px-3 py-2 text-xs focus:border-[#FF4D00] focus:ring-1 focus:ring-[#FF4D00]/20 outline-none"
                            />
                            {url ? (
                                <img src={url} alt={`Preview ${idx}`} className="w-8 h-8 object-cover rounded shadow-sm border border-black/10" />
                            ) : (
                                <div className="w-8 h-8 rounded bg-black/5 border border-black/10 flex items-center justify-center">
                                    <Image className="w-3 h-3 text-black/20" />
                                </div>
                            )}
                            <button
                                onClick={() => removeImage(idx)}
                                className="w-8 h-8 flex items-center justify-center rounded-lg text-red-500 hover:bg-red-50 opacity-50 hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export const BlockGalleryRenderer = ({ images }: { images?: string[] }) => {
    if (!images || images.length === 0) return null

    // Determine grid columns based on number of images
    let gridClass = "grid-cols-1"
    if (images.length === 2) gridClass = "grid-cols-2"
    else if (images.length === 3) gridClass = "grid-cols-1 @md:grid-cols-3"
    else if (images.length >= 4) gridClass = "grid-cols-2 @md:grid-cols-4"

    return (
        <div className={`w-full max-w-6xl mx-auto mt-8 @md:mt-12 grid gap-4 @md:gap-6 ${gridClass}`}>
            {images.map((url, idx) => url ? (
                <div key={idx} className="aspect-video @md:aspect-square w-full relative rounded-2xl md:rounded-[32px] overflow-hidden group shadow-lg">
                    <img
                        src={url}
                        alt={`Gallery Image ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
            ) : null)}
        </div>
    )
}
