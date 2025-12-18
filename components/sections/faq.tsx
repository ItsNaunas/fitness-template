'use client';

import { useState } from 'react';

import { motion, AnimatePresence, easeInOut } from 'framer-motion';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import { Webhook } from 'lucide-react';

import CtaPrimary from '@/components/cta-primary';
import Section from '@/components/section';
import Container from '@/components/container';

const data = [
  {
    id: '1',
    question: 'How long does it take to see results from YouTube inbound?',
    answer:
      'Most clients start seeing qualified leads within 60-90 days. The timeline depends on your content consistency, positioning clarity, and how well your offer aligns with your content. We focus on quality over quantity—better to have 10 perfect-fit leads than 100 tire-kickers.',
  },
  {
    id: '2',
    question: 'Do I need to post daily or chase views?',
    answer:
      'No. This system is not about vanity metrics. We focus on strategic content that pre-sells prospects before they even book a call. Quality positioning beats daily posting every time. Most successful clients post 1-2 times per week with content designed to attract buyers, not just viewers.',
  },
  {
    id: '3',
    question: 'What if I am not comfortable on camera?',
    answer:
      'If you sell high-ticket B2B services, showing your face is non-negotiable. Authority requires visibility. However, we work with you to find your authentic style—you do not need to be a performer, just genuine. Most founders find their confidence grows once they see the quality of leads coming in.',
  },
  {
    id: '4',
    question: 'How is this different from hiring a video editor or content agency?',
    answer:
      'Most agencies optimize for views and engagement. We optimize for booked sales calls. Every piece of content is strategically positioned to move prospects from video to call. This is a sales system disguised as a content channel, not a branding exercise.',
  },
  {
    id: '5',
    question: 'What if YouTube does not work for my industry?',
    answer:
      'If your ideal clients are on YouTube (and most B2B decision-makers are), it will work. The question is whether you are willing to show your face, be consistent, and follow a proven system. We have worked with consultants, agencies, coaches, and service providers across industries. The principles are universal.',
  },
  {
    id: '6',
    question: 'Can I cancel or pause the program anytime?',
    answer:
      'Yes. There are no long-term contracts. However, YouTube inbound is a long-term strategy—the clients who see the best results commit to the process for at least 6-12 months. Building authority and trust takes time, but the compound effect is powerful.',
  },
];

export default function Faq() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const handleValueChange = (value: string[]) => {
    setOpenItems(value);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        easeInOut,
      },
    },
  };

  return (
    <Section id="faq" variant="muted">
      <Container>
        <div className="flex w-full flex-col items-center justify-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="bg-gradient-to-br from-transparent via-primary to-transparent bg-clip-text pb-2 text-3xl leading-snug font-medium text-transparent sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Find quick answers to common questions about our services and features.
          </p>
        </motion.div>

        {/* FAQ Accordion - Single Column, Centered */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10 w-full max-w-3xl border-b pb-10"
        >
          <Accordion
            type="multiple"
            value={openItems}
            onValueChange={handleValueChange}
            className="flex flex-col gap-4"
          >
            {data.map((faq) => (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`p-1 ${
                  openItems.includes(faq.id)
                    ? 'bg-primary/20 border-primary/30 shadow-[0_0_20px_3px_rgba(0,255,0,0.15)]'
                    : 'hover:border-primary/30 hover:bg-gradient-to-bl hover:from-primary/5 hover:shadow-[0_0_20px_3px_rgba(0,255,0,0.15)]'
                } h-fit rounded-md border`}
              >
                <AccordionItem
                  value={faq.id}
                  className={`bg-background group rounded-sm border px-5 ${
                    openItems.includes(faq.id)
                      ? 'border-primary/30 bg-gradient-to-t from-primary/10'
                      : 'hover:border-primary/30'
                  } shadow-none transition-all duration-700`}
                >
                  <AccordionTrigger className="group cursor-pointer hover:no-underline [&>svg]:hidden">
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`text-left text-lg font-medium ${
                          openItems.includes(faq.id)
                            ? 'text-primary'
                            : 'group-hover:text-primary'
                        } transition-all duration-700`}
                      >
                        {faq.question}
                      </span>
                      <div className="ml-4 shrink-0">
                        <AnimatePresence>
                          <motion.div
                            key="minus"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Webhook
                              className={`size-6 ${
                                openItems.includes(faq.id)
                                  ? 'animate-spin'
                                  : 'group-hover:animate-spin'
                              } text-primary`}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent
                    className={`border-t border-dashed ${
                      openItems.includes(faq.id)
                        ? 'border-primary/50'
                        : 'group-hover:border-primary/50'
                    } pt-4`}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="text-muted-foreground leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA Repeat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <CtaPrimary location="faq" text="Book a Free Strategy Call" />
        </motion.div>
        </div>
      </Container>
    </Section>
  );
}
