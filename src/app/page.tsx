"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Sparkles, Smile, Star, Mail } from 'lucide-react';

export default function LuxuryDentistPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="aurora"
      cardStyle="layered-gradient"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="EJ Bartolazo DMD, PC"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Book Appointment",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="EJ Bartolazo DMD, PC - Dentist Specialist"
          description="Your destination for ultra-premium, compassionate dental care in New York City. We combine advanced technology with a patient-first approach to ensure your smile remains healthy and radiant."
          tag="Excellence in Dental Care"
          tagIcon={Sparkles}
          background={{ variant: "glowing-orb" }}
          imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683411.jpg"
          imageAlt="Professional dental clinic environment"
          imagePosition="right"
          kpis={[
            { value: "10+", label: "Years Experience" },
            { value: "5000+", label: "Happy Patients" },
            { value: "99%", label: "Patient Trust" }
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "Our Services", href: "#services" },
            { text: "Book Appointment", href: "#contact" }
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardTwo
          title="Comprehensive Dental Care"
          description="Precision-focused treatments designed for health, function, and aesthetics in a modern, welcoming environment."
          tag="Our Services"
          tagIcon={Smile}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          useInvertedBackground={true}
          products={[
            { id: "1", brand: "Preventative", name: "Teeth Cleaning", price: "Professional", rating: 5, reviewCount: "400+", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-bloody-medical-scalpel_23-2149299250.jpg" },
            { id: "2", brand: "Cosmetic", name: "Teeth Whitening", price: "Radiant", rating: 5, reviewCount: "300+", imageSrc: "http://img.b2bpic.net/free-photo/patient-receiving-dental-treatment_107420-65435.jpg" },
            { id: "3", brand: "Restorative", name: "Dental Implants", price: "Expert", rating: 5, reviewCount: "250+", imageSrc: "http://img.b2bpic.net/free-photo/old-man-sitting-dentist-s-office_1157-19448.jpg" },
            { id: "4", brand: "Orthodontics", name: "Braces", price: "Corrective", rating: 5, reviewCount: "150+", imageSrc: "http://img.b2bpic.net/free-photo/closeup-snapshot-man-s-face-dentist-s-hands-putting-rubber-bands-brackets_651396-3132.jpg" },
            { id: "5", brand: "Cosmetic", name: "Cosmetic Dentistry", price: "Tailored", rating: 5, reviewCount: "500+", imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-happy-beautiful-girl-listens-music-wireless-headphones-shows-peace-vsign_1258-201754.jpg" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Meet Dr. EJ Bartolazo" },
            { type: "image", src: "http://img.b2bpic.net/free-photo/portrait-man-dentist-smiling-with-arms-crossed-dental-clinic_158595-7723.jpg", alt: "Dr. EJ Bartolazo" }
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Contact Dr. Bartolazo", href: "#contact" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Why Patients Trust Us"
          description="We pride ourselves on providing a stress-free experience, backed by years of expert dental practice at the heart of New York City."
          tag="Commitment to Care"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          useInvertedBackground={true}
          features={[
            { title: "Central NYC Location", description: "Conveniently located in Columbus Circle, accessible for busy professionals and families.", imageSrc: "http://img.b2bpic.net/free-photo/stylish-beautiful-spacious-dental-clinic_8353-9586.jpg" },
            { title: "Patient-First Approach", description: "Personalized treatment plans tailored to your specific goals and comfort needs.", imageSrc: "http://img.b2bpic.net/free-photo/young-man-with-dental-braces-dentist-office-sitting-dentist-chair_651396-2256.jpg" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Patient Experiences"
          description="Read why our patients trust us for their comprehensive dental health and smile goals."
          tag="Testimonials"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            { id: "1", name: "Sophia L.", handle: "NYC Resident", testimonial: "The best dental experience I've had. Clean, professional, and very efficient.", imageSrc: "http://img.b2bpic.net/free-photo/smiley-doctor-wearing-white-coat-front-view_23-2149844581.jpg" },
            { id: "2", name: "James K.", handle: "Business Exec", testimonial: "Fantastic care and very modern facility. Dr. Bartolazo is highly skilled.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-doctor-with-uniform-using-laptop-cabinet-working-checkup-appointments-desk-health-specialist-with-stethoscope-helping-with-prescription-medicine-treatment_482257-39448.jpg" },
            { id: "3", name: "Maria P.", handle: "Local Patient", testimonial: "I finally found a dentist I'm not afraid to visit. Exceptional staff and service.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-senior-entrepreneur_1098-15359.jpg" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Appointment"
          tagIcon={Mail}
          title="Book Your Visit Today"
          description="We look forward to welcoming you to our clinic. Contact us directly or use the booking link below for a seamless scheduling experience."
          background={{ variant: "plain" }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/city-night-with-architecture-vibrant-lights_23-2149836932.jpg"
          imageAlt="Clinic entrance"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="EJ Bartolazo DMD, PC"
          copyrightText="© 2025 EJ Bartolazo DMD, PC. All Rights Reserved."
          columns={[
            { title: "Navigation", items: [{ label: "Home", href: "#hero" }, { label: "Services", href: "#services" }, { label: "Contact", href: "#contact" }] },
            { title: "Contact Info", items: [{ label: "12122653224", href: "tel:12122653224" }, { label: "ejbdmd@gmail.com", href: "mailto:ejbdmd@gmail.com" }, { label: "330 W 58th St #205, NYC", href: "#" }] },
            { title: "Hours", items: [{ label: "Mon-Tue: 9AM-5PM", href: "#" }, { label: "Wed-Fri: 9AM-5PM", href: "#" }, { label: "Sat-Sun: Closed", href: "#" }] },
            { title: "Socials", items: [{ label: "Facebook", href: "https://www.facebook.com/columbuscircledentist/" }] }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}