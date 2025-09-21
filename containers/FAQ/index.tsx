"use client"
import React, { useState } from 'react'
import { 
  Mail, 
  GraduationCap, 
  Flag, 
  DollarSign, 
  Shield, 
  CreditCard, 
  Handshake, 
  Plug, 
  User,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

const faqData = [
  {
    id: 1,
    question: "How can I contact customer support?",
    answer: "You can reach our customer support team via email, phone, or through our online chat service available on our website.",
    icon: Mail
  },
  {
    id: 2,
    question: "Are there training resources available for new users?",
    answer: "Absolutely! We provide a range of training resources including webinars, video tutorials, and comprehensive documentation to help new users get up to speed quickly.",
    icon: GraduationCap
  },
  {
    id: 3,
    question: "What types of businesses can benefit from your services?",
    answer: "Our solutions are designed for a wide range of businesses, including banks, credit unions, fintech companies, and any organization looking to streamline their HR operations.",
    icon: Flag
  },
  {
    id: 4,
    question: "Are there any hidden fees?",
    answer: "No, we believe in transparency. All fees will be clearly outlined in your service agreement. You will not encounter any hidden charges.",
    icon: DollarSign
  },
  {
    id: 5,
    question: "What measures are in place to protect customer data?",
    answer: "We implement robust security measures including data encryption, secure access controls, and compliance with industry standards.",
    icon: Shield
  },
  {
    id: 6,
    question: "How secure are your digital solutions?",
    answer: "Our solutions adhere to the highest security standards, including encryption and multi-factor authentication, to protect customer data and ensure compliance.",
    icon: Shield
  },
  {
    id: 7,
    question: "What types of payment methods do you support?",
    answer: "We support various payment methods, including credit/debit cards, ACH transfers, and instant payments for seamless transactions.",
    icon: CreditCard
  },
  {
    id: 8,
    question: "What services do you offer?",
    answer: "We provide a range of services, including digital HR solutions, employee management, payroll processing, risk management, and compliance tools.",
    icon: Handshake
  },
  {
    id: 9,
    question: "Can your software integrate with existing systems?",
    answer: "Yes, our solutions are designed to seamlessly integrate with various legacy systems and third-party applications.",
    icon: Plug
  },
  {
    id: 10,
    question: "How do I get started with BeneHR?",
    answer: "To get started, you can sign up for a free trial on our website. Once registered, you will have access to our onboarding resources and customer support.",
    icon: User
  }
]

export const Faq = () => {
  const [showAll, setShowAll] = useState(false)
  const initialDisplayCount = 4
  const displayedFaqs = showAll ? faqData : faqData.slice(0, initialDisplayCount)

  return (
    <section id='faq' className='py-16 px-4 sm:px-6 lg:px-8 bg-background'>
      <div className='max-w-7xl mx-auto px-8 lg:px-16'>
        {/* Header Section */}
        <div className='text-center mb-12'>
          <p className='text-sm font-medium text-primary mb-2'>FAQ</p>
          <h2 className='text-3xl sm:text-4xl font-bold text-foreground mb-4'>
            Frequently Asked Questions
          </h2>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            We compiled a list of answers to address your most pressing questions regarding our Services.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className='grid md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
          {displayedFaqs.map((item, index) => {
            const IconComponent = item.icon
            return (
              <div 
                key={item.id} 
                className='flex gap-4 p-6 rounded-lg hover:bg-card/50 transition-colors duration-200'
              >
                {/* Icon */}
                <div className='flex-shrink-0 w-12 h-12 bg-muted rounded-lg flex items-center justify-center'>
                  <IconComponent className='w-6 h-6 text-muted-foreground' />
                </div>
                
                {/* Content */}
                <div className='flex-1 space-y-2'>
                  <h3 className='text-lg font-semibold text-foreground'>
                    {item.question}
                  </h3>
                  <p className='text-muted-foreground leading-relaxed'>
                    {item.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Show More/Less Button */}
        {faqData.length > initialDisplayCount && (
          <div className='text-center mt-12'>
            <button
              onClick={() => setShowAll(!showAll)}
              className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium'
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className='w-4 h-4' />
                </>
              ) : (
                <>
                  Show More Questions
                  <ChevronDown className='w-4 h-4' />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
