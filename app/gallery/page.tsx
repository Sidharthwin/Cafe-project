'use client'

import { GallerySection } from '@/components/testimonials'
import Image from 'next/image'

export default function GalleryPage() {
    const allImages = [
        '/gallery-1.jpg',
        '/gallery-2.jpg',
        '/gallery-3.jpg',
        '/about-cafe.jpg',
        '/hero-cafe.jpg',
        '/espresso.jpg',
        '/latte.jpg',
        '/cold-brew.jpg',
    ]

    return (
        <main className="min-h-screen bg-background pt-20">
            <div className="pt-12">
                <GallerySection />
            </div>

            {/* Expanded Grid */}
            <section className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
                            The Filter Kaapi Archive
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            More moments captured from our bustling kitchen and cozy corners.
                        </p>
                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                        {allImages.map((src, i) => (
                            <div
                                key={i}
                                className="relative overflow-hidden rounded-xl group break-inside-avoid"
                            >
                                <img
                                    src={src}
                                    alt={`Gallery Image ${i + 1}`}
                                    className="w-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-white font-medium drop-shadow-md">View</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
