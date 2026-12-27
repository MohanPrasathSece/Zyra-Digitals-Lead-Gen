import express from "express";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs/promises";
import compression from "compression";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. Extreme PageSpeed Core Web Vitals Optimization (Crucial for Google SEO Ranking)
app.use(compression());

// Enable CORS for all routes
app.use(cors({
  origin: ['http://localhost:8080', 'http://localhost:8081', 'http://localhost:8082'],
  credentials: true
}));

// Set proper MIME types and aggressive caching for static assets (Achieves 100/100 Lighthouse Speed)
app.use(express.static(path.join(__dirname, "dist"), {
  maxAge: '365d',
  // Do not auto-serve index.html for "/" or redirect directory paths like "/blogs" -> "/blogs/".
  // Prerendered HTML files (e.g. dist/blogs.html) are served directly by the handler below.
  index: false,
  redirect: false,
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (filePath.endsWith('.mjs')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (filePath.endsWith('.json')) {
      res.setHeader('Content-Type', 'application/json');
    } else if (filePath.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    }
  }
}));

// Explicit manifest.json route
app.get('/manifest.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.sendFile(path.join(__dirname, 'dist', 'manifest.json'));
});

app.use(express.json({ limit: "200kb" }));

app.post("/api/contact", async (req, res) => {
  const { name, phone, email, message } = req.body ?? {};
  const timestamp = new Date().toISOString();

  console.log(`\n==================================================`);
  console.log(`[SMTP INCOMING LEAD] ${timestamp}`);
  console.log(`Client Name   : ${name || "(empty)"}`);
  console.log(`Client Email  : ${email || "(empty)"}`);
  console.log(`Client Phone  : ${phone || "(empty)"}`);
  console.log(`Message Details:`);
  console.log(message || "(empty)");
  console.log(`==================================================`);

  if (!name || !phone || !email || !message) {
    console.error(`[SMTP ERROR] Validation failed: Missing required fields.`);
    return res.status(400).json({
      ok: false,
      error: "Missing required fields. Please fill in all required inputs."
    });
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    ADMIN_EMAIL,
    FROM_EMAIL,
  } = process.env;

  const adminRecipient = ADMIN_EMAIL || "mohanprasathofficial@gmail.com";
  const fromAddress = FROM_EMAIL || (SMTP_USER ? `Zyra Digitals <${SMTP_USER}>` : "Zyra Digitals <zyradigitalsofficial@gmail.com>");

  // Check if SMTP is configured
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.warn(`[SMTP WARN] SMTP credentials are not configured in environment (.env).`);
    console.log(`[SMTP SIMULATION] Submission logged locally. Both Admin & Customer emails were simulated successfully.`);
    return res.json({
      ok: true,
      simulated: true,
      message: "Lead received and logged in server terminal (SMTP credentials not yet supplied in .env)."
    });
  }

  const isSecure = SMTP_SECURE === "true" || Number(SMTP_PORT) === 465;

  console.log(`[SMTP CONFIG] Connecting to host: ${SMTP_HOST}:${SMTP_PORT} (secure: ${isSecure}) as ${SMTP_USER}`);

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: isSecure,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
  });

  try {
    // Verify SMTP connection
    await transporter.verify();
    console.log(`[SMTP STATUS] Connection verified successfully with ${SMTP_HOST}.`);

    // 1. Prepare and send Admin notification email
    const adminMailOptions = {
      to: adminRecipient,
      from: fromAddress,
      replyTo: email,
      subject: `🚨 New Website Lead: ${name} (${phone})`,
      text: `NEW LEAD RECEIVED ON ZYRA DIGITALS\n\nName: ${name}\nPhone / WhatsApp: ${phone}\nEmail: ${email}\nTime: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST\n\nProject Details:\n${message}\n\n---\nZyra Digitals Lead Generation Platform`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; rounded: 12px; background-color: #ffffff;">
          <div style="border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px;">
            <h2 style="color: #1e3a8a; margin: 0; font-size: 20px;">🚀 New Website Lead Received</h2>
            <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Received at: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
          </div>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #475569; width: 140px; font-weight: bold;">Client Name:</td>
              <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #475569; font-weight: bold;">Phone / WhatsApp:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}" style="color: #2563eb; text-decoration: none;">${phone} (Chat on WhatsApp)</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #475569; font-weight: bold;">Email:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></td>
            </tr>
          </table>
          <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; padding: 14px 16px; border-radius: 4px; margin-bottom: 24px;">
            <p style="margin: 0 0 6px 0; font-weight: bold; color: #1e293b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Project Requirements:</p>
            <p style="margin: 0; color: #334155; white-space: pre-line; line-height: 1.6; font-size: 14px;">${message}</p>
          </div>
          <p style="font-size: 12px; color: #94a3b8; margin: 0; text-align: center;">Zyra Digitals Lead Gen Engine • Malumichampatti, Coimbatore</p>
        </div>
      `,
    };

    // 2. Prepare and send Customer confirmation / thank you email
    const customerMailOptions = {
      to: email,
      from: fromAddress,
      subject: `Thank you for contacting Zyra Digitals! We received your enquiry`,
      text: `Hi ${name},\n\nThank you for reaching out to Zyra Digitals!\n\nWe have received your enquiry and our team is already reviewing your details. We guarantee a reply within 1 hour during our working hours (8:00 AM to 12:00 AM IST) with your free website audit and project proposal.\n\nNeed immediate assistance? Feel free to message or call us anytime:\nWhatsApp: +91 90254 21149 (https://wa.me/919025421149)\nEmail: zyradigitalsofficial@gmail.com\n\nSummary of your enquiry:\n${message}\n\nBest regards,\nMohan Prasath S & The Zyra Digitals Team\nhttps://www.zyradigitals.com`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 14px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #1e40af; font-size: 24px; margin: 0 0 6px 0; font-weight: 800;">Zyra Digitals</h1>
            <p style="color: #64748b; font-size: 14px; margin: 0;">Website Design, SEO &amp; Branding Agency</p>
          </div>

          <div style="background-color: #eff6ff; border-radius: 12px; padding: 20px; margin-bottom: 24px; text-align: center;">
            <h2 style="color: #1e3a8a; font-size: 18px; margin: 0 0 8px 0;">Thank You for Reaching Out, ${name}!</h2>
            <p style="color: #3b82f6; font-size: 14px; font-weight: 600; margin: 0;">We have received your project details and are preparing your free audit.</p>
          </div>

          <p style="color: #334155; font-size: 15px; line-height: 1.6; margin-bottom: 16px;">
            Our team is reviewing your requirements. We guarantee a response <strong>within 1 hour</strong> during our working hours (<strong>8:00 AM to 12:00 AM IST</strong>, 7 days a week).
          </p>

          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin-bottom: 24px;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: #475569; font-size: 13px; text-transform: uppercase;">Your Enquiry Summary:</p>
            <p style="margin: 0; color: #1e293b; font-size: 14px; white-space: pre-line; line-height: 1.5;">${message}</p>
          </div>

          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-bottom: 20px; text-align: center;">
            <p style="color: #475569; font-size: 14px; margin: 0 0 12px 0;">Need immediate assistance or want to talk now?</p>
            <a href="https://wa.me/919025421149?text=${encodeURIComponent("Hi Zyra Digitals, I just submitted an enquiry on your website.")}" style="display: inline-block; background-color: #25D366; color: #ffffff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 8px; font-size: 14px; margin-right: 8px;">
              Chat on WhatsApp (+91 90254 21149)
            </a>
          </div>

          <p style="font-size: 12px; color: #94a3b8; text-align: center; margin: 0; border-top: 1px solid #f1f5f9; padding-top: 14px;">
            Zyra Digitals • Coimbatore, Tamil Nadu, India • <a href="https://www.zyradigitals.com" style="color: #2563eb;">www.zyradigitals.com</a>
          </p>
        </div>
      `,
    };

    console.log(`[SMTP SENDING] Dispatching notification to Admin: ${adminRecipient}...`);
    const adminResult = await transporter.sendMail(adminMailOptions);
    console.log(`[SMTP SUCCESS] Admin email delivered. MessageId: ${adminResult.messageId}`);

    console.log(`[SMTP SENDING] Dispatching confirmation to Customer: ${email}...`);
    const customerResult = await transporter.sendMail(customerMailOptions);
    console.log(`[SMTP SUCCESS] Customer email delivered. MessageId: ${customerResult.messageId}`);

    return res.json({
      ok: true,
      messageId: adminResult.messageId,
      message: "Lead processed and emails dispatched successfully to admin and customer.",
      adminRecipient,
      customerRecipient: email,
      timestamp,
      steps: [
        "1. Validated incoming lead inputs (Name, Phone, Email, Message)",
        `2. Connected to SMTP host ${SMTP_HOST}:${SMTP_PORT} via SSL/TLS`,
        `3. Verified SMTP authentication for ${SMTP_USER}`,
        `4. Admin lead notification dispatched to ${adminRecipient} (MessageId: ${adminResult.messageId})`,
        `5. Customer confirmation receipt dispatched to ${email} (MessageId: ${customerResult.messageId})`
      ]
    });
  } catch (smtpError) {
    console.error(`\n❌ [SMTP ERROR OCCURRED]`);
    console.error(`Error Code    : ${smtpError.code || "N/A"}`);
    console.error(`Error Message : ${smtpError.message}`);
    console.error(`Full Stack Trace:`);
    console.error(smtpError);
    console.error(`==================================================\n`);

    return res.status(500).json({
      ok: false,
      error: "SMTP delivery encountered an issue. Please contact us directly on WhatsApp (+91 90254 21149) or Email (zyradigitalsofficial@gmail.com).",
      details: smtpError.message,
    });
  }
});

const BASE_URL = "https://www.zyradigitals.com";
const OG_IMAGE_PATHS = {
  website: '/og/web-design.jpg',
  seo: '/og/seo.jpg',
  blog: '/og/blog.jpg',
  work: '/og/work.jpg',
};

function getOgImageForRoute(route) {
  if (route.startsWith('/blogs')) return OG_IMAGE_PATHS.blog;
  if (
    route === '/seo' ||
    route === '/local-seo' ||
    route === '/google-business-profile-optimisation'
  ) {
    return OG_IMAGE_PATHS.seo;
  }
  if (
    route === '/about' ||
    route === '/our-work' ||
    route.startsWith('/our-work/') ||
    route === '/services' ||
    route === '/industries' ||
    route.startsWith('/industries/')
  ) {
    return OG_IMAGE_PATHS.work;
  }
  if (['/privacy-policy', '/terms-of-use', '/accessibility'].includes(route)) {
    return '/zyra-digitals-logo.jpg';
  }
  return OG_IMAGE_PATHS.website;
}

// Backend SEO Setup
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(
`User-agent: *
Allow: /

# Search and answer-engine crawlers explicitly allowed (discoverability).
# Training crawlers such as GPTBot / CCBot are intentionally NOT listed here,
# so their access remains governed by "User-agent: *" above.

User-agent: Googlebot
Allow: /
User-agent: Googlebot-Image
Allow: /
User-agent: Bingbot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`
  );
});

// Blog articles. Titles, descriptions, dates and images mirror src/lib/blog.ts.
const BLOG_POSTS = [
  {
    slug: 'website-design-cost-coimbatore-2026',
    title: 'Website Design Cost in Coimbatore: 2026 Guide',
    seoTitle: 'Website Design Cost in Coimbatore: 2026 Guide',
    desc: 'This guide breaks down website design cost in Coimbatore in 2026, explains the gap between a low-cost template and a search-ready business site, and shows hidden recurring costs.',
    date: '2026-12-26',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'buy-domain-name-india-guide',
    title: 'How to Buy a Domain Name in India: Complete Beginner\'s Guide',
    seoTitle: 'How to Buy a Domain Name in India (2027 Pricing & Tips)',
    desc: 'Learn how to buy a domain name in India safely in 2027. Compare .com vs .in pricing, renewal traps, best registrars in India, and domain ownership rules.',
    date: '2026-12-22',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-small-business-website-india-guide',
    title: 'How to Create a Website for a Small Business in India',
    seoTitle: 'How to Create a Small Business Website in India (2027 Guide)',
    desc: 'Complete 2027 roadmap to creating a small business website in India that wins customer trust and enquiries—pages needed, WhatsApp & forms, local SEO & launch steps.',
    date: '2026-12-18',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'rank-business-google-maps-coimbatore',
    title: 'How to Rank Your Business on Google Maps in Coimbatore: A Complete Guide',
    seoTitle: 'Rank Your Business on Google Maps in Coimbatore (2026 Guide)',
    desc: 'Step-by-step tactical guide to ranking in Coimbatore\'s top 3 Google Map Pack results in 2026. Covers GBP categories, suspension-safe verification, reviews, local citations, and website signals.',
    date: '2026-12-14',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-website-for-free-using-ai',
    title: 'How to Create a Website for Free Using AI in 2027: A Step-by-Step Guide',
    seoTitle: 'How to Create a Website for Free Using AI in 2027',
    desc: 'Learn how to create a website for free using AI in 2027. Explore free AI website builders, step-by-step instructions, useful prompts and SEO tips.',
    date: '2026-12-10',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-online-store-india-without-coding',
    title: 'How to Create an Online Store in India Without Coding',
    seoTitle: 'How to Create an Online Store in India Without Coding (2027)',
    desc: 'Step-by-step guide to creating an online store in India without coding. Set up catalogues, Razorpay/Cashfree UPI payments, GST billing, and Pan-India shipping.',
    date: '2026-12-06',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-website-without-coding-2027',
    title: 'How to Create a Website Without Coding in 2027: A Beginner\'s Guide',
    seoTitle: 'How to Create a Website Without Coding in 2027 (India Guide)',
    desc: 'Learn how to create a website without coding in India in 2027. Compare no-code website builders, step-by-step setup, Indian payment & domain tips, and SEO basics.',
    date: '2026-12-02',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'generate-more-leads-business-website',
    title: 'How to Generate More Leads Through Your Business Website',
    seoTitle: 'How to Generate More Leads Through Your Business Website (2026)',
    desc: 'Getting website visitors without enquiries? Discover practical conversion rate optimization (CRO), trust architecture, offer framing, form UX, and speed fixes that turn browsers into real leads.',
    date: '2026-11-28',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-wordpress-website-from-scratch-2027',
    title: 'How to Create a WordPress Website From Scratch in 2027',
    seoTitle: 'How to Create a WordPress Website From Scratch in 2027 (India)',
    desc: 'Step-by-step beginner guide to creating a self-hosted WordPress website in India in 2027. Domain, hosting, lightweight themes, security plugins & SEO setup.',
    date: '2026-11-24',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'website-design-company-coimbatore-guide',
    title: 'Why Your Business Website Gets Visitors But Zero Calls in Coimbatore',
    seoTitle: 'Why Business Websites Get Zero Calls in Coimbatore (2026 Fix)',
    desc: 'Getting website visits without phone calls or WhatsApp enquiries? See the real reasons local business websites lose buyers on mobile and how to fix them cleanly.',
    date: '2026-11-20',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'seo-services-coimbatore-business-guide',
    title: 'Why Competitors Rank Above You on Google in Coimbatore (And How to Fix It)',
    seoTitle: 'Why Competitors Outrank You on Google in Coimbatore (SEO Fix)',
    desc: 'Tired of paying for ads while competitors take free clicks on Google? Discover the real SEO mistakes hiding your site from local buyers and how to fix them.',
    date: '2026-11-16',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-professional-business-email-domain',
    title: 'How to Create a Professional Business Email Using Your Domain',
    seoTitle: 'How to Create a Business Email With Your Domain (2027 Guide)',
    desc: 'Learn how to create a professional business email using your own domain in India. Compare Zoho Mail, Google Workspace, Microsoft 365 & DNS MX setup steps.',
    date: '2026-11-12',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'best-web-hosting-india-guide',
    title: 'How to Choose the Best Hosting for Your Website in India',
    seoTitle: 'How to Choose the Best Web Hosting in India (2027 Guide)',
    desc: 'Confused by web hosting plans in India? Compare shared, cloud VPS, WordPress & static hosting—Indian servers, hidden renewal prices, SSL, and uptime tips.',
    date: '2026-11-08',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'local-seo-coimbatore-2026',
    title: 'Local SEO in 2026: How Coimbatore Businesses Can Get More Customers from Google',
    seoTitle: 'Local SEO in Coimbatore: Get More Customers from Google (2026)',
    desc: 'Learn how local SEO works in Coimbatore in 2026. Practical guide to ranking in the Google Map Pack, local service pages, reviews, citations, and capturing high-intent nearby customers.',
    date: '2026-11-04',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'grow-organic-traffic-website-2026',
    title: 'How to Grow Organic Traffic to Your Website in 2026',
    seoTitle: 'How to Grow Organic Traffic to Your Website in 2026 (Complete Roadmap)',
    desc: 'A realistic, battle-tested 2026 roadmap to grow organic search traffic sustainably: technical indexability, topical clusters, intent mapping, internal linking, E-E-A-T, and AI search readiness.',
    date: '2026-10-31',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'create-portfolio-website-for-free',
    title: 'How to Create a Portfolio Website for Free: Step-by-Step Guide',
    seoTitle: 'How to Create a Portfolio Website for Free (2027 Student Guide)',
    desc: 'Learn how to create a professional portfolio website for free in 2027. Ideal for students, developers, designers, and freelancers in India with structure & tool tips.',
    date: '2026-10-27',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'make-website-mobile-friendly-beginners-guide',
    title: 'How to Make Your Website Mobile-Friendly: A Beginner\'s Guide',
    seoTitle: 'How to Make Your Website Mobile-Friendly (2027 Checklist)',
    desc: 'Learn how to make your website mobile-friendly for Indian smartphone users. Fix unreadable text, horizontal scrolling, slow 4G images, and mobile SEO issues.',
    date: '2026-10-23',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'connect-domain-name-to-website-guide',
    title: 'How to Connect a Domain Name to Your Website: Step-by-Step Guide',
    seoTitle: 'How to Connect a Domain Name to Your Website (DNS Guide)',
    desc: 'Easy beginner guide to connecting a domain name to your website using Nameservers, A records, and CNAME records—without breaking business emails.',
    date: '2026-10-19',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'landing-page-design-coimbatore-guide',
    title: 'Burning Money on Google or Instagram Ads With Weak Leads? Fix Your Landing Page',
    seoTitle: 'Ads Getting Clicks But No Leads? Simple Landing Page Fixes',
    desc: 'Sending ad clicks to your generic homepage wastes ad budget fast. Learn how one focused landing page turns expensive clicks into booked calls and WhatsApp chats.',
    date: '2026-10-15',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'website-redesign-company-coimbatore-guide',
    title: 'Does Your Website Look Old? How to Redesign Without Losing Google Rankings',
    seoTitle: 'Old Website Losing Customers? Redesign Safely Without Dropping SEO',
    desc: 'An outdated, non-mobile website hurts credibility—even for great businesses. Learn when to refresh vs rebuild and how to protect your Google rankings during redesign.',
    date: '2026-10-11',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'ui-ux-design-company-coimbatore-guide',
    title: 'Why Visitors Leave Your Website in 10 Seconds Without Enquiring',
    seoTitle: 'Why Visitors Bounce Fast: Fixing Website & App UX Friction',
    desc: 'Confusing menus, hidden contact buttons, and slow mobile layouts quietly kill leads. Spot the everyday UI/UX problems making buyers press Back and fix them.',
    date: '2026-10-07',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'website-speed-optimisation-coimbatore-guide',
    title: 'Website Fast on Office Wi-Fi But Slow on Mobile Data? Why It Loses Buyers',
    seoTitle: 'Slow on Mobile 4G? How to Fix Website Loading Speed in 2026',
    desc: 'Heavy photos and extra scripts freeze mobile screens on 4G connections. Find out what slows business sites down and simple speed fixes that keep visitors waiting less.',
    date: '2026-10-03',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'ecommerce-website-design-coimbatore-guide',
    title: 'Tired of Instagram DMs and Marketplace Fees? How to Sell Online Yourself',
    seoTitle: 'Stop Losing Margin to Fees: Sell Online With Your Own Store',
    desc: 'Spending hours replying to price DMs or losing profits to marketplace commissions? See how a simple UPI-ready online store lets customers order directly.',
    date: '2026-09-29',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'wordpress-website-design-coimbatore-guide',
    title: 'Struggling With a Slow WordPress Site or Hard-to-Edit Pages? What to Fix',
    seoTitle: 'Slow or Hard-to-Edit WordPress Site? Simple Fixes That Work',
    desc: 'WordPress makes editing easy—until heavy themes and too many plugins slow your site down. See how to keep self-editing simple without hurting speed or SEO.',
    date: '2026-09-25',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'seo-vs-aeo-vs-geo-2026',
    title: 'SEO vs AEO vs GEO: How Businesses Can Get Discovered on Google and AI Search in 2026',
    seoTitle: 'SEO vs AEO vs GEO: Getting Found on Google and AI Search',
    desc: 'Compare traditional SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) in 2026. Learn how to rank in Google SERPs, featured answers, ChatGPT, Perplexity, and AI Overviews.',
    date: '2026-09-21',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'seo-content-writing-coimbatore-guide',
    title: 'Why Generic Website Text and AI Blogs Fail to Win Google Traffic or Trust',
    seoTitle: 'Why Generic Website Copy Fails to Rank (And What Buyers Read)',
    desc: 'Vague slogans and copy-paste AI blogs fail to convince real buyers or rank on Google. Learn how clear, honest website copy turns visitors into confident enquiries.',
    date: '2026-09-17',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'branding-agency-coimbatore-guide',
    title: 'Why Good Businesses Lose Trust Online Over Inconsistent Branding in Coimbatore',
    seoTitle: 'Fixing Inconsistent Branding & Trust Gaps for Businesses (2026)',
    desc: 'Delivering great work offline while looking mismatched online costs customer trust and pricing power. Learn how a clear brand system fixes that fast.',
    date: '2026-09-13',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'logo-design-coimbatore-business-guide',
    title: 'Why Cheap App Logos Break on Signboards, Packaging, and Uniforms',
    seoTitle: 'Why DIY App Logos Fail in Print & How to Design a Real Vector Logo',
    desc: 'Picked a quick logo online only to see it blur on visiting cards, LED boards, or WhatsApp? Here is how to avoid costly reprints and design a logo that scales.',
    date: '2026-09-09',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'website-maintenance-services-coimbatore-guide',
    title: 'Broken Forms, Expired SSL & Sudden Downtime: Why Websites Fail After Launch',
    seoTitle: 'Contact Forms Broken or Site Hacked? Website Maintenance Guide',
    desc: 'Most websites look fine on the surface while lead emails fail silently or security gaps grow. Learn simple monthly checks that prevent costly downtime.',
    date: '2026-09-05',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'mvp-development-company-coimbatore-guide',
    title: 'Avoid Burning Startup Budget: How to Test Your Web Product Idea Fast',
    seoTitle: 'How to Launch a Simple MVP Product Fast Without Wasting Budget',
    desc: 'Too many startups spend months building extra features nobody uses yet. Learn how to launch the core product fast, get real customer feedback, and save money.',
    date: '2026-09-01',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'dental-clinic-seo-google-search-2026',
    title: 'How Dental Clinics Can Get More Patients Through Google Search in 2026',
    seoTitle: 'How Dental Clinics Can Get More Patients Through Google Search (2026)',
    desc: 'Complete dental clinic SEO playbook for 2026. Learn how dentists can capture high-value implant, root canal, aligner, and emergency bookings organically through Google Maps and search.',
    date: '2026-08-28',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'seo-for-interior-designers-2026',
    title: 'SEO for Interior Designers: How to Get More Interior Design Projects from Google',
    seoTitle: 'SEO for Interior Designers: Get More Design Projects from Google (2026)',
    desc: 'Step-by-step SEO strategy for interior designers and architecture studios. Turn visual portfolios into Google-ranked project pages, capture turnkey home & office clients, and convert search traffic.',
    date: '2026-08-24',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'real-estate-seo-leads-google-2026',
    title: 'Real Estate SEO: How Property Businesses Can Get More Leads from Google',
    seoTitle: 'Real Estate SEO: Get More Property Leads from Google (2026 Guide)',
    desc: 'How builders, residential developers, plotted community promoters, and commercial realtors can win direct organic buyer enquiries from Google Search and Maps instead of relying solely on property portals.',
    date: '2026-08-20',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
  {
    slug: 'solar-company-lead-generation-online-2026',
    title: 'How Solar Companies Can Generate Quality Leads Online in 2026',
    seoTitle: 'How Solar Companies Can Generate Quality Leads Online (2026 Guide)',
    desc: 'Discover how solar EPC firms and rooftop installers generate qualified residential, commercial, and industrial site-survey leads online through SEO, calculators, subsidy guides, and local search.',
    date: '2026-08-16',
    image: 'https://www.zyradigitals.com/og/blog.jpg',
  },
];

// Published project case studies. Slugs mirror src/lib/projects.ts.
const PROJECT_WORKS = [
  { slug: "precision-root-canal", name: "Precision Root Canal Therapy & Hygiene", industry: "Specialist Dental Care" },
  { slug: "orchid-dental", name: "Orchid Dental", industry: "General & Family Dentistry" },
  { slug: "happy-dental-agency", name: "Happy Dental Agency", industry: "Dental Recruitment & Staffing" },
  { slug: "career-upgrade-dental-nursing-school", name: "Career Upgrade Dental Nursing School", industry: "Dental Education & Training" },
  { slug: "nirvana-spine-pain-clinic", name: "Nirvana Spine & Pain Clinic", industry: "Spine & Pain Management" },
  { slug: "phoenix-mediclinic", name: "Phoenix Mediclinic", industry: "Multispeciality Healthcare" },
  { slug: "qualitech-connectronics", name: "Qualitech Connectronics", industry: "Industrial Electronics & E-Commerce" },
  { slug: "achyutam-organics", name: "Achyutam Organics", industry: "Organic Dairy & E-commerce" },
  { slug: "xivi", name: "XIVI", industry: "Jewellery & E-commerce" },
  { slug: "amzcoz", name: "AMZCOZ", industry: "Marketplace & Quick Commerce" },
  { slug: "apex-revops", name: "Apex RevOps", industry: "B2B Lead Generation & Automation" },
  { slug: "autodigix", name: "AutoDigix CRM", industry: "Workforce Management & HR Tech" },
  { slug: "e-com-elevate-solutions", name: "E Com Elevate Solutions", industry: "E-Commerce Growth & Tech Solutions" },
  { slug: "the-asset-office", name: "The Asset Office", industry: "Crypto & Digital Asset Advisory" },
  { slug: "the-investor-office", name: "The Investor Office", industry: "Investment Solutions & Financial Advisory" },
  { slug: "elite-chain", name: "Elite Chain", industry: "AI & Blockchain Technology" },
  { slug: "kpj-advocates", name: "KPJ Advocates", industry: "Legal Services" },
  { slug: "filizat-metals", name: "Filizat Metals", industry: "Metal Manufacturing" },
  { slug: "skr-metal-suppliers", name: "SKR Metal Suppliers", industry: "Industrial & Metal Suppliers" },
  { slug: "big-bang-tech-solutions", name: "Big Bang Tech Solutions", industry: "Technology Consulting & AI Products" },
  { slug: "chakrabyte-security", name: "Chakrabyte Security", industry: "Cybersecurity Education & Training" },
  { slug: "employee-management-saas", name: "Employee Management System", industry: "HR Tech & SaaS Platform" },
  { slug: "the-report-desk", name: "The Report Desk", industry: "Digital Journalism & Media" },
];

// FAQ content. Mirrors src/components/HomeFAQ.tsx so that answer-engine
// crawlers, which do not execute JavaScript, still see the FAQ markup.
// Keep in sync with src/components/HomeFAQ.tsx.
const GENERAL_FAQS = [
  { q: 'How much does a business website cost?', a: 'Website pricing depends on the number of pages, features and requirements. Contact us for a quote.' },
  { q: 'Do you provide SEO services?', a: 'Yes. We provide SEO services to help businesses improve their Google visibility and attract relevant visitors.' },
  { q: 'How long does website development take?', a: 'It depends on the project size and features. We will share an estimated timeline before starting.' },
  { q: 'Do you work with businesses outside Coimbatore?', a: 'Yes. We work with clients across India and internationally through online communication.' },
  { q: 'Can I contact you for both website design and SEO?', a: 'Yes. We provide website design, SEO and branding services.' },
];

const SERVICE_FAQS = [
  { q: 'Do you build responsive, mobile-friendly websites?', a: 'Always. We design mobile-first, because most of your visitors will browse on a phone. Every site we deliver is fast, responsive and tested across mobile, tablet and desktop.' },
  { q: 'How long until I see results from SEO?', a: 'SEO timing varies with your website, competition and target searches. We do not promise a ranking date; we report progress and adjust the work regularly.' },
  { q: 'Can you redesign my existing website?', a: 'Yes. We can modernise your current site, improve its speed and conversion rate, or build a completely new one - while keeping the parts that already work well.' },
  { q: 'Do you provide branding and logo design?', a: 'We do. From logos and colour systems to brand guidelines and social media assets, we create a consistent identity that makes your business look credible and memorable.' },
];

// Published service definitions for the two primary service pages.
const SERVICE_DEFS = {
  '/web-design': {
    name: 'Website Design & Development',
    description:
      'Professional website design and development for businesses in Coimbatore and across India, including business websites, e-commerce stores and lead-generation websites.',
    serviceType: 'Website design and development',
    offers: [
      { name: 'Portfolio Website' },
      { name: 'Business Website' },
      { name: 'E-commerce Website' },
    ],
    faqs: SERVICE_FAQS,
  },
  '/seo': {
    name: 'Search Engine Optimisation (SEO)',
    description:
      'SEO services for businesses in Coimbatore and across India, including local SEO, on-page SEO, technical SEO, content optimisation and monthly reporting.',
    serviceType: 'Search engine optimisation',
    offers: [
      { name: 'Starter SEO (Local SEO)' },
      { name: 'Growth SEO (Complete SEO)' },
      { name: 'Authority SEO (SEO + Lead Tracking)' },
    ],
    faqs: SERVICE_FAQS,
  },
};

// Service, location and industry landing pages. Titles and descriptions mirror
// src/lib/services.ts, src/lib/locations.ts and src/lib/site.ts.
// `group` drives the breadcrumb parent; `priority` feeds the XML sitemap.
const LANDING_PAGES = [
  // Hubs
  { path: '/services', name: 'Services', group: 'hub', priority: '0.9', title: 'Our Services | Web Design, SEO & Branding - Zyra Digitals', desc: 'Explore every service Zyra Digitals offers - website design, SEO, logo design, ecommerce, maintenance and more. Coimbatore based, working online across India.' },
  { path: '/locations', name: 'Locations', group: 'hub', priority: '0.8', title: 'Areas We Serve | Website Design Across Tamil Nadu & Kerala', desc: 'Zyra Digitals designs websites and runs SEO for businesses in Coimbatore, Tiruppur, Erode, Salem, Chennai and Kochi. Based in Coimbatore, working 100% online.' },

  // Service pages
  { path: '/logo-design', name: 'Logo Design', group: 'service', priority: '0.8', title: 'Logo Design in Coimbatore | Zyra Digitals', desc: 'Professional logo design in Coimbatore with original concepts, multiple file formats and full ownership of your files. Free quote within 1 hour.' },
  { path: '/ecommerce-website-design', name: 'Ecommerce Website Design', group: 'service', priority: '0.8', title: 'Ecommerce Website Design in Coimbatore | Zyra Digitals', desc: 'Online store design in Coimbatore with secure checkout, product pages and mobile-first layouts your customers can trust. Free quote within 1 hour.' },
  { path: '/website-redesign', name: 'Website Redesign', group: 'service', priority: '0.8', title: 'Website Redesign in Coimbatore | Zyra Digitals', desc: 'Website redesign in Coimbatore that keeps what works and fixes what does not, with faster pages and mobile-friendly design. Free quote within 1 hour.' },
  { path: '/landing-page-design', name: 'Landing Page Design', group: 'service', priority: '0.8', title: 'Landing Page Design in Coimbatore | Zyra Digitals', desc: 'Landing page design in Coimbatore built around one clear offer, with focused copy and a simple enquiry form. Free quote within 1 hour.' },
  { path: '/website-maintenance', name: 'Website Maintenance', group: 'service', priority: '0.8', title: 'Website Maintenance in Coimbatore | Zyra Digitals', desc: 'Website maintenance in Coimbatore covering updates, backups, security checks and small content changes. Free quote within 1 hour.' },
  { path: '/local-seo', name: 'Local SEO', group: 'service', priority: '0.8', title: 'Local SEO Services in Coimbatore | Zyra Digitals', desc: 'Local SEO in Coimbatore that helps nearby customers find your business on Google Maps and search. Honest, steady work. Free quote within 1 hour.' },
  { path: '/google-business-profile-optimisation', name: 'Google Business Profile Optimisation', group: 'service', priority: '0.8', title: 'Google Business Profile Optimisation in Coimbatore', desc: 'Google Business Profile optimisation in Coimbatore so local customers find and call you. Accurate details, complete profile. Free quote within 1 hour.' },
  { path: '/ui-ux-design', name: 'UI/UX Design', group: 'service', priority: '0.8', title: 'UI/UX Design Services in Coimbatore | Zyra Digitals', desc: 'UI/UX design in Coimbatore that makes websites and apps easy to use, with clear layouts and simple journeys. Free quote within 1 hour.' },
  { path: '/mvp-development', name: 'MVP Development', group: 'service', priority: '0.8', title: 'MVP Development for Startups | Zyra Digitals', desc: 'MVP development for startups in Coimbatore, focused on launching your core idea fast and learning from real users. Free quote within 1 hour.' },
  { path: '/website-speed-optimisation', name: 'Website Speed Optimisation', group: 'service', priority: '0.8', title: 'Website Speed Optimisation in Coimbatore | Zyra Digitals', desc: 'Website speed optimisation in Coimbatore to make your pages load faster on mobile and desktop. Measurable, careful work. Free quote within 1 hour.' },
  { path: '/wordpress-website-design', name: 'WordPress Website Design', group: 'service', priority: '0.8', title: 'WordPress Website Design in Coimbatore | Zyra Digitals', desc: 'WordPress website design in Coimbatore that you can update yourself, with a clean build and a simple editing workflow. Free quote within 1 hour.' },
  { path: '/seo-content-writing', name: 'SEO Content Writing', group: 'service', priority: '0.8', title: 'SEO Content Writing in Coimbatore | Zyra Digitals', desc: 'SEO content writing in Coimbatore for pages and blogs that read well and answer real questions your customers search for. Free quote within 1 hour.' },

  // Location pages
  { path: '/website-design-coimbatore', name: 'Coimbatore', group: 'location', priority: '0.9', title: 'Website Design in Coimbatore | Zyra Digitals', desc: 'Zyra Digitals is a Coimbatore-based agency building fast, mobile-friendly websites for local businesses. Free quote within 1 hour.' },
  { path: '/website-design-tiruppur', name: 'Tiruppur', group: 'location', priority: '0.7', title: 'Website Design in Tiruppur | Zyra Digitals', desc: 'Zyra Digitals, a Coimbatore-based agency, designs websites for Tiruppur garment and textile businesses. Work delivered online. Free quote within 1 hour.' },
  { path: '/website-design-erode', name: 'Erode', group: 'location', priority: '0.7', title: 'Website Design in Erode | Zyra Digitals', desc: 'Coimbatore-based Zyra Digitals builds websites for Erode textile and agri businesses, delivered online. Free quote in 1 hour.' },
  { path: '/website-design-salem', name: 'Salem', group: 'location', priority: '0.7', title: 'Website Design in Salem | Zyra Digitals', desc: 'Zyra Digitals, based in Coimbatore, designs professional websites for Salem businesses, delivered remotely. Free quote in 1 hour.' },
  { path: '/website-design-chennai', name: 'Chennai', group: 'location', priority: '0.7', title: 'Website Design in Chennai | Zyra Digitals', desc: 'Zyra Digitals, a Coimbatore-based agency, builds fast, mobile-friendly websites for Chennai businesses. Delivered online. Free quote within 1 hour.' },
  { path: '/website-design-kochi', name: 'Kochi', group: 'location', priority: '0.7', title: 'Website Design in Kochi | Zyra Digitals', desc: 'Coimbatore-based Zyra Digitals designs websites for Kochi tourism, trade and service businesses. Work delivered online. Free quote within 1 hour.' },

  // Additional industry pages
  { path: '/industries/restaurants', name: 'Restaurants & Cafes', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Restaurants & Cafes | Zyra Digitals', desc: 'Restaurant and cafe websites with online menus, table reservations and local SEO that help nearby diners find you and book.' },
  { path: '/industries/salons-spas', name: 'Salons & Spas', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Salons & Spas | Zyra Digitals', desc: 'Salon and spa websites with online booking, service menus and local SEO that turn searches into booked appointments.' },
  { path: '/industries/schools', name: 'Schools & Coaching', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Schools & Coaching | Zyra Digitals', desc: 'School and coaching institute websites with course pages and admission enquiry forms that help parents choose you.' },
  { path: '/industries/boutiques', name: 'Boutiques & Fashion', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Boutiques & Fashion Stores | Zyra Digitals', desc: 'Boutique and fashion store websites that turn browsers into buyers, online and in store.' },
  { path: '/industries/hospitals-clinics', name: 'Hospitals & Clinics', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Hospitals & Clinics | Zyra Digitals', desc: 'Hospital and clinic websites with department pages, doctor profiles and appointment enquiry forms that build patient trust.' },
  { path: '/industries/construction-companies', name: 'Construction', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Construction Companies | Zyra Digitals', desc: 'Construction and contractor websites with project galleries and quote request forms that win better enquiries.' },
  { path: '/industries/travel-agencies', name: 'Travel Agencies', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Travel Agencies | Zyra Digitals', desc: 'Travel agency websites with tour packages, itinerary pages and enquiry forms that turn trip research into bookings.' },
  { path: '/industries/gyms-fitness', name: 'Gyms & Fitness', group: 'industry', priority: '0.6', title: 'Web Design & SEO for Gyms & Fitness Studios | Zyra Digitals', desc: 'Gym and fitness studio websites with membership plans, class timetables and trial enquiry forms that grow sign-ups.' },
];

const LANDING_BY_PATH = Object.fromEntries(LANDING_PAGES.map((p) => [p.path, p]));

// Routes included in the XML sitemap (path + priority). Keep in sync with public/sitemap.xml.
const SITEMAP_ROUTES = [
  ['', '1.0'],
  ['/web-design', '0.9'],
  ['/seo', '0.9'],
  ['/branding', '0.9'],
  ['/about', '0.8'],
  ['/blogs', '0.8'],
  ['/our-work', '0.8'],
  ['/contact', '0.8'],
  ['/privacy-policy', '0.3'],
  ['/terms-of-use', '0.3'],
  ['/service-agreement', '0.3'],
  ['/refund-policy', '0.3'],
  ['/disclaimer', '0.3'],
  ['/cookie-policy', '0.3'],
  ['/accessibility', '0.3'],
  ['/industries', '0.7'],
  ['/industries/dental-clinics', '0.7'],
  ['/industries/interior-designers', '0.7'],
  ['/industries/real-estate', '0.6'],
  ['/industries/solar-companies', '0.6'],
  ...LANDING_PAGES.map((p) => [p.path, p.priority]),
  ...BLOG_POSTS.map((p) => [`/blogs/${p.slug}`, '0.7']),
  ...PROJECT_WORKS.map((p) => [`/our-work/${p.slug}`, '0.8']),
];

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  const lastmod = new Date().toISOString().slice(0, 10);

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  SITEMAP_ROUTES.forEach(([route, priority]) => {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}${route}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += '    <changefreq>monthly</changefreq>\n';
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  });

  xml += '</urlset>';
  res.send(xml);
});

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

// RSS 2.0 feed for the blog. Gives feed readers and AI aggregators a clean,
// machine-readable list of the published articles.
app.get('/rss.xml', (req, res) => {
  res.type('application/rss+xml');
  const posts = [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  const lastBuild = new Date(posts[0]?.date || Date.now()).toUTCString();

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n';
  xml += '  <channel>\n';
  xml += '    <title>Zyra Digitals Blog</title>\n';
  xml += `    <link>${BASE_URL}/blogs</link>\n`;
  xml += '    <description>Practical guides on website design, SEO and getting found on Google and AI search, written for businesses in Coimbatore and across India.</description>\n';
  xml += '    <language>en-in</language>\n';
  xml += `    <lastBuildDate>${lastBuild}</lastBuildDate>\n`;
  xml += `    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n`;

  posts.forEach((post) => {
    xml += '    <item>\n';
    xml += `      <title>${escapeXml(post.seoTitle || post.title)}</title>\n`;
    xml += `      <link>${BASE_URL}/blogs/${post.slug}</link>\n`;
    xml += `      <guid isPermaLink="true">${BASE_URL}/blogs/${post.slug}</guid>\n`;
    xml += `      <description>${escapeXml(post.desc)}</description>\n`;
    xml += `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>\n`;
    xml += '    </item>\n';
  });

  xml += '  </channel>\n';
  xml += '</rss>';
  res.send(xml);
});

const SEO_MAP = {
  '/': { title: 'Zyra Digitals | Web Design, SEO & Branding Agency in Coimbatore', desc: 'Zyra Digitals is a web design, SEO and branding agency in Coimbatore. 100+ websites delivered. We build fast, high-converting websites that bring enquiries, calls and bookings. Free quote within 1 hour.' },
  '/web-design': { title: 'Website Design in Coimbatore | Web Design Company - Zyra Digitals', desc: 'Looking for professional website design in Coimbatore? Zyra Digitals builds fast, mobile-friendly websites that bring enquiries. 100+ websites delivered. Free quote within 1 hour.' },
  '/seo': { title: 'SEO Services in Coimbatore | Growth & Local SEO Packages - Zyra Digitals', desc: 'Three structured SEO plans - Starter, Growth and Authority - covering local SEO, technical SEO, content and conversion tracking. Working 100% online with clients worldwide.' },
  '/branding': { title: 'Branding & Logo Design in Coimbatore | Brand Identity Packages - Zyra Digitals', desc: 'Professional branding & logo design packages: Starter, Growth, and Complete Suite. 100% original concepts, vector source files and full commercial rights.' },
  '/industries': { title: 'Industries We Serve | Zyra Digitals', desc: 'Web design and SEO for dental clinics, interior designers, real estate, solar companies, boutiques, restaurants and more.' },
  '/industries/dental-clinics': { title: 'Web Design & SEO for Dental Clinics | Zyra Digitals', desc: 'Patient-focused dental websites with online booking and local SEO that keep your appointment book full.' },
  '/industries/interior-designers': { title: 'Web Design & SEO for Interior Designers | Zyra Digitals', desc: 'Image-led portfolio websites that turn visitors into interior design consultation and quote requests.' },
  '/industries/real-estate': { title: 'Web Design & SEO for Real Estate | Zyra Digitals', desc: 'Property websites with smart search and strong enquiry capture that generate qualified buyers.' },
  '/industries/solar-companies': { title: 'Web Design & SEO for Solar Companies | Zyra Digitals', desc: 'High-converting solar websites with savings calculators and quote forms that generate installation leads.' },
  '/our-work': { title: 'Our Work - Web Design & SEO Portfolio | Zyra Digitals', desc: 'Browse selected website design and development projects by Zyra Digitals.' },
  '/about': { title: 'About Zyra Digitals | Website Design & SEO Agency in Coimbatore', desc: 'Meet Zyra Digitals, a Coimbatore-based website design and SEO agency founded by Mohan Prasath S. We build fast, lead-generating websites for businesses in Coimbatore, across India and worldwide.' },
  '/blogs': { title: 'Blog - Website Design & SEO Guides | Zyra Digitals', desc: 'Practical guides on website design, local SEO and getting found on Google and AI search, written for businesses in Coimbatore and across India.' },
  '/contact': { title: 'Contact Zyra Digitals | Get a Free Web Design & SEO Quote', desc: 'Get in touch with Zyra Digitals for web design, SEO and branding. Free quote within 1 hour.' },
  '/privacy-policy': { title: 'Privacy Policy | Zyra Digitals', desc: 'Learn what information Zyra Digitals collects through this website, how enquiries are used, and how to contact us about your information.' },
  '/terms-of-use': { title: 'Terms of Use | Zyra Digitals', desc: 'Terms for using the Zyra Digitals website and information about service proposals, project scope and third-party services.' },
  '/service-agreement': { title: 'Service Agreement | Zyra Digitals', desc: 'Standard terms governing digital services, website design, SEO and branding projects undertaken by Zyra Digitals.' },
  '/refund-policy': { title: 'Refund & Cancellation Policy | Zyra Digitals', desc: 'Terms governing advance payments, project cancellations, revision guidelines and refund eligibility for Zyra Digitals services.' },
  '/disclaimer': { title: 'Disclaimer | Zyra Digitals', desc: 'Limitations regarding website content, search engine rankings, third-party integrations and digital business outcomes.' },
  '/cookie-policy': { title: 'Cookie Policy | Zyra Digitals', desc: 'How Zyra Digitals uses cookies and web storage technologies and how you can manage your preferences.' },
  '/accessibility': { title: 'Accessibility | Zyra Digitals', desc: 'Zyra Digitals is working to make this website easier to use for everyone and welcomes reports about accessibility barriers.' },
};

// Register each blog article route so it is served with 200 + indexable metadata.
BLOG_POSTS.forEach((post) => {
  SEO_MAP[`/blogs/${post.slug}`] = { title: post.seoTitle, desc: post.desc };
});

// Register each project case study route so it is served with 200 + indexable metadata.
PROJECT_WORKS.forEach((p) => {
  SEO_MAP[`/our-work/${p.slug}`] = {
    title: `${p.name} - Case Study & Website Architecture | Zyra Digitals`,
    desc: `Case study for ${p.name} (${p.industry}). Explore full page screenshots, mobile-responsive UI/UX architecture, technical deliverables, and high-conversion web design by Zyra Digitals.`,
  };
});

// Register every service, location and industry landing page with its own
// title + description so non-JavaScript crawlers see unique metadata.
LANDING_PAGES.forEach((p) => {
  SEO_MAP[p.path] = { title: p.title, desc: p.desc };
});

// Human-readable names used to build BreadcrumbList entries for each route.
const ROUTE_NAMES = {
  '/': 'Home',
  '/web-design': 'Web Design',
  '/seo': 'SEO Services',
  '/our-work': 'Our Work',
  '/about': 'About',
  '/blogs': 'Blog',
  '/contact': 'Contact',
  '/privacy-policy': 'Privacy Policy',
  '/terms-of-use': 'Terms of Use',
  '/accessibility': 'Accessibility',
  '/industries': 'Industries',
  '/industries/dental-clinics': 'Dental Clinics',
  '/industries/interior-designers': 'Interior Designers',
  '/industries/real-estate': 'Real Estate',
  '/industries/solar-companies': 'Solar Companies',
};

BLOG_POSTS.forEach((post) => {
  ROUTE_NAMES[`/blogs/${post.slug}`] = post.title;
});

PROJECT_WORKS.forEach((p) => {
  ROUTE_NAMES[`/our-work/${p.slug}`] = p.name;
});

LANDING_PAGES.forEach((p) => {
  ROUTE_NAMES[p.path] = p.name;
});

const ORG_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;
const FOUNDER_ID = `${BASE_URL}/#founder`;

// Shared entity graph: Organization + WebSite + Founder(Person) + WebPage + BreadcrumbList.
function buildSchemaGraph(route, title, description) {
  const breadcrumbItems = [];
  if (route === '/') {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
  } else if (route.startsWith('/industries/')) {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: 'Industries', item: BASE_URL + '/industries' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  } else if (route.startsWith('/our-work/')) {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: 'Our Work', item: BASE_URL + '/our-work' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  } else if (route.startsWith('/blogs/')) {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: 'Blog', item: BASE_URL + '/blogs' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  } else if (LANDING_BY_PATH[route]?.group === 'service') {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: 'Services', item: BASE_URL + '/services' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  } else if (LANDING_BY_PATH[route]?.group === 'location') {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: 'Locations', item: BASE_URL + '/locations' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  } else {
    breadcrumbItems.push({ name: 'Home', item: BASE_URL + '/' });
    breadcrumbItems.push({ name: ROUTE_NAMES[route] || title, item: BASE_URL + route });
  }

  // Blog posts additionally get an Article node. Author/publisher point to the
  // real organisation entity - no invented authors.
  const post = BLOG_POSTS.find((p) => `/blogs/${p.slug}` === route);
  const articleNode = post
    ? [
        {
          '@type': 'Article',
          '@id': `${BASE_URL}${route}#article`,
          headline: post.title,
          description,
          image: [post.image],
          datePublished: post.date,
          dateModified: post.date,
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          isPartOf: { '@id': WEBSITE_ID },
          mainEntityOfPage: { '@id': `${BASE_URL}${route}#webpage` },
          inLanguage: 'en',
        },
      ]
    : [];

  // Project case study pages get a CreativeWork node.
  const project = PROJECT_WORKS.find((p) => `/our-work/${p.slug}` === route);
  const caseStudyNode = project
    ? [
        {
          '@type': 'CreativeWork',
          '@id': `${BASE_URL}${route}#casestudy`,
          headline: `${project.name} - Website Design Case Study`,
          description,
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          about: project.industry,
          mainEntityOfPage: { '@id': `${BASE_URL}${route}#webpage` },
          isPartOf: { '@id': WEBSITE_ID },
          inLanguage: 'en',
        },
      ]
    : [];

  // Service pages additionally get a Service node and a FAQPage node. Both are served in the raw HTML
  // so that non-JavaScript search and answer-engine crawlers can read them.
  const landingService = LANDING_BY_PATH[route];
  const service = SERVICE_DEFS[route] || (
    landingService?.group === 'service'
      ? {
          name: landingService.name,
          description: landingService.desc,
          serviceType: landingService.name,
        }
      : null
  );
  const serviceNodes = service
    ? [
        {
          '@type': 'Service',
          '@id': `${BASE_URL}${route}#service`,
          name: service.name,
          description: service.description,
          serviceType: service.serviceType,
          url: `${BASE_URL}${route}`,
          provider: { '@id': ORG_ID },
          areaServed: [
            { '@type': 'City', name: 'Coimbatore' },
            { '@type': 'State', name: 'Tamil Nadu' },
            { '@type': 'Country', name: 'India' },
          ],
          ...(service.offers
            ? {
                offers: service.offers.map((offer) => ({
                  '@type': 'Offer',
                  name: offer.name,
                  availability: 'https://schema.org/InStock',
                  url: `${BASE_URL}${route}`,
                })),
              }
            : {}),
        },
        ...(service.faqs
          ? [{
              '@type': 'FAQPage',
              '@id': `${BASE_URL}${route}#faq`,
              mainEntity: service.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            }]
          : []),
      ]
    : [];

  const homeFaqNode =
    route === '/'
      ? [
          {
            '@type': 'FAQPage',
            '@id': `${BASE_URL}/#faq`,
            mainEntity: GENERAL_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ]
      : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': ORG_ID,
        name: 'Zyra Digitals',
        url: BASE_URL,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/zyra-digitals-logo.svg` },
        image: `${BASE_URL}/zyra-digitals-logo.jpg`,
        email: 'zyradigitalsofficial@gmail.com',
        telephone: '+919025421149',
        description: 'Zyra Digitals is a creative digital agency based in Coimbatore, Tamil Nadu, India, offering website design and development, SEO and branding services.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Malumichampatti, Coimbatore',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Coimbatore' },
          { '@type': 'State', name: 'Tamil Nadu' },
          { '@type': 'Country', name: 'India' },
        ],
        founder: { '@id': FOUNDER_ID },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:30',
            closes: '19:00',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Digital Services',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Website Design & Development',
              itemOffered: { '@type': 'Service', name: 'Website Design & Development' },
            },
            {
              '@type': 'Offer',
              name: 'Search Engine Optimisation (SEO)',
              itemOffered: { '@type': 'Service', name: 'Search Engine Optimisation (SEO)' },
            },
            {
              '@type': 'Offer',
              name: 'Logo Design',
              itemOffered: { '@type': 'Service', name: 'Logo Design' },
            },
            {
              '@type': 'Offer',
              name: 'Google Business Profile Optimisation',
              itemOffered: { '@type': 'Service', name: 'Google Business Profile Optimisation' },
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: BASE_URL,
        name: 'Zyra Digitals',
        description: 'Web Design, SEO & Branding Agency',
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
      },
      {
        '@type': 'Person',
        '@id': FOUNDER_ID,
        name: 'Mohan Prasath S',
        alternateName: [
          'Mohan Prasath',
          'Mohan Prasath S',
          'Mohan Prasath Coimbatore',
          'Mohan Prasath Zyra Digitals',
          'Mohan Prasath founder of Zyra Digitals',
        ],
        jobTitle: 'Founder',
        worksFor: { '@id': ORG_ID },
        url: `${BASE_URL}/about#founder`,
        description: 'Mohan Prasath S is the founder of Zyra Digitals and works directly with clients on website design, development, SEO and branding projects.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Malumichampatti, Coimbatore',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        nationality: {
          '@type': 'Country',
          name: 'India',
        },
        knowsAbout: [
          'Website design',
          'Website development',
          'Search engine optimisation',
          'Local SEO',
          'Branding and logo design',
          'Lead generation websites',
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}${route}#webpage`,
        url: `${BASE_URL}${route}`,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en',
      },
      ...articleNode,
      ...caseStudyNode,
      ...serviceNodes,
      ...homeFaqNode,
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      },
    ],
  };
}

// Permanent 301 redirects for legacy or alias URLs
app.get('/portfolio', (req, res) => res.redirect(301, '/our-work'));
app.get('/refund-and-cancellation-policy', (req, res) => res.redirect(301, '/refund-policy'));
app.get('/projects/:slug', (req, res) => res.redirect(301, `/our-work/${req.params.slug}`));

// SPA fallback: serve prerendered HTML when available, else inject SEO dynamically.
app.get("*", async (req, res) => {
  try {
    // Canonicalise the URL: collapse trailing slashes and casing so that /seo/ and
    // /SEO 301-redirect to the single canonical /seo (avoids duplicate-content URLs).
    const rawPath = req.path;
    const normalized = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
    if (normalized !== rawPath && Object.prototype.hasOwnProperty.call(SEO_MAP, normalized)) {
      const qIndex = req.originalUrl.indexOf('?');
      const query = qIndex === -1 ? '' : req.originalUrl.slice(qIndex);
      return res.redirect(301, normalized + query);
    }

    const prerenderedPath =
      normalized === '/'
        ? path.join(__dirname, 'dist', 'index.html')
        : path.join(__dirname, 'dist', `${normalized.replace(/^\/+/, '')}.html`);
    try {
      const prerenderedHtml = await fs.readFile(prerenderedPath, 'utf-8');
      return res.status(200).type('html').send(prerenderedHtml);
    } catch {
      // Fall back to dynamic injection if route wasn't prerendered
    }

    const indexPath = path.join(__dirname, "dist", "index.html");
    let html = await fs.readFile(indexPath, 'utf-8');

    const route = normalized;
    const isKnownRoute = Object.prototype.hasOwnProperty.call(SEO_MAP, route);
    const seo = SEO_MAP[route] || SEO_MAP['/'];

    // Blog article routes get article-specific Open Graph metadata.
    const blogPost = route.startsWith('/blogs/')
      ? BLOG_POSTS.find((p) => `/blogs/${p.slug}` === route)
      : undefined;
    const ogType = blogPost ? 'article' : 'website';
    const ogImage = blogPost
      ? blogPost.image
      : `${BASE_URL}${getOgImageForRoute(route)}`;

    const title = isKnownRoute ? seo.title : 'Page Not Found | Zyra Digitals';
    const description = isKnownRoute
      ? seo.desc
      : 'The page you are looking for could not be found. Return to the Zyra Digitals homepage for website design, SEO and branding services in Coimbatore.';
    const robots = isKnownRoute
      ? 'index, follow, max-image-preview:large'
      : 'noindex, follow';

    const jsonLd = buildSchemaGraph(route, title, description);

    // Route-specific head block. Tags carry data-rh="true" so react-helmet-async
    // replaces (rather than duplicates) them once the app hydrates on the client.
    const metaTags = `    <!-- SEO_DEFAULT_START -->
    <title>${title}</title>
    <meta data-rh="true" name="description" content="${description}">
    <meta data-rh="true" name="robots" content="${robots}">
    <link data-rh="true" rel="canonical" href="${BASE_URL}${route}" />
    <meta data-rh="true" property="og:type" content="${ogType}">
    <meta data-rh="true" property="og:site_name" content="Zyra Digitals">
    <meta data-rh="true" property="og:locale" content="en_IN">
    <meta data-rh="true" property="og:title" content="${title}">
    <meta data-rh="true" property="og:description" content="${description}">
    <meta data-rh="true" property="og:url" content="${BASE_URL}${route}">
    <meta data-rh="true" property="og:image" content="${ogImage}">
    <meta data-rh="true" name="twitter:card" content="summary_large_image">
    <meta data-rh="true" name="twitter:title" content="${title}">
    <meta data-rh="true" name="twitter:description" content="${description}">
    <meta data-rh="true" name="twitter:image" content="${ogImage}">
    <script data-rh="true" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <!-- SEO_DEFAULT_END -->`;

    // Replace the default head block (between markers) so tags are never duplicated.
    const markerPattern = /<!-- SEO_DEFAULT_START -->[\s\S]*?<!-- SEO_DEFAULT_END -->/;
    if (markerPattern.test(html)) {
      html = html.replace(markerPattern, metaTags);
    } else {
      html = html.replace('</head>', `${metaTags}\n  </head>`);
    }

    res.status(isKnownRoute ? 200 : 404).type('html').send(html);
  } catch (err) {
    if (err.code === 'ENOENT') {
      res.status(404).send("Frontend build not found (run npm run build).");
    } else {
      console.error("Error serving index.html:", err);
      res.status(500).send("Server Error");
    }
  }
});

let port = Number(process.env.PORT) || 5001;

function startServer(p) {
  const server = app.listen(p, () => {
    console.log(`Server running on http://localhost:${p}`);
  });

  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
      console.log(`Port ${p} is in use, trying ${p + 1}...`);
      startServer(p + 1);
    } else {
      console.error('Server error:', e);
      process.exit(1);
    }
  });
}

startServer(port);
