import type { Project } from '@/lib/types';

/**
 * Case studies. Source: CV (2026) + project brief.
 * Rule: only documented contributions. Unknown = null → "to confirm" in the UI.
 */
export const projects: Project[] = [
  {
    slug: 'zignify',
    name: 'Zignify',
    hue: 150,
    mark: 'Zi',
    featured: true,
    tags: ['WordPress', 'Automation', 'SEO'],
    summary:
      'End-to-end ownership of the web stack, plus an AI content engine and programmatic SEO pages built on top of WordPress.',
    client: 'Zignify: global product sourcing, quality control and logistics',
    engagement: 'IT Consultant · Contract, Germany (remote)',
    period: 'May 2025–Dec 2026',
    role: 'Web development, automation & SEO (sole technical owner)',
    overview:
      'Zignify helps companies source products globally, handling quality control, logistics and shipping. I own their web stack end to end: domains, DNS, server administration and security, and full-stack WordPress development. On top of that foundation I build the systems that let a small marketing operation publish and rank at a scale that would normally need a much larger team.',
    challenge:
      "A sourcing business competes on visibility for a very wide range of product and market searches. Writing, formatting and publishing every article by hand doesn't scale, and hand-built landing pages drift out of date. The site needed to stay technically sound while content and pages were produced continuously, and the marketing side needed CRM and email automation that actually connected to the website.",
    approach: [
      {
        title: 'Own the foundation',
        description:
          'Took over domains, DNS, server administration and security so that every later automation runs on infrastructure I control and can troubleshoot directly.',
      },
      {
        title: 'Turn tasks into published content',
        description:
          'Built a content engine where a ClickUp task becomes the brief: the system generates an SEO-ready article with AI assistance and publishes it to WordPress automatically, with no copy-paste step in between.',
      },
      {
        title: 'Generate pages from data',
        description:
          'Developed programmatic SEO page systems that create and update large sets of landing pages from structured data, so pages are produced consistently and refreshed when the data changes.',
      },
      {
        title: 'Keep it indexable',
        description:
          'Backed the volume with technical SEO (indexing control, schema markup and Core Web Vitals) so automated output stays crawlable and fast.',
      },
      {
        title: 'Connect marketing',
        description:
          'Set up and connected GoHighLevel (CRM, funnels, workflows) and Klaviyo (email flows, segmentation) to the web stack.',
      },
    ],
    delivered: [
      'Domain, DNS, server administration and security, end to end',
      'Full-stack WordPress development',
      'ClickUp → AI → WordPress content automation engine',
      'Programmatic SEO landing-page systems driven by structured data',
      'Technical SEO: indexing, schema, Core Web Vitals',
      'GoHighLevel CRM, funnels and workflows',
      'Klaviyo email flows and segmentation',
    ],
    stack: [
      'WordPress',
      'PHP',
      'ClickUp',
      'AI automation',
      'Programmatic SEO',
      'Schema',
      'GoHighLevel',
      'Klaviyo',
      'Linux server',
      'DNS',
    ],
    outcome: null,
    links: [{ label: 'zignify.net', url: 'https://zignify.net/' }],
  },
  {
    slug: 'idsa',
    name: 'IDSA',
    hue: 205,
    mark: 'ID',
    featured: true,
    tags: ['WordPress', 'Migration'],
    summary:
      'Drupal to WordPress migration for the Infectious Diseases Society of America, with an ACF content architecture across 100+ pages.',
    client: 'Infectious Diseases Society of America: medical association',
    engagement: 'via newtarget, inc. (Washington, DC), as part of the development team',
    period: 'During 2020–2023',
    role: 'Web Developer & DevOps Engineer',
    overview:
      'IDSA is a medical association representing physicians, scientists and other healthcare professionals who specialise in infectious diseases. Its website is a large, content-heavy resource for members and the public. Working on the newtarget team, I took part in moving the site from Drupal to WordPress and in designing the content structure it now runs on.',
    challenge:
      'Migrating a large, established site between CMSs is never a straight copy. Drupal and WordPress model content differently, so structured content has to be re-mapped rather than pasted; editors need a system they can manage without breaking layouts; and 100+ pages have to arrive intact. The new architecture had to make the site easier to maintain, not just different.',
    approach: [
      {
        title: 'Model the content first',
        description:
          'Defined an ACF-based content architecture (structured fields and reusable layouts instead of free-form pages), so content is consistent across the site and editors work with clear inputs.',
      },
      {
        title: 'Build the templates on that model',
        description:
          'Implemented custom WordPress templates that render the structured content, keeping presentation and data separate.',
      },
      {
        title: 'Migrate and verify',
        description: 'Moved 100+ pages from Drupal into the new structure and checked them against the source.',
      },
      {
        title: 'Ship through the pipeline',
        description:
          "Supported deployment through newtarget's DevOps setup: CI/CD pipelines, deployments and security updates.",
      },
    ],
    delivered: [
      'Drupal → WordPress migration',
      'ACF content architecture',
      '100+ pages migrated into structured content',
      'Custom WordPress templates',
      'Deployment and DevOps support',
    ],
    stack: ['WordPress', 'Drupal', 'ACF', 'PHP', 'CI/CD'],
    outcome: ['100+ pages migrated from Drupal to WordPress'],
    links: [{ label: 'www.idsociety.org', url: 'https://www.idsociety.org/' }],
  },
  {
    slug: 'lumina-lumiere',
    name: 'Lumina Lumière Institute',
    hue: 40,
    mark: 'Lu',
    featured: true,
    tags: ['Next.js', 'Automation', 'SEO'],
    summary:
      'An online course and membership platform built in Next.js: programs, lessons, video and member accounts, from setup to launch.',
    client: 'Lumina Lumière Institute: education, Serbia',
    engagement: 'Freelance · end-to-end ownership',
    period: 'Between 2023–2026',
    role: 'Full-stack developer, from setup to launch and handover',
    overview:
      'Lumina Lumière Institute needed a platform where members sign in, follow programs and watch lessons. I built it in Next.js and owned the project from first setup through launch, then handed it over for ongoing maintenance.',
    challenge:
      'A course platform is several products at once: a content structure (programs → lessons → video), an account system for members, a marketing site that has to be found, and the email and tracking that turn visitors into students. All of it had to ship together and stay easy to deploy.',
    approach: [
      {
        title: 'Structure the learning content',
        description: 'Modelled programs and lessons with video as structured content.',
      },
      { title: 'Member accounts', description: 'Built member accounts for the membership side of the platform.' },
      {
        title: 'Automate delivery',
        description: 'Set up automated Vercel deployments so every change ships the same way.',
      },
      {
        title: 'Connect the funnel',
        description: 'Integrated MailerLite automations for email, plus GA4 and Meta Pixel tracking for measurement.',
      },
      {
        title: 'Be findable by search and by AI',
        description:
          'Implemented SEO and AEO/GEO optimisation so the platform is discoverable in classic search and in AI-generated answers.',
      },
    ],
    delivered: [
      'Next.js course and membership platform',
      'Programs, lessons and video content structure',
      'Member accounts',
      'Automated Vercel deployments',
      'MailerLite automations',
      'GA4 and Meta Pixel tracking',
      'SEO and AEO/GEO optimisation',
      'Launch and structured handover for maintenance',
    ],
    stack: ['Next.js', 'React', 'Vercel', 'MailerLite', 'GA4', 'Meta Pixel'],
    outcome: ['Launched and handed over for ongoing maintenance'],
    links: [],
  },
  {
    slug: 'social-hype',
    name: 'Social Hype',
    hue: 330,
    mark: 'SH',
    featured: true,
    tags: ['WordPress', 'WooCommerce', 'Webflow', 'SEO'],
    summary:
      "Led all web development for a digital marketing agency in Toronto and Dubai (its own sites and its clients') in WordPress and Webflow.",
    client: 'Social Hype: digital marketing agency, Toronto & Dubai',
    engagement: 'IT Consultant – Lead Web Developer · Contract (completed)',
    period: 'Mar 2025–Sep 2026',
    role: 'Lead web developer: scoping, build, launch, handover',
    overview:
      "Social Hype is a digital marketing agency working with clients in Canada and the UAE through SEO, paid ads, websites and social media. I led all of its web development: the agency's own Canadian and UAE websites, and the client sites it delivered, with end-to-end ownership from scoping to handover.",
    challenge:
      "An agency's web work is a portfolio, not a single project: different clients, two markets, two platforms (WordPress and Webflow), and a marketing team that depends on accurate tracking. The job was to make delivery repeatable, consistent builds, reliable performance and clean handovers, while staying the technical point of contact for clients and marketers.",
    approach: [
      {
        title: 'Agency sites from Figma',
        description: 'Built socialhype.ca and socialhype.ae from Figma designs in WordPress with Elementor.',
      },
      {
        title: 'A delivery process',
        description:
          'Ran client projects end to end: scoping, build, launch and a structured handover for ongoing maintenance.',
      },
      {
        title: 'Right platform per client',
        description:
          'Built and maintained WordPress (Elementor, WooCommerce) sites, and Webflow sites from Figma with CMS collections, Interactions and animations, SEO settings and client handover.',
      },
      {
        title: 'Measure everything',
        description:
          'Owned performance, technical SEO and tracking across the portfolio: Core Web Vitals, schema, GA4, GTM and Meta Pixel.',
      },
      { title: 'Run the infrastructure', description: 'Managed hosting, DNS, SSL and deployments for the portfolio.' },
    ],
    delivered: [
      'socialhype.ca and socialhype.ae: Figma to WordPress (Elementor)',
      'Client websites in WordPress, Elementor and WooCommerce',
      'Client websites in Webflow: CMS, Interactions, animations, SEO',
      'Performance and technical SEO across the portfolio',
      'GA4, GTM, Meta Pixel and schema implementation',
      'Hosting, DNS, SSL and deployments',
      'Technical point of contact for clients and the marketing team',
    ],
    stack: ['WordPress', 'Elementor Pro', 'WooCommerce', 'Webflow', 'Figma', 'GA4', 'GTM', 'Meta Pixel', 'Schema'],
    outcome: ['Contract completed with structured handover for ongoing maintenance'],
    links: [
      { label: 'socialhype.ca', url: 'https://socialhype.ca/' },
      { label: 'socialhype.ae', url: 'https://socialhype.ae/' },
    ],
  },
  {
    slug: 'swan-learning-center',
    name: 'Swan Learning Center',
    hue: 200,
    mark: 'Sw',
    featured: true,
    tags: ['WordPress', 'Migration', 'Automation', 'SEO'],
    summary:
      'Full migration and rebuild from Wix to WordPress, with CRM-connected lead tracking and an SEO migration that preserved rankings.',
    client: 'Swan Learning Center: tutoring and test prep, Charlotte, NC, USA',
    engagement: 'Freelance',
    period: 'Between 2023–2026, ongoing maintenance',
    role: 'Migration, rebuild, integrations and maintenance',
    overview:
      "Swan Learning Center is a tutoring centre in Charlotte, North Carolina, offering reading, writing, maths, test preparation and summer programs. Its site ran on Wix. I migrated and rebuilt it in WordPress with Elementor, wired its enquiry forms into the CRMs the team uses, and planned the SEO side of the move so the switch wouldn't cost them search visibility.",
    challenge:
      "For a local education business the website is the main source of enquiries, so a platform change carries real risk: every old URL that stops resolving loses search equity, and every form that isn't tracked is a lead nobody follows up. The rebuild had to improve the platform without breaking either.",
    approach: [
      {
        title: 'Plan the SEO migration first',
        description:
          'Planned the SEO migration around a 301 redirect map from the old Wix URLs to their new WordPress equivalents.',
      },
      {
        title: 'Rebuild in WordPress',
        description: 'Rebuilt the site in WordPress and Elementor so the team can maintain it themselves.',
      },
      {
        title: 'Close the lead loop',
        description: "Connected the site's forms to HubSpot and GoHighLevel for lead tracking and follow-up.",
      },
      {
        title: 'Measure conversions',
        description: 'Set up external conversion measurement so enquiries can be attributed.',
      },
      { title: 'Stay on', description: 'Continued with ongoing website maintenance after launch.' },
    ],
    delivered: [
      'Full Wix → WordPress migration and rebuild',
      'Elementor build',
      'SEO migration plan with 301 redirects',
      'HubSpot and GoHighLevel form integrations',
      'External conversion measurement',
      'Ongoing maintenance',
    ],
    stack: ['WordPress', 'Elementor', 'Wix (source)', 'HubSpot', 'GoHighLevel', '301 redirects'],
    outcome: ['Search rankings preserved through the migration'],
    links: [{ label: 'www.swanlearningcenter.com', url: 'https://www.swanlearningcenter.com/' }],
  },
  {
    slug: 'ses-intelsat',
    name: 'Intelsat (now SES)',
    hue: 220,
    mark: 'In',
    featured: true,
    tags: ['WordPress'],
    summary:
      'Custom Gutenberg blocks, front-end development, support and deployment for the website of a global satellite operator.',
    client: 'Intelsat: global satellite operator, now part of SES',
    engagement: null,
    period: null,
    role: 'Gutenberg block development, front end, support, deployment',
    overview:
      'Intelsat is a global satellite operator; in July 2025 it became part of SES. I worked on the Intelsat website, building custom Gutenberg blocks and front-end components, and supporting deployments and ongoing changes.',
    challenge:
      'A corporate site at this level is edited by communications teams, not developers. Content needs to look on-brand every time it is published, without designers checking each page. Custom blocks are how you give editors flexibility and keep the layout under control.',
    approach: [
      {
        title: 'Blocks as a design system',
        description:
          "Built custom Gutenberg blocks that encode the site's layouts and components, so editors assemble pages from approved pieces.",
      },
      { title: 'Front-end implementation', description: 'Implemented the front end of those components.' },
      { title: 'Support and deploy', description: 'Provided ongoing support and handled deployments.' },
    ],
    delivered: ['Custom Gutenberg blocks', 'Front-end development', 'Ongoing support', 'Deployment'],
    stack: ['WordPress', 'Gutenberg', 'PHP', 'JavaScript', 'SCSS'],
    outcome: null,
    links: [{ label: 'www.ses.com', url: 'https://www.ses.com/' }],
  },
  {
    slug: 'osenity',
    name: 'Osenity',
    hue: 12,
    mark: 'Os',
    featured: false,
    tags: ['WordPress', 'WooCommerce'],
    summary:
      'A fully custom WooCommerce bookstore with a product import add-on, advanced catalogue filtering and a payment gateway for Balkan markets.',
    client: 'Osenity: online bookstore, Serbia',
    engagement: 'Freelance · end-to-end ownership',
    period: 'Between 2023–2026',
    role: 'Lead developer from setup to launch, mentoring a junior developer',
    overview:
      'Osenity sells books online in Serbia. I built the store as a fully custom WooCommerce project and owned it from setup to launch, then handed it over for ongoing maintenance. Along the way I mentored a junior developer on the team.',
    challenge:
      'Bookstores have very different needs from a typical shop: lots of products with rich metadata, readers who search by more than price and, in the Balkans, local payment options. Each of those needed custom work.',
    approach: [
      {
        title: 'Get the catalogue in',
        description:
          'Built a product import add-on so the catalogue can be loaded into WooCommerce instead of being entered by hand.',
      },
      {
        title: 'Help readers find books',
        description: 'Implemented advanced catalogue filtering on top of WooCommerce.',
      },
      { title: 'Pay the local way', description: 'Integrated a payment gateway for Balkan markets.' },
      { title: 'Grow the team', description: 'Mentored a junior developer during the build.' },
    ],
    delivered: [
      'Fully custom WooCommerce bookstore',
      'Product import add-on',
      'Advanced catalogue filtering',
      'Payment gateway for Balkan markets',
      'Junior developer mentoring',
      'Launch and structured handover',
    ],
    stack: ['WordPress', 'WooCommerce', 'PHP', 'Custom plugin', 'Payment gateway'],
    outcome: ['Launched and handed over for ongoing maintenance'],
    links: [],
  },
  {
    slug: 'kudanil',
    name: 'Kudanil',
    hue: 95,
    mark: 'Ku',
    featured: false,
    tags: ['Webflow', 'SEO'],
    summary: 'A Figma to Webflow build, including SEO setup, DNS and domain configuration, and maintenance.',
    client: null,
    engagement: null,
    period: null,
    role: 'Webflow build, SEO, domain and DNS, maintenance',
    overview:
      'A complete Webflow launch: from the Figma design to a live site, including the parts that usually fall between designer and client (SEO configuration, domain and DNS), followed by ongoing maintenance. One person owned the whole path from file to working, indexable website.',
    challenge:
      'Getting a site live involves more than the build. A Figma file shows how pages should look, but not how they should behave in Webflow, how the CMS should be structured, or what search engines need to see on day one. Domain and DNS settings are where launches often stall: the designer considers them technical, the client considers them the developer’s job, and the site waits. Owning the build, the SEO settings and the domain setup made the handoff from design to a working site a single responsibility, with no gap between who built it and who launched it. After launch, the same knowledge of the build made maintenance faster and safer.',
    approach: [
      {
        title: 'Build from Figma',
        description:
          'Implemented the Figma design in Webflow, translating the static layouts into responsive pages and reusable Webflow components, so the design holds up on phones and tablets as well as on desktop.',
      },
      {
        title: 'Set up for search',
        description:
          'Configured the SEO settings for launch: page titles and descriptions, the settings Webflow uses for indexing, and the structure search engines read first. Doing this before launch avoids a site that is live but invisible.',
      },
      {
        title: 'Go live',
        description:
          'Handled the DNS and domain setup to connect the custom domain to Webflow hosting. This is the step that turns a staging link into the company’s real address, and it is where many launches get stuck.',
      },
      {
        title: 'Maintain',
        description:
          'Continued with maintenance after launch: content changes, fixes and updates in Webflow, so the client has a developer who already knows the build instead of starting again with someone new.',
      },
      {
        title: 'One owner from design to launch',
        description:
          'Because the same person built the site, configured SEO and connected the domain, nothing had to be handed between people at launch. Questions that usually bounce between designer, developer and client, such as which domain version is the main one or which pages search engines should see, were answered in one place. That keeps a launch short and makes it clear who to ask when something needs to change later.',
      },
    ],
    delivered: ['Figma → Webflow build', 'Responsive layouts', 'SEO setup', 'DNS and domain setup', 'Ongoing maintenance'],
    stack: ['Webflow', 'Figma', 'DNS'],
    outcome: null,
    links: [{ label: 'kudanil.com', url: 'https://kudanil.com/' }],
  },

  {
    slug: 'aprico',
    name: 'Aprico',
    hue: 30,
    mark: 'Ap',
    featured: false,
    tags: ['WordPress', 'WooCommerce', 'SEO'],
    summary: 'A custom WooCommerce theme and templates, with SEO, speed, security and ADA accessibility fixes.',
    client: 'Aprico: e-commerce',
    engagement: null,
    period: null,
    role: 'Theme development, optimisation and accessibility',
    overview:
      'For Aprico I built a custom WooCommerce theme and its templates, then worked on the four qualities that decide whether an online store earns its traffic: search visibility, speed, security and accessibility. The store runs on code written for it, not on a generic theme with the brand painted on top.',
    challenge:
      'A store theme does more work than a brochure site. Product pages, category archives, the cart and the checkout each need their own template, and every template has to stay fast, readable by search engines and usable with a keyboard or a screen reader. Generic themes ship markup for features a store never uses, which costs speed and makes accessibility problems harder to find. Accessibility was a specific concern here: ADA issues in a custom theme sit inside the templates themselves, so they cannot be switched off with a plugin. They have to be found and fixed in the code, template by template, without breaking the shopping flow.',
    approach: [
      {
        title: 'Custom theme',
        description:
          'Developed a custom WooCommerce theme and custom templates, so the markup on every page type is written for this store. That keeps the front end lean and means later fixes go into one place instead of being fought out against a parent theme.',
      },
      {
        title: 'Optimise for search and speed',
        description:
          'Worked on SEO and speed optimisation across the theme: clean template output, sensible heading structure and the settings search engines rely on, plus the front-end work that keeps product and category pages quick to load.',
      },
      {
        title: 'Fix accessibility in the templates',
        description:
          'Fixed ADA accessibility issues across the site directly in the theme code, where they live. Fixing the templates rather than patching single pages means the fix carries over to every product and category that uses them.',
      },
      {
        title: 'Keep it safe',
        description:
          'Applied security updates so the store stays current. A WooCommerce site handles orders and customer data, so keeping WordPress, WooCommerce and plugins updated is part of the job, not an extra.',
      },
      {
        title: 'Work in the right order',
        description:
          'Accessibility, speed and SEO all touch the same templates, so they were handled together rather than as three separate projects. Each change to a template was checked for its effect on the others: a faster component must stay accessible, and an accessible one must not hide content from search engines. Working this way avoids fixing one problem by quietly creating another, which is the usual risk when a store is optimised in separate passes by different people.',
      },
    ],
    delivered: [
      'Custom WooCommerce theme',
      'Custom template development',
      'Front-end development',
      'SEO optimisation',
      'Speed optimisation',
      'ADA accessibility fixes',
      'Security updates',
    ],
    stack: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript'],
    outcome: null,
    links: [{ label: 'www.aprico.life', url: 'https://www.aprico.life/' }],
  },

  {
    slug: 'mitsubishi-electric',
    name: 'Mitsubishi Electric',
    hue: 0,
    mark: 'Me',
    featured: false,
    tags: ['WordPress'],
    summary: 'Reusable templates, front-end development and DevOps support for a Mitsubishi Electric site.',
    client: 'Mitsubishi Electric site at kencar.net',
    engagement: null,
    period: null,
    role: 'Templates, front end, DevOps support',
    overview:
      'I built custom, reusable templates and front-end components for this Mitsubishi Electric site, and supported it on the DevOps side. The goal was a site where new pages are assembled from parts that already work, not designed again each time, and where releasing a change is a routine step rather than a risk. Templates, front-end code and deployment support were treated as parts of the same job.',
    challenge:
      'Product and brand sites grow page by page. When every new page is a one-off layout, the site slowly becomes inconsistent: spacing, headings and components differ, fixes have to be repeated in many places, and adding a page takes longer than it should. Reusable templates solve that, but only if they are built as real building blocks with clear options rather than copies of a single page. The other half of the work sits behind the site. Code has to reach the server safely and repeatably, which is where DevOps support comes in. Templates and deployment together decide how easily the site can change, and how confidently the team can publish new pages without waiting for a developer.',
    approach: [
      {
        title: 'Reusable templates',
        description:
          'Built custom templates designed to be reused across pages. Each template covers a type of content, so a new page is a matter of choosing the right template and filling it in, and a fix to the template reaches every page that uses it. Fewer templates, built well, are easier to test and to keep consistent.',
      },
      {
        title: 'Front end',
        description:
          'Implemented the front-end development: the markup, styles and scripts behind the templates, written to stay consistent across the site and to behave well on different screen sizes.',
      },
      {
        title: 'DevOps support',
        description:
          'Supported deployment and operations, helping changes move from development to the live site in a controlled way. Front-end work only helps when it can be released safely, so this was part of the same job.',
      },
      {
        title: 'Build for the next page',
        description:
          'Each template was built with the next page in mind, not only the current one. Clear options and sensible defaults mean that whoever adds content later can produce a consistent page without touching code. This is what turns a set of templates into a system: the site can keep growing while still looking like one site, and fixes stay in one place instead of being spread across dozens of copies.',
      },
    ],
    delivered: ['Custom and reusable templates', 'Front-end development', 'DevOps and deployment support'],
    stack: null,
    outcome: null,
    links: [{ label: 'mitsubishielectric.kencar.net', url: 'https://mitsubishielectric.kencar.net/' }],
  },

  {
    slug: 'septeni-global',
    name: 'Septeni Global',
    hue: 355,
    mark: 'Se',
    featured: false,
    tags: ['Custom code'],
    summary: 'A fully custom-coded website with animations, multilingual support and a blog integration.',
    client: 'Septeni Global: corporate website',
    engagement: null,
    period: null,
    role: 'Custom development, animations, multilingual, blog integration',
    overview:
      "Septeni Global's site was coded by hand rather than built on a theme. I developed it with custom animations and multilingual support, and integrated it with a separate blog running on Wix, so the company site and the blog work as one presence. The site has no theme or builder underneath, so every part of it was written for this brand.",
    challenge:
      'Two platforms, several languages, one brand: the custom site and the Wix-hosted blog had to feel like one experience. A hand-coded site gives full control over layout and motion, but nothing comes for free. Every language version, every animation and every link to the blog has to be built and kept consistent by hand. Animation adds its own risk on a corporate site: it should support the content and the brand, not slow the page down or get in the way of reading. Multilingual support had to fit the same structure, so each language gets the same pages rather than a lighter copy, and readers in every language see the same quality of site.',
    approach: [
      {
        title: 'Custom code',
        description:
          'Built the website as a fully custom-coded project, without a theme or page builder. The markup and styles exist only for this site, which keeps it light and gives the design exact control over every section.',
      },
      {
        title: 'Motion',
        description:
          "Implemented the site's animations as part of the build rather than as an add-on, so movement follows the page structure and the brand instead of competing with the content. Animation is there to guide the reader through each section, not to slow them down.",
      },
      {
        title: 'Multilingual',
        description:
          'Integrated multilingual support into the same structure, so each language version uses the same layouts and stays in step with the others when the site changes.',
      },
      {
        title: 'Blog integration',
        description:
          'Connected the site with its blog on the Wix platform at blog.septeniglobal.com, so readers can move between the company site and the blog, with the two kept visually and structurally consistent.',
      },
      {
        title: 'Keep it maintainable',
        description:
          'Hand-coded sites can become hard to change if every section is written differently. The code was organised so that shared parts such as navigation, typography and recurring sections are written once and reused across pages and languages. That keeps later edits predictable: a change to a shared part reaches every page and every language version that uses it, without hunting for copies.',
      },
    ],
    delivered: ['Fully custom-coded website', 'Animations', 'Multilingual integration', 'Blog integration with Wix'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Wix (blog)'],
    outcome: null,
    links: [
      { label: 'septeniglobal.com', url: 'https://www.septeniglobal.com/' },
      // Audit 2.4: "www.blog." is not a valid host for a Wix subdomain blog; the label was always blog.septeniglobal.com.
      { label: 'blog.septeniglobal.com', url: 'https://blog.septeniglobal.com/' },
    ],
  },

  {
    slug: 'jdh-capital',
    name: 'JDH Capital',
    hue: 45,
    mark: 'JD',
    featured: false,
    tags: ['WordPress'],
    summary: 'A custom WordPress theme and page templates built for one company site, with no page-builder layer.',
    client: 'JDH Capital',
    engagement: null,
    period: null,
    role: 'Custom theme and templates',
    overview:
      'For JDH Capital I developed a custom WordPress theme and the page templates that sit on top of it. The site runs on a theme written for it rather than an off-the-shelf theme or a page builder, which keeps the markup lean, the pages quick to load and the layout consistent from page to page.',
    challenge:
      'A company website has to look precise and stay that way after launch. Off-the-shelf themes and page builders make the first version quick, but they tend to drift: each new page is assembled slightly differently, styles pile up, and the site gets heavier and harder to change. A custom theme solves that only if the templates are planned around the pages the company actually publishes, so editors fill in content instead of rebuilding layouts. It also had to stay simple: a small company site does not need a complex system, it needs a few templates that do their job well. The work was to turn the site’s design into a small, clear set of templates that WordPress renders the same way every time.',
    approach: [
      {
        title: 'Custom theme',
        description:
          'Developed a custom theme for the site: the base markup, styles and WordPress integration written specifically for this design. There is no parent theme or builder layer underneath, so what is in the code is what renders on the page.',
      },
      {
        title: 'Page templates',
        description:
          'Built the page templates on top of the theme, one for each type of page the site needs. A template fixes the layout and leaves the content editable, which is what keeps a corporate site consistent as pages are added over the years.',
      },
      {
        title: 'Clean handover',
        description:
          'Because the theme is custom and small, another developer can open it and understand it. That matters for a company site that will outlive the first build and be maintained by someone else later.',
      },
      {
        title: 'Front end that matches the design',
        description:
          'Implemented the front end so the live pages follow the approved design closely, across screen sizes. Typography, spacing and components are defined once in the theme and reused, so a heading or a button looks the same on every page. When the design changes later, the change is made in one place in the theme and carries across the whole site, instead of being repeated page by page.',
      },
    ],
    delivered: ['Custom WordPress theme', 'Page template development', 'Front-end implementation of the design'],
    stack: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    outcome: null,
    links: [{ label: 'www.jdhcap.com', url: 'https://www.jdhcap.com/' }],
  },

  {
    slug: 'summit-sre',
    name: 'Summit SRE',
    hue: 190,
    mark: 'Su',
    featured: false,
    tags: ['WordPress'],
    summary: 'Custom Elementor template kits, animations and speed optimisation.',
    client: 'Summit SRE',
    engagement: null,
    period: null,
    role: 'Elementor template kits, animations, performance',
    overview:
      "I built custom Elementor template kits for Summit SRE (reusable sets of layouts the team can build pages from), together with the site's animations, and optimised it for speed.",
    challenge:
      'Page builders make sites easy to edit and easy to slow down. Template kits keep pages consistent; performance work keeps the builder output fast.',
    approach: [
      { title: 'Template kits', description: 'Built custom Elementor template kits for consistent, reusable layouts.' },
      { title: 'Motion', description: 'Implemented animations.' },
      { title: 'Speed', description: 'Optimised the site for speed.' },
    ],
    delivered: ['Custom Elementor template kits', 'Animations', 'Speed optimisation'],
    stack: ['WordPress', 'Elementor'],
    outcome: null,
    links: [{ label: 'summitsre.com', url: 'https://summitsre.com/' }],
  },
  {
    slug: 'cz-finance',
    name: 'CZ Finance',
    hue: 160,
    mark: 'CZ',
    featured: false,
    tags: ['WordPress', 'SEO'],
    summary: 'A custom Elementor-based theme with speed and SEO optimisation.',
    client: 'CZ Finance',
    engagement: null,
    period: null,
    role: 'Theme development, speed and SEO',
    overview: 'For CZ Finance I built a custom theme based on Elementor and optimised the site for speed and search.',
    challenge: null,
    approach: [
      { title: 'Custom Elementor theme', description: 'Built a custom theme on top of Elementor.' },
      { title: 'Speed', description: 'Optimised loading performance.' },
      { title: 'SEO', description: 'Implemented SEO optimisation.' },
    ],
    delivered: ['Custom theme based on Elementor', 'Speed optimisation', 'SEO optimisation'],
    stack: ['WordPress', 'Elementor'],
    outcome: null,
    links: [{ label: 'cz.finance', url: 'https://cz.finance/' }],
  },
  {
    slug: 'newtarget',
    name: 'newtarget',
    hue: 230,
    mark: 'nt',
    featured: false,
    tags: ['WordPress', 'SEO'],
    summary: "Front-end development, SEO optimisation and security updates for the agency's own website.",
    client: 'newtarget, inc.: digital agency, Washington, DC',
    engagement: 'Full-time · Web Developer & DevOps Engineer',
    period: 'During 2020–2023',
    role: 'Front end, SEO, security',
    overview:
      "Besides client work at newtarget, I worked on the agency's own website: front-end development, SEO optimisation and security updates.",
    challenge: null,
    approach: [
      { title: 'Front end', description: 'Front-end development of the agency site.' },
      { title: 'SEO', description: 'SEO optimisation.' },
      { title: 'Security', description: 'Security updates.' },
    ],
    delivered: ['Front-end development', 'SEO optimisation', 'Security updates'],
    stack: ['WordPress'],
    outcome: null,
    links: [{ label: 'www.newtarget.com', url: 'https://www.newtarget.com/' }],
  },
];
