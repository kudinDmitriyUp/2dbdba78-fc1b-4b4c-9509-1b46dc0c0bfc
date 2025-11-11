"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardFive from '@/components/sections/feature/FeatureCardFive';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { BarChart3, BookOpen, Cloud, DollarSign, Github, Linkedin, MessageSquare, PieChart, Shield, Smartphone, Sparkles, Star, Target, TrendingUp, Twitter, Users, Zap, Award, Rocket, Dribbble } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="large"
      sizing="small"
      background="gradientBars"
      cardStyle="glass-elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Team", id: "team" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="SaaS Platform"
          button={{ text: "Get Started", href: "contact" }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="SaaS Platform"
          description="Streamline your business operations with our comprehensive suite of tools designed for modern teams"
          buttons={[
            { text: "Start Free Trial", href: "contact" },
            { text: "Watch Demo", href: "about" }
          ]}
          imageSrc="https://pixabay.com/get/g822a2704d1646a3201b9775ece852258acfc59be4d44bc3781d9176ed5c2a9b5c455a945005c3a16ce6c80469d33d344d50d06313eff9a2e48a35817311b99fd_1280.jpg"
          imageAlt="Modern office workspace"
        />
      </div>
      
      <div id="about" data-section="about">
        <SplitAbout
          title="Why Choose Our Platform"
          description="We empower businesses with cutting-edge technology and seamless integrations that scale with your growth"
          tag="About Us"
          tagIcon={Target}
          bulletPoints={[
            {
              title: "Advanced Analytics",
              description: "Get deep insights into your business performance with real-time data and customizable dashboards",
              icon: TrendingUp
            },
            {
              title: "Seamless Integration",
              description: "Connect with over 100+ popular tools and services without any technical complexity",
              icon: Zap
            },
            {
              title: "Enterprise Security",
              description: "Bank-level security with end-to-end encryption and compliance with industry standards",
              icon: Shield
            }
          ]}
          imageSrc="https://pixabay.com/get/g01d376ad9660779e02afce44fbb50f18eebf8af2ed7aecb68219426d8a26c2b5abba423cd4ea456fdee3ef20c5346968aefe95f900fbf53b14d154429f3ad011_1280.jpg"
          imageAlt="Team collaborating in modern office"
          imagePosition="right"
          textboxLayout="default"
          buttons={[{ text: "Learn More", href: "features" }]}
        />
      </div>
      
      <div id="features" data-section="features">
        <FeatureCardFive
          title="Powerful Features"
          description="Everything you need to run your business efficiently and scale without limits"
          tag="Features"
          tagIcon={Sparkles}
          features={[
            { title: "Advanced Analytics", icon: BarChart3 },
            { title: "Team Collaboration", icon: Users },
            { title: "Mobile Access", icon: Smartphone },
            { title: "Data Visualization", icon: PieChart },
            { title: "Cloud Storage", icon: Cloud }
          ]}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          showIconBoxBackground={true}
        />
      </div>
      
      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your team size and grow as you scale"
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "starter",
              price: "$19/month",
              name: "Starter Plan",
              buttons: [
                { text: "Start Free Trial", href: "contact" },
                { text: "Contact Sales", href: "contact" }
              ],
              features: [
                "Up to 5 team members",
                "10GB storage",
                "Basic analytics",
                "Email support",
                "Core integrations"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$49/month",
              name: "Professional Plan",
              buttons: [
                { text: "Start Free Trial", href: "contact" },
                { text: "Contact Sales", href: "contact" }
              ],
              features: [
                "Up to 25 team members",
                "100GB storage",
                "Advanced analytics",
                "Priority support",
                "All integrations",
                "Custom workflows"
              ]
            },
            {
              id: "enterprise",
              price: "$99/month",
              name: "Enterprise Plan",
              buttons: [
                { text: "Contact Sales", href: "contact" },
                { text: "Schedule Demo", href: "contact" }
              ],
              features: [
                "Unlimited team members",
                "1TB storage",
                "Premium analytics",
                "24/7 phone support",
                "Custom integrations",
                "Dedicated account manager"
              ]
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>
      
      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Team"
          description="The passionate people behind our innovative platform"
          tag="Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO & Founder",
              imageSrc: "https://pixabay.com/get/gd4666434eaa09b86c8419a6681f6787a378018eeb188bbdf1424aa5fa5287dc3413f5d6322d1521be94a1e89ac877f6becb4bbd6956104981e5bc7fb51246517_1280.jpg",
              imageAlt: "Sarah Johnson, CEO",
              socialLinks: [
                { icon: "Linkedin", url: "https://linkedin.com/in/sarah-johnson" },
                { icon: "Twitter", url: "https://twitter.com/sarah_johnson" }
              ]
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "CTO",
              imageSrc: "https://pixabay.com/get/g31882c60134421015fb087b0aeceab196a2902e7bb525d345f706595b0111ccf02952b146d2d5053fa555cbad085c8a45e435288e3cb35f58be03d2de08cc18e_1280.jpg",
              imageAlt: "Michael Chen, CTO",
              socialLinks: [
                { icon: "Github", url: "https://github.com/michael-chen" },
                { icon: "Linkedin", url: "https://linkedin.com/in/michael-chen" }
              ]
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Head of Design",
              imageSrc: "https://pixabay.com/get/g755703c613732bfbf43ef4597723906cafc9a9a5496afce7e4efed15a27196a91415abd5f4017e4b2040aa6405cf57988ba734e53823259711f32811be8c74e5_1280.jpg",
              imageAlt: "Emily Rodriguez, Design Lead",
              socialLinks: [
                { icon: "Dribbble", url: "https://dribbble.com/emily-rodriguez" },
                { icon: "Linkedin", url: "https://linkedin.com/in/emily-rodriguez" }
              ]
            },
            {
              id: "4",
              name: "David Kim",
              role: "VP Marketing",
              imageSrc: "https://pixabay.com/get/g67fcc0363ab2163209636a3d17da239525d4a1bbd49d9551fe3d3b9ac11390213743be92f23f7ae95579b74cf892b286718a2cad4da6bd1ef56b362bfddf5373_1280.jpg",
              imageAlt: "David Kim, Marketing VP",
              socialLinks: [
                { icon: "Twitter", url: "https://twitter.com/david_kim_marketing" },
                { icon: "Linkedin", url: "https://linkedin.com/in/david-kim-marketing" }
              ]
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Join thousands of satisfied customers who trust our platform"
          tag="Testimonials"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Jennifer Walsh",
              role: "Operations Director",
              testimonial: "This platform has completely transformed how we manage our business processes. The analytics features are incredibly powerful and user-friendly.",
              imageSrc: "https://pixabay.com/get/g12146dc38cd096bd376feb3c06977d1abc06a6f31876e3f8ceac624c1ffbb6a59291c77ea79969b731c73bc02afc7bdb114725f938225d5b772deefe4596f9e9_1280.jpg",
              imageAlt: "Jennifer Walsh"
            },
            {
              id: "2",
              name: "Robert Martinez",
              role: "Startup Founder",
              testimonial: "The seamless integrations saved us months of development time. We went from prototype to production in record time.",
              imageSrc: "https://pixabay.com/get/gc19dff59113040fa6098674ae8e22c9146a88c735cfdc2e575e7a5c49a0c14db1ca02f67e70119e3ec3e428c601a3afdbc3e59b7384978060b0692cd1f6cd0b8_1280.jpg",
              imageAlt: "Robert Martinez"
            },
            {
              id: "3",
              name: "Lisa Thompson",
              role: "Product Manager",
              testimonial: "The team collaboration features are outstanding. Our remote team has never been more synchronized and productive.",
              imageSrc: "https://pixabay.com/get/gf5a0ba71ab78b91a2eb7ae790fb5d9f59b4cb046cc63e19fd714fd1933c0b38a901ac218709a1040e0e5e0ecbb0346d99b7aba509daf208a874fe3779cbc0139_1280.jpg",
              imageAlt: "Lisa Thompson"
            },
            {
              id: "4",
              name: "James Wilson",
              role: "Enterprise Client",
              testimonial: "The enterprise security features give us complete peace of mind. The support team is also incredibly responsive.",
              imageSrc: "https://pixabay.com/get/g218a9c90e464d1639a2c9b4bd782335a437577f55e6d8633bca360a4d1766267cc323c83f5185372ed21522f5108e601a38a2444968908bf7647196a64dafc1c_1280.jpg",
              imageAlt: "James Wilson"
            },
            {
              id: "5",
              name: "Maria Garcia",
              role: "Small Business Owner",
              testimonial: "As a small business, the pricing is perfect for us. We get enterprise-level features at an affordable price point.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32m5rRdd38TAyU0DZCqvrl288SF/tmp/small-business-owner-woman-1762855820634-09b4e50a.jpg",
              imageAlt: "Maria Garcia"
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>
      
      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Companies"
          description="Join thousands of companies that rely on our platform"
          tag="Trusted By"
          tagIcon={Award}
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
          textboxLayout="default"
          speed={40}
          showCard={true}
        />
      </div>
      
      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Latest Insights"
          description="Stay updated with the latest trends, tips, and insights from our team"
          tag="Blog"
          tagIcon={BookOpen}
          blogs={[
            {
              id: "1",
              category: "Productivity",
              title: "10 Ways to Boost Team Productivity",
              excerpt: "Discover proven strategies to help your team work more efficiently and achieve better results",
              imageSrc: "https://pixabay.com/get/g326d45a279201312b1f3d5fda6253831864ba3ff829b1304b8b9a6fc0c708a223c6156d0196ad0398defd22b663e212c3334f652a5d3ee5eb64e21a1d426cd54_1280.jpg",
              imageAlt: "Team productivity workspace",
              authorName: "Sarah Johnson",
              authorAvatar: "https://pixabay.com/get/gd4666434eaa09b86c8419a6681f6787a378018eeb188bbdf1424aa5fa5287dc3413f5d6322d1521be94a1e89ac877f6becb4bbd6956104981e5bc7fb51246517_1280.jpg",
              date: "15 Jan 2025"
            },
            {
              id: "2",
              category: "Growth",
              title: "Scaling Your SaaS Business",
              excerpt: "Essential tips and strategies for growing your SaaS business from startup to enterprise",
              imageSrc: "https://pixabay.com/get/g89557ac8efc2fdbabb33e070aaa8ce49334e362c202527041dd6e7912cae2f87c2471b7c94ebb9b94c7bfba4a6085ddc06a35eea7eb13ce6e5312f84222898e2_1280.jpg",
              imageAlt: "Business growth meeting",
              authorName: "Michael Chen",
              authorAvatar: "https://pixabay.com/get/g31882c60134421015fb087b0aeceab196a2902e7bb525d345f706595b0111ccf02952b146d2d5053fa555cbad085c8a45e435288e3cb35f58be03d2de08cc18e_1280.jpg",
              date: "12 Jan 2025"
            },
            {
              id: "3",
              category: "Technology",
              title: "The Future of Business Automation",
              excerpt: "Explore upcoming trends and technologies that will shape the future of business operations",
              imageSrc: "https://pixabay.com/get/g38bbb6a040b1c6e9228c7e733922e62e7c3256c858edc95203286f522b818dc905a1e6f86b876f01e34e4a369f95320bdd8bcd4716f41701387a87d1f32a1a33_1280.jpg",
              imageAlt: "Technology trends 2025",
              authorName: "Emily Rodriguez",
              authorAvatar: "https://pixabay.com/get/g755703c613732bfbf43ef4597723906cafc9a9a5496afce7e4efed15a27196a91415abd5f4017e4b2040aa6405cf57988ba734e53823259711f32811be8c74e5_1280.jpg",
              date: "10 Jan 2025"
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get Started"
          tagIcon={Rocket}
          title="Ready to Transform Your Business?"
          description="Join thousands of companies using our platform to streamline operations and boost productivity"
          imageSrc="https://pixabay.com/get/g71395cdc5298e09208efcd448936028c87558dc0499c82f910d653fb7261ae91009ae0740af0fa4e2b54fdac5087c598d02c87cbf0493406585869ce202d0e32_1280.jpg"
          imageAlt="Customer support team"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Start Free Trial"
          termsText="Start your 14-day free trial. No credit card required. Cancel anytime."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="SaaS Platform"
          columns={[
            {
              title: "Product",
              items: [
                { label: "Features", href: "features" },
                { label: "Pricing", href: "pricing" },
                { label: "Integrations", href: "features" },
                { label: "API", href: "#" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About", href: "about" },
                { label: "Team", href: "team" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Resources",
              items: [
                { label: "Blog", href: "#" },
                { label: "Documentation", href: "#" },
                { label: "Help Center", href: "#" },
                { label: "Community", href: "#" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Security", href: "#" },
                { label: "Compliance", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: "Twitter",
              href: "https://twitter.com/saasplatform",
              ariaLabel: "Twitter"
            },
            {
              icon: "Linkedin",
              href: "https://linkedin.com/company/saasplatform",
              ariaLabel: "LinkedIn"
            },
            {
              icon: "Github",
              href: "https://github.com/saasplatform",
              ariaLabel: "GitHub"
            }
          ]}
          copyrightText="© 2025 SaaS Platform, Inc."
        />
      </div>
    </ThemeProvider>
  );
}