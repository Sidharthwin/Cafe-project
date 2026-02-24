'use client'

import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/link' // we will just use a normal img tag as Next Image needs height/width which makes layout tricky if not configured, or we can use next/image with fill

interface MenuItem {
    id: string
    title: string
    description: string
    price: number
    category: 'Beverages' | 'Snacks' | 'Desserts'
    image: string
}

const fullMenu: MenuItem[] = [
    { id: '1', title: 'Authentic Filter Kaapi', description: 'Rich, bold, and perfectly extracted. Our signature South Indian drip.', price: 120, category: 'Beverages', image: '/menu-1.jpg' },
    { id: '2', title: 'Kadak Masala Chai', description: 'Aromatic spices slow-boiled with premium Assam tea leaves.', price: 150, category: 'Beverages', image: '/menu-2.jpg' },
    { id: '3', title: 'Iced Kaapi', description: 'Smooth, refreshing, and naturally sweet. Traditional strong brew served chilled.', price: 180, category: 'Beverages', image: '/menu-3.jpg' },
    { id: '4', title: 'Kulhad Chai', description: 'Earthy flavors served in an authentic clay cup.', price: 100, category: 'Beverages', image: '/menu-4.jpg' },
    { id: '5', title: 'Rose Falooda', description: 'Sweet rose syrup, vermicelli, sweet basil seeds and topped with ice-cream.', price: 220, category: 'Beverages', image: '/menu-5.jpg' },

    { id: '6', title: 'Classic Samosa (2 pcs)', description: 'Crispy pastry filled with spiced potatoes and peas. Served with mint chutney.', price: 80, category: 'Snacks', image: '/menu-6.jpg' },
    { id: '7', title: 'Bun Maska', description: 'Soft sweet bun slathered with fresh butter. Perfect with chai.', price: 60, category: 'Snacks', image: '/menu-7.jpg' },
    { id: '8', title: 'Bombay Vada Pav', description: 'Spicy potato dumpling inside a soft bun with dry garlic chutney.', price: 90, category: 'Snacks', image: '/menu-8.jpg' },
    { id: '9', title: 'Keema Pav', description: 'Spiced minced meat served with buttery soft bread rolls.', price: 250, category: 'Snacks', image: '/menu-9.jpg' },

    { id: '10', title: 'Gulab Jamun (2 pcs)', description: 'Soft, melt-in-mouth milk solids soaked in rose-flavored sugar syrup.', price: 100, category: 'Desserts', image: '/menu-10.jpg' },
    { id: '11', title: 'Filter Kaapi Tiramisu', description: 'Italian classic reimagined with our signature filter coffee.', price: 280, category: 'Desserts', image: '/menu-11.jpg' },
    { id: '12', title: 'Saffron Pistachio Kulfi', description: 'Traditional Indian ice cream rich in nuts and saffron.', price: 150, category: 'Desserts', image: '/menu-12.jpg' },
]

export default function MenuPage() {
    const categories = ['Beverages', 'Snacks', 'Desserts'] as const

    return (
        <main className="min-h-screen bg-background">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8">
                    <ArrowLeft className="mr-2" size={20} />
                    Back to Home
                </Link>

                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
                        Our Full Menu
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Discover our complete selection of authentic Indian brews, traditional savory snacks, and delightful desserts.
                    </p>
                </div>

                <div className="space-y-16">
                    {categories.map(category => (
                        <div key={category}>
                            <h2 className="text-3xl font-bold text-primary mb-8 border-b border-border pb-4">{category}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {fullMenu.filter(item => item.category === category).map(item => (
                                    <Card key={item.id} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col border border-border/50 rounded-xl shadow-sm bg-card">
                                        <div className="relative w-full aspect-[4/3] bg-muted shrink-0 overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-full object-cover rounded-t-xl"
                                            />
                                        </div>
                                        <CardContent className="p-6 flex-1 flex flex-col justify-between gap-4">
                                            <div className="space-y-3">
                                                <h3 className="text-xl font-bold text-foreground leading-tight">{item.title}</h3>
                                                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                                            </div>
                                            <div className="flex justify-between items-center pt-4 border-t border-border">
                                                <span className="text-2xl font-bold text-primary">
                                                    ₹{item.price}
                                                </span>
                                                <button className="px-4 py-2 bg-primary/10 text-primary rounded-md font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                                                    Add
                                                </button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}
