export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  priceRange?: string;
  duration?: string;
}

export const services: ServiceDetail[] = [
  {
    id: "lashes-and-brows",
    slug: "lashes-and-brows",
    title: "Lashes & Brows",
    shortDescription: "Precision framing for your natural features. Wake up flawless.",
    fullDescription: "Our signature lash and brow services are designed for the modern woman who demands effortless elegance. Using premium materials and advanced mapping techniques, we create completely bespoke shapes that complement your unique facial structure, ensuring a hyper-realistic, luxurious finish that lasts without the daily hassle.",
    heroImage: "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Starting at ₦15,000",
    duration: "1h 30m",
    process: [
      { title: "Consultation & Mapping", description: "We analyze your facial structure and discuss your desired look to craft a completely bespoke shape tailored to you." },
      { title: "Preparation", description: "Gentle cleansing and preparation of the eye area using hypoallergenic, premium products." },
      { title: "The Procedure", description: "Meticulous application or styling by certified artists, focusing on individual hair naturalism." },
      { title: "Aftercare Guidance", description: "Detailed instructions and premium aftercare kits to ensure longevity and health." }
    ],
    faqs: [
      { question: "How long do the results last?", answer: "Typically 4-6 weeks depending on your natural hair growth cycle and adherence to aftercare." },
      { question: "Is the procedure painful?", answer: "Not at all. Most clients find the experience deeply relaxing and often fall asleep!" },
      { question: "Can I wear makeup afterwards?", answer: "We recommend avoiding makeup directly on the treated area for at least 24 hours." }
    ]
  },
  {
    id: "semi-permanent-tattoos",
    slug: "semi-permanent-tattoos",
    title: "Semi-Permanent Tattoos",
    shortDescription: "Subtle, micro-pigmentation for lips, brows, and subtle artistry.",
    fullDescription: "Achieve the 'I woke up like this' look every single day. Our semi-permanent makeup techniques (including lip blush and microblading) deposit high-quality, cruelty-free pigments into the upper layers of the skin. The result is a soft, natural wash of color and definition that enhances—never overpowers.",
    heroImage: "https://images.unsplash.com/photo-1611604548018-d56bbd85d681?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Starting at ₦40,000",
    duration: "2h - 3h",
    process: [
      { title: "Detailed Consultation", description: "Discussing skin undertones, selecting the perfect custom pigment blend, and outlining the shape." },
      { title: "Numbing", description: "Application of a high-grade topical anesthetic for a completely comfortable experience." },
      { title: "Pigmentation & Artistry", description: "Gentle pigment deposit using sterile, state-of-the-art micro-needling systems." },
      { title: "The Perfecting Session", description: "A complimentary follow-up 4-6 weeks later to ensure perfect retention and hue." }
    ],
    faqs: [
      { question: "Does it hurt?", answer: "We use a highly effective two-step numbing process to ensure your total comfort. Most rate it a 2/10." },
      { question: "How long does it last?", answer: "1 to 3 years depending on skin type, lifestyle, and sun exposure." },
      { question: "What is the healing process like?", answer: "The color will appear darker for the first few days, then gently flake, revealing a softer, natural healed result in about a week." }
    ]
  },
  {
    id: "permanent-tattoos",
    slug: "permanent-tattoos",
    title: "Permanent Tattoos",
    shortDescription: "Fine-line aesthetic tattoos executed with absolute precision.",
    fullDescription: "Specializing in fine-line, delicate permanent body art. Whether it's a meaningful script, a floral piece, or minimalist geometric designs, our studio adheres strictly to international sterile protocols, delivering art that heals beautifully and ages gracefully along with you.",
    heroImage: "https://images.unsplash.com/photo-1598371839696-5e5bb00fc538?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Quoted upon design",
    duration: "Varies",
    process: [
      { title: "Design & Placement", description: "Collaborative design iteration and stencil placement to find the exact perfect flow with your anatomy." },
      { title: "Sterilization Check", description: "Opening single-use, pre-sterilized equipment in front of you." },
      { title: "The Art", description: "Precise execution of the design in a calm, focused, private environment." },
      { title: "Healing Protocol", description: "Application of specialized healing film and detailed long-term care instructions." }
    ],
    faqs: [
      { question: "Do you configure custom designs?", answer: "Yes, every piece is custom drafted for the specific client." },
      { question: "Can I bring a reference image?", answer: "Absolutely. We use your references as a jumping-off point to create something unique to the Cora's aesthetic." }
    ]
  },
  {
    id: "fashion-braces",
    slug: "fashion-braces",
    title: "Fashion Braces",
    shortDescription: "Aesthetic dental elevation. Stand out with a brighter, styled smile.",
    fullDescription: "Make your smile your ultimate accessory. Our fashion braces are purely cosmetic, safely adhered without drilling or damage to the enamel. Available in an array of premium colors and Swarovski crystals, giving you that high-end editorial look exactly when you want it.",
    heroImage: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Starting at ₦25,000",
    duration: "45m",
    process: [
      { title: "Smile Assessment", description: "Checking suitability and discussing the stylistic options (colors vs. crystals)." },
      { title: "Non-Invasive Prep", description: "Gentle cleaning of the enamel surface to ensure secure, temporary adhesion." },
      { title: "Application", description: "Safe, precision attachment using cosmetic-grade dental composites." },
      { title: "Final Polish", description: "Ensuring comfort, checking bite, and delivering care instructions." }
    ],
    faqs: [
      { question: "Are they safe for my teeth?", answer: "Yes. They are purely cosmetic, applied to the surface, and removed easily without damaging the enamel." },
      { question: "How long can I wear them?", answer: "They can last for several weeks or months, depending on dietary habits and care." },
      { question: "Can I eat normally?", answer: "Mostly yes, though we recommend avoiding extremely hard or sticky foods to ensure longevity." }
    ]
  },
  {
    id: "brow-lamination-tinting",
    slug: "brow-lamination-tinting",
    title: "Brow Lamination & Tinting",
    shortDescription: "Full, fluffy, lifted brows instantly. The ultimate model off-duty look.",
    fullDescription: "The secret to perfectly styled, fuller-looking brows every day. Brow lamination sets your natural brow hairs in a uniform, lifted direction, hiding small gaps and giving the illusion of major growth. Paired with a custom tint, the result is sharp, editorial, and utterly flawless.",
    heroImage: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Starting at ₦12,000",
    duration: "1h",
    process: [
      { title: "Consultation & Prep", description: "Assessing brow texture and discussing desired fullness and color depth." },
      { title: "Lamination Solutions", description: "Applying gentle forming solutions to soften and restructure the hair cuticles." },
      { title: "Custom Tinting", description: "Applying a specifically blended color tailored to your hair and skin undertones." },
      { title: "Nourishing Oil Finish", description: "Conditioning the brows with a hydrating Keratin treatment for a glossy finish." }
    ],
    faqs: [
      { question: "How long does lamination last?", answer: "Usually 6-8 weeks, roughly following the natural growth cycle of your brow hairs." },
      { question: "Can I get them wet?", answer: "You must keep them completely dry and avoid steam for the first 24 hours." },
      { question: "Who is it best for?", answer: "Anyone looking to tame unruly hairs, hide gaps, or simply achieve a fuller, feathery aesthetic without makeup." }
    ]
  },
  {
    id: "training-academy",
    slug: "training-academy",
    title: "The Academy",
    shortDescription: "Elevate your career. Professional beauty skills certification.",
    fullDescription: "Cora's Academy is a premier training facility for driven individuals ready to dominate the luxury beauty industry. We provide intensive, hands-on masterclasses covering our signature techniques, sterile protocols, and business acumen. Graduate with the skills and confidence to command premium prices.",
    heroImage: "https://images.unsplash.com/photo-1516975080661-46abcf906662?auto=format&fit=crop&q=80&w=1500",
    priceRange: "Varies per curriculum",
    duration: "1 Day - 4 Weeks",
    process: [
      { title: "Theoretical Foundations", description: "Deep dive into anatomy, color theory, sterilization protocols, and client handling." },
      { title: "Instructor Demos", description: "Watch our master artists perform signature techniques up-close with detailed narration." },
      { title: "Hands-on Practice", description: "Supervised practice on premium synthetic skins before advancing to live models." },
      { title: "Certification & Beyond", description: "Receive official certification and ongoing mentor support as you build your own business." }
    ],
    faqs: [
      { question: "Do I need prior experience?", answer: "No, we offer courses designed for complete beginners as well as advanced masterclasses for established artists." },
      { question: "Are kits included?", answer: "Yes, our comprehensive courses come with professional starter kits containing the exact premium tools we use in the studio." },
      { question: "Do you offer post-graduation support?", answer: "Absolutely. We pride ourselves on cultivating a community and offer ongoing mentorship to our alumni." }
    ]
  }
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
