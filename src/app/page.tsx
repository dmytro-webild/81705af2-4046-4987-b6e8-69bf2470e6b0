"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Clock, Smile } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Projects",
          id: "projects",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Decorize U"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Mastering the Art of Interior Engineering"
      description="Decorize U bridges the gap between sophisticated aesthetics and structural precision for high-end residential and commercial spaces."
      testimonials={[
        {
          name: "Eleanor Vance",
          handle: "@eleanorv",
          testimonial: "The precision they brought to my home is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/candid-construction-worker-relaxing-with-cup-coffee_329181-3751.jpg",
        },
        {
          name: "Arthur P.",
          handle: "@arthurp",
          testimonial: "Professional, reliable, and incredibly elegant results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-with-laptop-table_23-2147744891.jpg",
        },
        {
          name: "Claire W.",
          handle: "@clairew",
          testimonial: "Transformed our office into a functional work of art.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/office-workers-with-documents_23-2147668774.jpg",
        },
        {
          name: "James H.",
          handle: "@jamesh",
          testimonial: "Engineering integrity that truly sets them apart.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/building-with-multiple-floors_250224-43.jpg",
        },
        {
          name: "Sophia L.",
          handle: "@sophial",
          testimonial: "Seamless integration of structure and beauty.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/sheets-filing-cabinet_116123-1.jpg",
        },
      ]}
      buttons={[
        {
          text: "View Our Projects",
          href: "#projects",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/view-modern-futuristic-work-space-with-furniture_23-2151797641.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/stylish-woman-clean-urban-environment_23-2149011436.jpg",
          alt: "Happy client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-clean-urban-environment_23-2149011425.jpg",
          alt: "Happy client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/candid-construction-worker-relaxing-with-cup-coffee_329181-3751.jpg",
          alt: "Happy client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/couple-with-laptop-table_23-2147744891.jpg",
          alt: "Happy client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/office-workers-with-documents_23-2147668774.jpg",
          alt: "Happy client 5",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Our Engineering Philosophy"
      metrics={[
        {
          label: "Projects Completed",
          value: "250+",
          icon: Award,
        },
        {
          label: "Years Experience",
          value: "15+",
          icon: Clock,
        },
        {
          label: "Client Satisfaction",
          value: "98%",
          icon: Smile,
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Space Planning",
          author: "Decorize U",
          description: "Maximizing utility through intelligent design layout and spatial analysis.",
          tags: [
            "Strategy",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-unusual-shaped-glass-hourglass-vintage-lamp-blurred-background_169016-15724.jpg",
        },
        {
          id: "2",
          title: "Structural Consults",
          author: "Decorize U",
          description: "Integrated engineering reviews to ensure every renovation remains structurally sound.",
          tags: [
            "Engineering",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-drafts-rulers_23-2147785544.jpg",
        },
        {
          id: "3",
          title: "Material Selection",
          author: "Decorize U",
          description: "Curated material sourcing focusing on sustainability and long-term durability.",
          tags: [
            "Materials",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-interior-beautiful-kitchen-studio_651396-1984.jpg",
        },
      ]}
      title="Precision Design Solutions"
      description="We blend creative interior vision with structural engineering to create spaces that are both beautiful and safe."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Modern Villa Renovation",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-doing-daily-activities-minimal-decorated-room_23-2150407587.jpg",
        },
        {
          id: "p2",
          name: "Corporate HQ Design",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/workplace-draftsman_23-2147785624.jpg",
        },
        {
          id: "p3",
          name: "Penthouse Interior Build",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-modern-building-modern-architecture_181624-21692.jpg",
        },
        {
          id: "p4",
          name: "Historic Home Restoration",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-bathtub-with-faucet_1203-1500.jpg",
        },
        {
          id: "p5",
          name: "Luxury Retail Space",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/warm-pendant-lamp-cozy-bedroom-soft-glow_169016-70924.jpg",
        },
        {
          id: "p6",
          name: "Executive Suite Re-design",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-working-as-real-estate-agent_23-2151064868.jpg",
        },
      ]}
      title="Our Signature Portfolio"
      description="A curated selection of our most recent luxury engineering and design transformations."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15%",
          description: "Average project cost savings via optimized materials",
        },
        {
          id: "m2",
          value: "45d",
          description: "Average project timeline from conception to completion",
        },
        {
          id: "m3",
          value: "100%",
          description: "Compliance with regional architectural standards",
        },
      ]}
      title="Efficiency Metrics"
      description="Our project management workflow ensures transparency and speed."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          handle: "@sarah_m",
          testimonial: "Transformed our living space beyond expectations.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-couch-eating-front-laptop_23-2148751492.jpg",
        },
        {
          id: "t2",
          name: "John Doe",
          handle: "@johnd",
          testimonial: "The engineering team was top tier.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-builder-uniform-yellow-background_140725-112478.jpg",
        },
        {
          id: "t3",
          name: "Emily R.",
          handle: "@emilyr",
          testimonial: "Professional and aesthetically stunning work.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-female-employee-stand-desk-office-look-distance-thinking-visualizing-career-success-happy-businesswoman-plan-dream-workplace-business-vision-concept_657921-378.jpg",
        },
        {
          id: "t4",
          name: "Mark S.",
          handle: "@marks",
          testimonial: "Great attention to detail and timelines.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-competitive-employee_1098-2870.jpg",
        },
        {
          id: "t5",
          name: "Anna K.",
          handle: "@annak",
          testimonial: "Simply the best design engineering firm.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-concept-happy-young-man-searching-home-rent-holding-house-paper-maket-smiling-st_1258-160610.jpg",
        },
      ]}
      showRating={true}
      title="Client Stories"
      description="What our clients say about the Decorize U experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How does interior engineering differ from interior design?",
          content: "Interior engineering prioritizes structural safety and functionality alongside aesthetics.",
        },
        {
          id: "q2",
          title: "Do you work with residential clients?",
          content: "Yes, we specialize in high-end residential luxury transformations.",
        },
        {
          id: "q3",
          title: "What is the typical project duration?",
          content: "Projects usually range from 3 to 12 months depending on complexity.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Clarifying our design engineering process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Start Your Design Journey"
      description="Let's engineer your dream space together. Reach out for a consultation."
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/front-view-male-builder-with-plan-his-hands-blue-background-engineer-skyscraper-architecture-building-job_140725-155226.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Work",
              href: "#projects",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Planning",
              href: "#features",
            },
            {
              label: "Engineering",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Decorize U"
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
