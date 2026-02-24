'use client'

import { CTASection } from '@/components/cta-footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background pt-20">
            <CTASection />

            {/* Contact Form Section */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Card className="border-0 shadow-2xl bg-card">
                        <CardHeader className="text-center pb-8 border-b border-border">
                            <CardTitle className="text-3xl font-bold text-foreground">Send Us a Message</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Have a question about our beans or want to host an event? We'd love to hear from you.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 sm:p-12">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="first-name" className="text-sm font-medium text-foreground">
                                            First Name
                                        </label>
                                        <Input id="first-name" placeholder="Rahul" className="bg-background" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="last-name" className="text-sm font-medium text-foreground">
                                            Last Name
                                        </label>
                                        <Input id="last-name" placeholder="Sharma" className="bg-background" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                                        Email Address
                                    </label>
                                    <Input id="email" type="email" placeholder="rahul@example.com" className="bg-background" />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                                        Your Message
                                    </label>
                                    <Textarea
                                        id="message"
                                        placeholder="Tell us what's on your mind..."
                                        className="min-h-[150px] bg-background resize-y"
                                    />
                                </div>

                                <Button type="submit" className="w-full text-lg py-6 mt-4">
                                    Send Message
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </main>
    )
}
