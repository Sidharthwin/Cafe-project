'use client'

import { AboutSection } from '@/components/about'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Users, Leaf } from 'lucide-react'

export default function AboutPage() {
    const values = [
        {
            icon: <MapPin className="w-8 h-8 text-primary" />,
            title: 'Sourced Locally',
            description: 'We partner directly with small-batch coffee estates across the misty hills of Chikmagalur and Coorg to ensure fair trade and exceptional quality.',
        },
        {
            icon: <Users className="w-8 h-8 text-primary" />,
            title: 'Community First',
            description: 'Filter Kaapi Co. isn\'t just a cafe; it\'s a gathering place. We regularly host local artists, musicians, and workshops to foster a vibrant community spirit.',
        },
        {
            icon: <Leaf className="w-8 h-8 text-primary" />,
            title: 'Sustainable Practices',
            description: 'From biodegradable packaging to solar-powered brewing stations, we are committed to leaving a minimal footprint on our beautiful planet.',
        }
    ]

    return (
        <main className="min-h-screen bg-background pt-20">
            {/* Existing About Section acts as header */}
            <AboutSection />

            {/* New "Our Values" Section */}
            <section className="py-24 bg-muted/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
                            Our Core Values
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            The principles that guide every cup we brew and every interaction we share.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, idx) => (
                            <Card key={idx} className="border-0 shadow-lg bg-card hover:-translate-y-2 transition-transform duration-300">
                                <CardContent className="p-8 text-center flex flex-col items-center gap-6">
                                    <div className="p-4 bg-primary/10 rounded-full">
                                        {value.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3 text-foreground">{value.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {value.description}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
