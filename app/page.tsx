import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, Target, Award, CheckCircle } from "lucide-react"
import { Hero, Features, WhySection, Sales, Faq, ReasonSection } from "@/containers"
import { TabProvider } from "@/contexts/TabContext"

export default function Home() {
  return (
    <TabProvider>
      <Hero />
      <WhySection />
      {/* <ReasonSection /> */}
      <Features />
      <Sales />
      <Faq />
    </TabProvider>
  )
}