import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Brand Guidelines - Echo Chamber",
  description: "Complete brand identity, visual design system, and voice guidelines for Echo Chamber.",
};

export default function BrandGuidelines() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="scanlines fixed inset-0 pointer-events-none z-50" />

      {/* Header */}
      <header className="py-16 px-6 bg-black border-b-4 border-white">
        <div className="max-w-6xl mx-auto">
          <Button variant="ghost" asChild className="mb-8 text-white hover:text-accent-cyan">
            <a href="/">← BACK TO SITE</a>
          </Button>
          
          <h1 className="text-h1 font-heading mb-4">BRAND GUIDELINES</h1>
          <p className="text-xl font-space-mono text-gray-300 max-w-3xl">
            Everything you need to know about Echo Chamber&apos;s visual identity, voice, and design principles. 
            Our brand is intentionally abrasive, unapologetically digital, and proudly anti-refined.
          </p>
        </div>
      </header>

      <main className="py-16 px-6">
        <div className="max-w-6xl mx-auto space-y-24">

          {/* Brand Identity */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">1. BRAND IDENTITY</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-h3 font-heading mb-4 text-accent-cyan">Name</h3>
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <p className="text-4xl font-heading font-bold mb-2">Echo Chamber</p>
                    <p className="font-space-mono text-lg text-gray-400">
                      Pronounced: /ˈɛk.oʊ ˈtʃɛm.bər/ <br />
                      Like &quot;echo&quot; and &quot;chamber,&quot; but ironically.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-h3 font-heading mb-4 text-accent-cyan">Tagline</h3>
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <p className="text-3xl font-heading mb-2">Finally, an algorithm that gets you.</p>
                    <p className="text-xl font-space-mono text-accent-pink italic">
                      (Too well.)
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-h3 font-heading mb-6 text-accent-cyan">BrandVoice</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <h4 className="font-heading text-2xl mb-4 text-accent-pink">SARCASTIC</h4>
                    <p className="font-space-mono text-lg">
                      Everything is a joke. We&apos;re not serious. (Or are we?) Meta-irony is our love language.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <h4 className="font-heading text-2xl mb-4 text-accent-cyan">HARSH</h4>
                    <p className="font-space-mono text-lg">
                      Brutalist design meets Y2K aesthetic. No soft gradients, no rounded corners, no mindfulness.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <h4 className="font-heading text-2xl mb-4 text-accent-yellow">SELF-AWARE</h4>
                    <p className="font-space-mono text-lg">
                      We know we&apos;re part of the problem. That&apos;s the punchline. You&apos;re in on the joke.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Color Palette */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">2. COLOR PALETTE</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Primary Colors</h3>
                <div className="space-y-4">
                  <div className="brutal-container bg-black">
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-32 border-4 border-white flex items-center justify-center">
                        <div className="w-24 h-24 bg-accent-pink border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="text-2xl font-heading font-bold text-accent-pink">ACCENT PINK</p>
                        <p className="font-space-mono text-xl">#FF00FF</p>
                        <p className="font-space-mono text-sm text-gray-400 mt-2">
                          For primary buttons, highlights, &quot;danger&quot; elements, and general digital aggression.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="brutal-container bg-black">
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-32 border-4 border-white flex items-center justify-center">
                        <div className="w-24 h-24 bg-accent-cyan border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="text-2xl font-heading font-bold text-accent-cyan">ACCENT CYAN</p>
                        <p className="font-space-mono text-xl">#00FFFF</p>
                        <p className="font-space-mono text-sm text-gray-400 mt-2">
                          Secondary buttons, decorative elements, secondary text, and glitch effects.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="brutal-container bg-black">
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-32 border-4 border-white flex items-center justify-center">
                        <div className="w-24 h-24 bg-accent-yellow border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="text-2xl font-heading font-bold text-accent-yellow">ACCENT YELLOW</p>
                        <p className="font-space-mono text-xl">#FFFF00</p>
                        <p className="font-space-mono text-sm text-gray-400 mt-2">
                          Warnings, alerts, urgent CTAs (ironic), and adding &quot;acid&quot; to compositions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Neutrals</h3>
                <div className="space-y-4">
                  <div className="brutal-container bg-black">
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-32 border-4 border-white flex items-center justify-center">
                        <div className="w-24 h-24 bg-black border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="text-2xl font-heading font-bold text-white">PRIMARY BLACK</p>
                        <p className="font-space-mono text-xl">#000000</p>
                        <p className="font-space-mono text-sm text-gray-400 mt-2">
                          Backgrounds. Always. There is no light. Only screen.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="brutal-container bg-white">
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-32 border-4 border-black flex items-center justify-center">
                        <div className="w-24 h-24 bg-white border-2 border-black"></div>
                      </div>
                      <div>
                        <p className="text-2xl font-heading font-bold text-black">PRIMARY WHITE</p>
                        <p className="font-space-mono text-xl">#FFFFFF</p>
                        <p className="font-space-mono text-sm text-gray-600 mt-2">
                          Text, borders, outlines, and brutalist hard edges.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-8 brutal-container bg-black border-white">
                  <h4 className="font-heading text-xl mb-4 text-accent-pink">ACCESSIBILITY CHECK</h4>
                  <p className="font-space-mono text-lg">
                    Our high-contrast palette (black/white + acidic colors) exceeds WCAG AA standards for text contrast. 
                    However, the visual assault may trigger seizures, migraines, or existential dread. 
                    Viewer discretion is advised.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">3. TYPOGRAPHY</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Heading Font: VT323</h3>
                <Card className="brutal-container bg-black border-white mb-6">
                  <CardContent className="pt-6 text-center">
                    <p className="text-8xl font-heading mb-4 text-white">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                    <p className="text-6xl font-heading mb-4 text-accent-pink">abcdefghijklmnopqrstuvwxyz</p>
                    <p className="text-4xl font-heading text-accent-cyan">1234567890</p>
                  </CardContent>
                </Card>
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <p className="font-space-mono text-lg mb-2">Google Fonts Import:</p>
                    <code className="block bg-white text-black p-4 font-mono text-sm">
                      import {'{ VT323 }'} from &apos;next/font/google&apos;
                    </code>
                    <p className="font-space-mono text-lg mt-4 mb-2">Usage:</p>
                    <code className="block bg-white text-black p-4 font-mono text-sm">
                      className=&quot;font-heading&quot;
                    </code>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Body Font: Space Mono</h3>
                <Card className="brutal-container bg-black border-white mb-6">
                  <CardContent className="pt-6">
                    <p className="text-3xl font-space-mono mb-4 text-white">
                      ABCDEFGHIJKLMNOPQRSTUVWXYZ
                    </p>
                    <p className="text-2xl font-space-mono mb-4 text-accent-pink">
                      abcdefghijklmnopqrstuvwxyz
                    </p>
                    <p className="text-xl font-space-mono text-accent-cyan">
                      1234567890
                    </p>
                    <p className="text-base font-space-mono mt-6 leading-relaxed">
                      The quick brown fox jumps over the lazy dog. 
                      Pack my box with five dozen liquor jugs. 
                      Typography should be technical, cold, and slightly inhuman. 
                      This is not a warm, friendly brand.
                    </p>
                  </CardContent>
                </Card>
                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <p className="font-space-mono text-lg mb-2">Google Fonts Import:</p>
                    <code className="block bg-white text-black p-4 font-mono text-sm">
                      import {'{ Space_Mono }'} from &apos;next/font/google&apos;
                    </code>
                    <p className="font-space-mono text-lg mt-4 mb-2">Usage:</p>
                    <code className="block bg-white text-black p-4 font-mono text-sm">
                      className=&quot;font-space-mono&quot;
                    </code>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Type Scale</h3>
              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <div className="space-y-6 font-space-mono">
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">HERO</span>
                      <span className="text-hero font-heading">ECHO CHAMBER</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">H1</span>
                      <span className="text-h1 font-heading">CHOOSE YOUR REALITY</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">H2</span>
                      <span className="text-h2 font-heading">Section Headings</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">H3</span>
                      <span className="text-h3 font-heading">Card Headings</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">BODY</span>
                      <span className="text-lg font-space-mono">Regular paragraph text, buttons, UI elements. Crisp, technical, cold.</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b-2 border-gray-800 pb-4">
                      <span className="text-sm text-gray-500 w-32">CAPTION</span>
                      <span className="text-caption font-space-mono text-gray-400">Legal disclaimers, fine print,技术支持</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Design Elements */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">4. DESIGN ELEMENTS</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Brutalist Borders</h3>
                <div className="space-y-4">
                  <div className="brutal-container p-6 bg-black text-white text-center">
                    <p className="font-space-mono text-lg">PRIMARY BUTTON STYLE</p>
                    <p className="text-sm font-space-mono text-gray-400 mt-2">4px border with offset box-shadow in accent color</p>
                  </div>
                  
                  <div className="brutal-container p-6 bg-white text-black text-center border-black">
                    <p className="font-space-mono text-lg">OUTLINE BUTTON STYLE</p>
                    <p className="text-sm font-space-mono text-gray-600 mt-2">White on black, black on white</p>
                  </div>

                  <div className="bg-black p-[8px] border-4 border-white">
                    <div className="bg-white p-6 border-2 border-black">
                      <p className="font-space-mono text-sm text-black">
                        NESTED BORDERS create overwhelming visual noise. We love it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Glitch Effects</h3>
                <Card className="brutal-container bg-black border-white mb-6">
                  <CardContent className="pt-6 text-center">
                    <p 
                      className="text-5xl font-heading glitch-text mb-4" 
                      data-text="GLITCH TEXT"
                      style={{ textShadow: '4px 4px 0 #FF00FF, -4px -4px 0 #00FFFF' }}
                    >
                      GLITCH TEXT
                    </p>
                    <p className="font-space-mono text-lg text-gray-300">
                      Apply .glitch-text class with data-text attribute. <br />
                      Uses CSS clip-path animation for chromatic aberration.
                    </p>
                  </CardContent>
                </Card>

                <Card className="brutal-container bg-black border-white">
                  <CardContent className="pt-6">
                    <h4 className="font-heading text-xl mb-4 text-accent-pink">Animation Properties</h4>
                    <ul className="font-space-mono text-lg space-y-2">
                      <li>• Primary glitch: 3s infinite loop</li>
                      <li>• Pseudo-element clones: 2-3s alternate</li>
                      <li>• Colors: accent-pink / accent-cyan offset</li>
                      <li>• Best displayed at 640x480 resolution</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-h3 font-heading mb-6 text-accent-cyan">Marquees</h3>
              <div className="bg-accent-pink text-black mb-6 py-4 border-4 border-white">
                <div className="marquee">
                  <div className="marquee-content font-space-mono text-2xl">
                    THIS IS A MARQUEE. ANNOYING? YES. ON-BRAND? ABSOLUTELY. They scroll infinitely. Information overload is a feature, not a bug. The internet never stops, and neither does our content delivery system of despair_
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Component Guidelines */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">5. COMPONENT USAGE</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Buttons</h4>
                  <div className="space-y-4">
                    <Button className="brutal-border bg-accent-pink text-black w-full font-space-mono text-lg">
                      PRIMARY ACTION
                    </Button>
                    <Button variant="outline" className="brutal-border border-4 border-white text-white w-full font-space-mono text-lg">
                      SECONDARY ACTION
                    </Button>
                    <Button variant="ghost" className="brutal-border border-2 border-accent-yellow text-accent-yellow w-full font-space-mono text-lg">
                      TERTIARY ACTION
                    </Button>
                  </div>
                  <p className="font-space-mono text-sm text-gray-400 mt-6 leading-relaxed">
                    Always use brutal-border class. Never use rounded corners. Keep text uppercase and aggressive.
                  </p>
                </CardContent>
              </Card>

              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Cards</h4>
                  <div className="space-y-4">
                    <Card className="brutal-container bg-white border-black p-4">
                      <p className="font-space-mono text-black font-bold">WHITE CARD</p>
                      <p className="font-space-mono text-sm text-gray-700 mt-2">For testimonials on dark backgrounds.</p>
                    </Card>
                    <Card className="brutal-container bg-black border-white p-4">
                      <p className="font-space-mono text-white font-bold">BLACK CARD</p>
                      <p className="font-space-mono text-sm text-gray-300 mt-2">For features on light backgrounds.</p>
                    </Card>
                  </div>
                  <p className="font-space-mono text-sm text-gray-400 mt-6 leading-relaxed">
                    Cards always use brutal-container class with nested border via ::before pseudo-element.
                  </p>
                </CardContent>
              </Card>

              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Badges</h4>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="outline" className="border-accent-pink text-accent-pink bg-transparent font-space-mono text-lg">
                      NEW
                    </Badge>
                    <Badge variant="outline" className="border-accent-cyan text-accent-cyan bg-transparent font-space-mono text-lg">
                      BETA
                    </Badge>
                    <Badge variant="outline" className="border-accent-yellow text-accent-yellow bg-transparent font-space-mono text-lg">
                      ALPHA
                    </Badge>
                  </div>
                  <p className="font-space-mono text-sm text-gray-400 mt-6 leading-relaxed">
                    Default badge component with outline variant. No backgrounds, just borders screaming attention.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Do&apos;s and Don&apos;ts */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">6. DO&apos;S AND DON&apos;TS</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">✓ DO</h3>
                <div className="space-y-4">
                  {[
                    'Use brutal borders with offset shadows',
                    'Embrace visual chaos and information overload',
                    'Mix all three accent colors in every design',
                    'Maintain 4px minimum border widths',
                    'Use monospace fonts for everything',
                    'Create intentionally jarring color combinations',
                    'Let the glitch effects be &quot;too much&quot;',
                    'Treat whitespace as the enemy',
                  ].map((item, i) => (
                    <Card key={i} className="brutal-container bg-black border-green-500">
                      <CardContent className="pt-6">
                        <p className="font-space-mono text-lg flex items-start gap-3">
                          <span className="text-green-500 text-2xl">✓</span>
                          <span>{item}</span>
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-h3 font-heading mb-6 text-accent-cyan">✗ DON&apos;T</h3>
                <div className="space-y-4">
                  {[
                    'Use rounded corners (border-radius: 0 only)',
                    'Apply subtle gradients or soft shadows',
                    'Use more than 2-3 fonts per page',
                    'Create &quot;clean&quot; or &quot;minimal&quot; designs',
                    'Adopt a polite, professional tone',
                    'Respect traditional design hierarchy',
                    'Worry about color harmony',
                    'Show empathy for users with visual sensitivities',
                  ].map((item, i) => (
                    <Card key={i} className="brutal-container bg-black border-red-500">
                      <CardContent className="pt-6">
                        <p className="font-space-mono text-lg flex items-start gap-3">
                          <span className="text-red-500 text-2xl">✗</span>
                          <span>{item}</span>
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* File Structure */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">7. FILE STRUCTURE</h2>
            <Card className="brutal-container bg-black border-white">
              <CardContent className="pt-6">
                <pre className="font-mono text-sm text-white leading-relaxed overflow-x-auto">
{`src/
├── app/
│   ├── layout.tsx          # Root layout with font imports
│   ├── page.tsx            # Landing page
│   ├── brand-guidelines/
│   │   └── page.tsx       # This page
│   └── globals.css         # Tailwind config + custom styles
├── components/
│   ├── ui/                 # shadcn/ui components (customized)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   └── sections/           # Custom section components (optional)
└── lib/
    └── utils.ts            # Utility functions (cn helper)
`}
                </pre>
              </CardContent>
            </Card>
          </section>

          {/* Resources */}
          <section>
            <h2 className="text-h2 font-heading mb-8 text-accent-pink">8. RESOURCES</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Fonts</h4>
                  <ul className="font-space-mono text-lg space-y-2">
                    <li>• VT323 (Google Fonts)</li>
                    <li>• Space Mono (Google Fonts)</li>
                  </ul>
                  <p className="font-space-mono text-sm text-gray-400 mt-4">
                    Import via next/font/google for optimal performance and subset loading.
                  </p>
                </CardContent>
              </Card>

              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Design Inspiration</h4>
                  <ul className="font-space-mono text-lg space-y-2">
                    <li>• Brutalist Web Design movement</li>
                    <li>• Y2K / Neo-Brutalism aesthetics</li>
                    <li>• Glitch art & databending</li>
                    <li>• Retro terminal interfaces</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Color References</h4>
                  <ul className="font-space-mono text-lg space-y-2">
                    <li>• Acid Colors palette</li>
                    <li>• High contrast web standards</li>
                    <li>• CRT monitor phosphors</li>
                    <li>• Early web &lsquo;safe colors&lsquo;</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="brutal-container bg-black border-white">
                <CardContent className="pt-6">
                  <h4 className="font-heading text-2xl mb-4 text-accent-cyan">Technical Stack</h4>
                  <ul className="font-space-mono text-lg space-y-2">
                    <li>• Next.js 16 (App Router)</li>
                    <li>• Tailwind CSS v4</li>
                    <li>• shadcn/ui (heavily customized)</li>
                    <li>• TypeScript (strict mode)</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white text-black border-t-4 border-black mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-space-mono text-xl mb-6">
            These guidelines are satire. Treat them as such. Or don&apos;t. We don&apos;t care.
          </p>
          <Button asChild className="brutal-border bg-black text-white hover:bg-accent-pink hover:text-white font-space-mono text-lg px-8 py-6">
            <a href="/">RETURN TO ABSURDITY</a>
          </Button>
        </div>
      </footer>
    </div>
  );
}
