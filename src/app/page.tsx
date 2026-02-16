import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Scanlines overlay */}
      <div className="scanlines fixed inset-0 pointer-events-none z-50" />

      {/* Annoying marquee at top */}
      <div className="marquee bg-accent-pink text-black py-2 border-b-4 border-white">
        <div className="marquee-content font-space-mono text-lg">
          WARNING: This app will radically limit your worldview. You will only see what you already believe. Your algorithm is now officially in charge. Echo Chamber: Because infinite scroll is too mainstream. ERROR 0xE C H O C H A M B E R L O A D I N G_
        </div>
      </div>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 text-center relative">
        <div className="max-w-6xl mx-auto">
          <Badge variant="outline" className="mb-6 border-accent-pink text-accent-pink bg-transparent font-space-mono tracking-widest">
            V 2.0.0 - NOW WITH 87% MORE FILTERING
          </Badge>
          
          <h1 
            className="text-hero font-heading mb-6 glitch-text" 
            data-text="ECHO CHAMBER"
            style={{ textShadow: '4px 4px 0 #FF00FF, -4px -4px 0 #00FFFF' }}
          >
            ECHO CHAMBER
          </h1>
          
          <p className="text-2xl md:text-3xl font-space-mono text-accent-cyan mb-8 max-w-4xl mx-auto leading-relaxed">
            Finally, an algorithm that gets you. <br className="hidden md:block" />
            <span className="text-white">(Too well.)</span>
          </p>
          
          <p className="text-lg md:text-xl font-space-mono text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Tired of encountering opposing viewpoints? Done with nuance and complexity? 
            Welcome to the world's first <span className="text-accent-pink">intentionally</span> biased social network. 
            Pick your filter bubble and never leave.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="brutal-border bg-accent-pink text-black hover:bg-accent-cyan hover:text-black font-space-mono text-xl px-12 py-8 h-auto min-w-[300px]"
            >
              CHOOSE MY BUBBLE
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="brutal-border border-4 border-white text-white hover:bg-white hover:text-black font-space-mono text-xl px-12 py-8 h-auto min-w-[300px]"
            >
              I &apos;M A MASOCHIST (GET FULL SPECTRUM)
            </Button>
          </div>
        </div>
      </header>

      {/* Features/Benefits Section */}
      <section className="py-24 px-6 bg-black border-t-4 border-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h2 font-heading text-center mb-16 text-accent-yellow">
            WHY YOUR BRAIN WILL THANK YOU
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="brutal-container bg-black border-white">
              <CardContent className="pt-6">
                <div className="text-6xl mb-4">🧠</div>
                <h3 className="text-h3 font-heading mb-4 text-accent-pink">ZERO COGNITIVE DISSENT</h3>
                <p className="font-space-mono text-lg">
                  Every post, every comment, every recommended video confirms what you already know. 
                  Your brain's confirmation bias department will stockpile bonuses.
                </p>
              </CardContent>
            </Card>

            <Card className="brutal-container bg-black border-white">
              <CardContent className="pt-6">
                <div className="text-6xl mb-4">🛡️</div>
                <h3 className="text-h3 font-heading mb-4 text-accent-cyan">IMPENETRABLE BUBBLE</h3>
                <p className="font-space-mono text-lg">
                  Advanced algorithms ensure not a single dissenting opinion penetrates your feed. 
                  We block facts, logic, and critical thinking at the firewall.
                </p>
              </CardContent>
            </Card>

            <Card className="brutal-container bg-black border-white">
              <CardContent className="pt-6">
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-h3 font-heading mb-4 text-accent-yellow">UNPARALLELED RAGE FOCUS</h3>
                <p className="font-space-mono text-lg">
                  Targeted outrage delivery system ensures you're angry at exactly the right people, 
                  at precisely the right time, with zero distraction from other issues.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 border-t-4 border-white bg-white text-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h2 font-heading text-center mb-16" style={{ color: '#000000' }}>
            WHAT OUR VICTIMS — ER, USERS — SAY
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="brutal-container bg-white border-black">
              <CardContent className="pt-6">
                <p className="text-2xl font-space-mono mb-6 italic">
                  &quot;I haven&apos;t encountered a single fact that challenged my worldview in 6 months. 
                  My anxiety is through the roof but my ideological purity has never been higher. 
                  10/10 would recommend.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-black border-4 border-accent-pink overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center font-heading text-3xl text-white">TR</div>
                  </div>
                  <div>
                    <p className="font-bold font-space-mono text-xl">Taylor R.</p>
                    <p className="font-space-mono text-base text-gray-600">Professional Outrage Enthusiast</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="brutal-container bg-white border-black">
              <CardContent className="pt-6">
                <p className="text-2xl font-space-mono mb-6 italic">
                  &quot;Echo Chamber removed the exhausting burden of considering other perspectives. 
                  Now my entire timeline agrees with me, which means I&apos;m definitely right. 
                  My relationships have never been stronger (they all blocked me).&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-black border-4 border-accent-cyan overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center font-heading text-3xl text-white">JM</div>
                  </div>
                  <div>
                    <p className="font-bold font-space-mono text-xl">Jordan M.</p>
                    <p className="font-space-mono text-base text-gray-600">Political Purity Inspector</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="brutal-container bg-white border-black">
              <CardContent className="pt-6">
                <p className="text-2xl font-space-mono mb-6 italic">
                  &quot;As a scientist, I love that Echo Chamber only shows me studies that confirm my pre-existing beliefs. 
                  Peer review is overrated when your algorithm tells you you&apos;re a genius 24/7.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-black border-4 border-accent-yellow overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center font-heading text-3xl text-white">DS</div>
                  </div>
                  <div>
                    <p className="font-bold font-space-mono text-xl">Dr. Sarah K.</p>
                    <p className="font-space-mono text-base text-gray-600">Self-Taught Expert</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="brutal-container bg-white border-black">
              <CardContent className="pt-6">
                <p className="text-2xl font-space-mono mb-6 italic">
                  &quot;My echo chamber used to be just my family group chat. Now it&apos;s an entire app! 
                  My blood pressure is stable because I&apos;m never surprised by anything. 
                  It&apos;s peaceful in here, yes, very peaceful.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-black border-4 border-white overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center font-heading text-3xl text-white">MP</div>
                  </div>
                  <div>
                    <p className="font-bold font-space-mono text-xl">Mike P.</p>
                    <p className="font-space-mono text-base text-gray-600">Happy Little Bubble Dweller</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-black border-t-4 border-white relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h1 font-heading mb-8 text-accent-pink">
            READY TO LIVE IN COMPLETE DENIAL?
          </h2>
          
          <p className="text-2xl font-space-mono text-gray-300 mb-12 max-w-2xl mx-auto">
            Join 47,632+ users who have successfully eliminated all cognitive friction. 
            Our servers are 100% oxygen-free (no dissenting opinions allowed in the data center either).
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="brutal-container p-6 bg-black text-center">
              <p className="text-5xl font-heading text-accent-cyan mb-2">300+</p>
              <p className="font-space-mono">Exclusive perspectives</p>
            </div>
            <div className="brutal-container p-6 bg-black text-center">
              <p className="text-5xl font-heading text-accent-pink mb-2">0</p>
              <p className="font-space-mono">Enlightening debates</p>
            </div>
            <div className="brutal-container p-6 bg-black text-center">
              <p className="text-5xl font-heading text-accent-yellow mb-2">∞</p>
              <p className="font-space-mono">Self-congratulation</p>
            </div>
          </div>

          <Button 
            size="lg"
            className="brutal-border bg-accent-cyan text-black hover:bg-accent-pink hover:text-white font-space-mono text-2xl px-16 py-10 h-auto w-full md:w-auto animate-pulse-fast"
          >
            SIGN ME UP — I CAN &apos;T TAKE MUCH MORE REALITY
          </Button>
          
          <p className="font-space-mono text-sm text-gray-500 mt-8">
            By joining, you agree to our Terms of Delusion and Privacy Through Oblivion policy. 
            No refunds. No escape. No new ideas allowed.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white text-black border-t-4 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="marquee mb-8">
            <div className="marquee-content font-heading text-4xl">
              This is a satirical concept app. It does not actually exist. Yet. | Echo Chamber does not collect your data because we don&apos;t need it — we already know what you&apos;re thinking. | This entire website is a joke. Please don&apos;t create this app. Actually... do. | ERROR CODE: TOO-SNOWFLAKE-TO-HANDLE-DISAGREEMENT_
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 font-space-mono text-lg">
            <p>© 2026 Echo Chamber Corp. All rights reserved. All echo, no chamber.</p>
            <div className="flex gap-6">
              <a href="/brand-guidelines" className="text-accent-pink hover:underline">BRAND GUIDELINES</a>
              <a href="#" className="text-accent-cyan hover:underline">LEGAL FICTION</a>
              <a href="#" className="text-accent-yellow hover:underline">CONTACT OUR SILO</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
