Implementation Roadmap (Part 1)
===============================

> **Project:** ESA / Psychiatric Service Dog Marketing Website**Version:** 1.0**Document:** Part 1 — Project Foundation, Information Architecture & Technical Architecture**Technology Stack:** HTML5, CSS3, Tailwind CSS, Vanilla JavaScript (ES6+), Lenis

1\. Project Overview
====================

1.1 Business Objective
----------------------

Develop a premium, conversion-focused marketing website that enables users to:

*   Understand Emotional Support Animal (ESA) and Psychiatric Service Dog (PSD) services.
    
*   Verify their eligibility through a low-friction conversion funnel.
    
*   Build trust through legal transparency, clinician verification, and educational content.
    
*   Encourage users to begin an assessment instead of forcing an immediate purchase.
    

The website should position the company as the **most trustworthy and transparent provider** in a market filled with scams and low-quality competitors.

1.2 Primary Goals
=================

Priority order:

1.  Build trust immediately.
    
2.  Educate users.
    
3.  Reduce anxiety.
    
4.  Encourage quiz completion.
    
5.  Display transparent pricing.
    
6.  Reinforce credibility.
    
7.  Convert visitors into qualified leads.
    

1.3 Success Metrics
===================

MetricTargetCTA Click Rate>18%Quiz Start Rate>25%Mobile Lighthouse95+Desktop Lighthouse98+CLS<0.05LCP<2.5sAccessibilityWCAG AASEO95+ Lighthouse

1.4 Target Audience
===================

Primary
-------

Individuals who:

*   Have anxiety
    
*   Depression
    
*   PTSD
    
*   ADHD
    
*   Panic disorders
    
*   Chronic stress
    

Need:

*   Legal housing accommodations
    
*   Protection from landlord discrimination
    
*   Fast approval process
    

Secondary
---------

Landlords

Property Managers

Housing Authorities

Need:

*   Letter verification
    
*   Clinician verification
    
*   FHA compliance
    
*   Fraud prevention
    

Tertiary
--------

Search users researching:

*   ESA Laws
    
*   FHA Rights
    
*   ESA Letter Costs
    
*   PSD Requirements
    
*   State-specific regulations
    

1.5 Brand Positioning
=====================

The website should feel like a modern telehealth platform rather than:

❌ Legal form website

❌ Government portal

❌ Pet registry

Instead it should communicate:

*   Medical professionalism
    
*   Compassion
    
*   Simplicity
    
*   Security
    
*   Legitimacy
    

1.6 Design Personality
======================

Keywords:

*   Clinical
    
*   Calm
    
*   Trustworthy
    
*   Spacious
    
*   Modern
    
*   Friendly
    
*   Premium
    
*   Minimal
    
*   Human-centered
    

Avoid:

*   Busy layouts
    
*   Popups
    
*   Countdown timers
    
*   Aggressive sales language
    
*   Bright neon colors
    
*   Fake urgency
    

1.7 Primary User Journey
========================

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Landing Page  ↓  Read Hero  ↓  See Trust Indicators  ↓  Understand Process  ↓  Learn Verification Advantage  ↓  View Pricing  ↓  Self-Qualification  ↓  Testimonials  ↓  Resources  ↓  Final CTA  ↓  Start Eligibility Quiz   `

1.8 Conversion Funnel
=====================

Stage 1
-------

Gain trust

Components

*   Hero
    
*   Trust Bar
    
*   Verification Feature
    

Stage 2
-------

Reduce uncertainty

Components

*   Process
    
*   FAQ
    
*   Conditions
    
*   Pricing
    

Stage 3
-------

Provide evidence

Components

*   Testimonials
    
*   Guarantees
    
*   Clinician credibility
    
*   State guides
    

Stage 4
-------

Convert

CTA:

**Check Eligibility**

NOT

**Buy Now**

1.9 Core Features
=================

Functional
----------

*   Sticky navigation
    
*   Smooth scrolling
    
*   Mobile navigation
    
*   FAQ accordion
    
*   Pricing comparison
    
*   Responsive cards
    
*   Sticky mobile CTA
    
*   Scroll animations
    
*   Verify Letter CTA
    
*   Contact actions
    

Informational
-------------

*   Process explanation
    
*   Conditions
    
*   Pricing
    
*   Testimonials
    
*   Educational guides
    
*   Legal information
    

Trust Features
--------------

*   BBB badge
    
*   HIPAA badge
    
*   Money-back guarantee
    
*   Licensed clinicians
    
*   QR verification
    
*   FHA references
    

2\. Information Architecture
============================

2.1 Sitemap
===========

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Home  Services  │  ├── ESA Letter  ├── PSD Letter  └── ESA vs PSD  Pricing  How It Works  Verify Letter  Resources  │  ├── Blog  ├── State Guides  ├── Housing Rights  └── FAQ  About  Contact   `

2.2 Primary Navigation
======================

Desktop

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Logo  Services  How It Works  Pricing  Resources  Verify Letter  About  Contact  Take Quiz (Primary CTA)   `

Mobile

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Logo  Hamburger  ↓  Drawer  Services  Pricing  Resources  Verify Letter  About  Contact  Take Quiz   `

2.3 Homepage Hierarchy
======================

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Header  ↓  Hero  ↓  Trust Bar  ↓  3-Step Process  ↓  Verification Feature  ↓  Pricing  ↓  Conditions  ↓  Testimonials  ↓  State Guides  ↓  FAQ  ↓  Final CTA  ↓  Footer   `

2.4 Homepage Section Specifications
===================================

Section 1
---------

Header

Purpose

Navigation

Trust

Persistent CTA

Contains

*   Logo
    
*   Menu
    
*   Verify Letter
    
*   Phone
    
*   CTA
    

Section 2
---------

Hero

Purpose

Immediate trust

Primary CTA

Contents

Headline

Subheadline

CTA

Trust metrics

Lifestyle image

Section 3
---------

Trust Bar

Purpose

Instant authority

Contains

BBB

HIPAA

Guarantee

5-Star Reviews

Licensed Providers

Section 4
---------

Three Step Process

Purpose

Reduce complexity

Cards

1

Assessment

↓

2

Licensed Clinician

↓

3

Receive Letter

Section 5
---------

Verification Section

Purpose

Primary differentiator

Contents

Mock ESA Letter

QR highlight

License highlight

FHA highlight

CTA

Section 6
---------

Pricing

Three comparison cards

ESA

PSD

Bundle

Highlight

Bundle

CTA per card

Section 7
---------

Qualification Conditions

Grid layout

Cards

*   Anxiety
    
*   Depression
    
*   PTSD
    
*   ADHD
    
*   Stress
    
*   Phobias
    

CTA

See If You Qualify

Section 8
---------

Testimonials

Masonry

Cards

Rating

Pet

Name

Location

Short quote

Section 9
---------

Resources

Purpose

SEO

Education

Cards

State Guides

Landlord Rights

Housing Laws

Blog

Section 10
----------

FAQ

Accordion

Questions

Housing

Pets

Landlords

Clinicians

Refunds

Processing

Section 11
----------

Final CTA

Large headline

Guarantee

CTA

Section 12
----------

Footer

Columns

Company

Resources

Legal

Contact

Social

Disclaimer

2.5 Shared Components
=====================

Global Components

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Header  Footer  Primary Button  Secondary Button  Section Title  Badge  Trust Badge  Feature Card  Pricing Card  Testimonial Card  Condition Card  Accordion  Icon Container  Tag  Divider  CTA Banner  Container  Grid  Section Wrapper   `

3\. Technical Architecture
==========================

3.1 Technology Stack
====================

TechnologyPurposeHTML5Semantic markupTailwind CSSStylingVanilla JSInteractionsLenisSmooth scrollingWeb Animations APIComplex animationsCSS TransitionsHover effectsIntersection ObserverScroll reveals

3.2 Recommended Folder Structure
================================

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   /  index.html  README.md  assets/      css/          tailwind.css          styles.css      js/          main.js          navigation.js          animations.js          accordion.js          slider.js          scroll.js          utils.js      images/          hero/          icons/          logos/          testimonials/          illustrations/          backgrounds/      fonts/  components/      header.html      footer.html      faq.html      pricing.html   `

3.3 File Responsibilities
=========================

main.js
-------

Initialize

*   Lenis
    
*   Navigation
    
*   Animations
    
*   Components
    

navigation.js
-------------

Responsible for

Sticky nav

Drawer

Scroll spy

Active links

Keyboard navigation

animations.js
-------------

Responsible for

Reveal animations

Hover animations

Parallax

Counters

accordion.js
------------

Responsible for

FAQ

Accessibility

Keyboard controls

slider.js
---------

Responsible for

Testimonials

Touch support

Auto play

Pause on hover

scroll.js
---------

Responsible for

Intersection Observer

Reveal triggers

Sticky CTA

utils.js
--------

Reusable utilities

Debounce

Throttle

Selectors

Event helpers

3.4 Asset Organization
======================

Images

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   assets/images/  hero/  testimonials/  illustrations/  logos/  icons/  backgrounds/   `

Icons

Prefer SVG

Never PNG unless photographic

Fonts

Self-host when possible

woff2

Variable fonts preferred

3.5 Styling Strategy
====================

Priority

Tailwind Utilities

↓

Tailwind Components

↓

Minimal Custom CSS

↓

No inline styles

Use CSS variables for:

Colors

Radius

Shadow

Animation duration

Container width

Spacing scale

3.6 JavaScript Philosophy
=========================

Keep modules isolated.

No global variables.

Prefer:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   const  let  Arrow functions  Modules   `

Avoid:

jQuery

Heavy animation libraries

Large utility libraries

3.7 Responsive Strategy
=======================

Mobile First

Breakpoints

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   sm  md  lg  xl  2xl   `

Rules

Every section must:

Stack naturally

Avoid overflow

Maintain readable typography

Preserve CTA visibility

3.8 Performance Strategy
========================

Images

*   AVIF
    
*   WebP fallback
    

Lazy loading

Responsive images

SVG icons

Critical CSS

Deferred JS

Minimal dependencies

3.9 SEO Strategy
================

Semantic HTML

Single H1

Structured heading hierarchy

Descriptive alt text

Meta tags

Open Graph

Twitter Cards

Canonical URL

Schema (Organization)

Breadcrumb-ready structure

3.10 Animation Strategy
=======================

InteractionTechnologyHoverCSSButton liftCSSCard elevationCSSAccordionCSS + JSScroll revealIntersection Observer + CSSSmooth scrollingLenisSticky navJSMobile menuCSS + JSHero fade-inWeb Animations APICTA pulse (subtle)CSS

### Animation Principles

*   Maximum duration: **300–500ms** for UI interactions.
    
*   Use ease-out or cubic-bezier(0.22, 1, 0.36, 1) for a polished feel.
    
*   Respect prefers-reduced-motion.
    
*   Avoid parallax on mobile.
    
*   Never animate layout-critical properties that cause reflow; prefer transform and opacity.
    

End of Part 1
-------------

The project foundation is now defined.

**Next (Part 2)** will establish the complete **Design System**, including:

*   Color palette with design tokens
    
*   Typography scale
    
*   Spacing system
    
*   Grid/layout rules
    
*   Buttons, cards, forms, badges, modals
    
*   Icons, shadows, border radius
    
*   Breakpoints
    
*   Accessibility standards
    
*   Motion design rules
    
*   Reusable Tailwind patterns
    

This will serve as the visual contract that every subsequent milestone and component must follow.