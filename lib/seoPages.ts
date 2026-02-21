export interface SEOPageConfig {
  slug: string;
  category: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  howItWorks: string[];
  faq: { question: string; answer: string }[];
}

export const seoPages: SEOPageConfig[] = [
  {
    slug: "remove-background-from-product-photo",
    category: "ecommerce",
    title: "Remove Background from Product Photo | Free Online Tool",
    description:
      "Remove background from product photos instantly. Free AI tool for e-commerce, catalogs, and listings. No signup. Get transparent PNG in seconds.",
    heading: "Remove Background from Product Photo",
    intro:
      "Create clean, professional product photos for e-commerce, catalogs, and listings. Upload your image and get a transparent PNG in seconds—no signup required.",
    howItWorks: [
      "Upload your product photo (JPEG, PNG, or WebP, max 8 MB)",
      "Our AI detects the product and removes the background",
      "Download your image as a transparent PNG",
    ],
    faq: [
      {
        question: "Is the product photo background remover free?",
        answer: "Yes. You can remove backgrounds from product photos for free with no signup.",
      },
      {
        question: "What image formats work for product photos?",
        answer: "JPEG, PNG, and WebP are supported. Maximum file size is 8 MB.",
      },
      {
        question: "Will my product photos be stored?",
        answer: "No. Images are processed in memory and deleted immediately. We never store your photos.",
      },
    ],
  },
  {
    slug: "remove-background-from-logo",
    category: "creative",
    title: "Remove Background from Logo | Free Online Tool",
    description:
      "Remove background from logos and graphics. Free AI tool for transparent PNG logos. Perfect for branding, websites, and presentations.",
    heading: "Remove Background from Logo",
    intro:
      "Get a clean, transparent version of your logo. Upload your image and remove the background in seconds—ideal for branding, websites, and presentations.",
    howItWorks: [
      "Upload your logo image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background while preserving sharp edges",
      "Download a transparent PNG ready for any use",
    ],
    faq: [
      {
        question: "Does this work for colored logos?",
        answer: "Yes. The tool works with logos in any color. The output is a transparent PNG.",
      },
      {
        question: "Can I use the result commercially?",
        answer: "You retain full rights to your logo. Use the output however you need.",
      },
      {
        question: "Is the logo background remover free?",
        answer: "Yes. Free to use with no signup required.",
      },
    ],
  },
  {
    slug: "remove-background-for-passport-photo",
    category: "people",
    title: "Remove Background for Passport Photo | Free Online Tool",
    description:
      "Remove background for passport photos and ID photos. Create compliant photos with a plain background. Free, fast, no signup.",
    heading: "Remove Background for Passport Photo",
    intro:
      "Create passport or ID photos with a clean background. Upload your photo and get a transparent PNG—add your preferred background color if needed.",
    howItWorks: [
      "Upload your portrait photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the existing background",
      "Download the transparent image or add a plain background in your editor",
    ],
    faq: [
      {
        question: "Can I add a white background for passport photos?",
        answer: "Yes. After downloading the transparent PNG, open it in any image editor and add a white or required background color.",
      },
      {
        question: "Are passport photos stored?",
        answer: "No. Images are processed in memory only and deleted immediately.",
      },
      {
        question: "Is this tool free for passport photos?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-profile-picture",
    category: "people",
    title: "Remove Background from Profile Picture | Free Online Tool",
    description:
      "Remove background from profile pictures for LinkedIn, resumes, and social media. Free AI tool. Get a transparent PNG in seconds.",
    heading: "Remove Background from Profile Picture",
    intro:
      "Make your profile picture stand out. Remove distracting backgrounds for LinkedIn, resumes, portfolios, or social media.",
    howItWorks: [
      "Upload your profile photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background automatically",
      "Download and use your new profile image",
    ],
    faq: [
      {
        question: "What's the best resolution for profile pictures?",
        answer: "Use a clear, high-quality photo. Common sizes are 400x400 or 800x800 pixels.",
      },
      {
        question: "Will my photo be stored?",
        answer: "No. Images are processed in memory and deleted immediately. Your privacy is protected.",
      },
      {
        question: "Is the profile picture background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "make-background-transparent-online",
    category: "format",
    title: "Make Background Transparent Online | Free AI Tool",
    description:
      "Make background transparent online. Free AI tool to remove image backgrounds and get transparent PNG. No signup. Works in seconds.",
    heading: "Make Background Transparent Online",
    intro:
      "Turn any image into a transparent PNG. Upload your photo and our AI removes the background—no software or signup required.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI identifies the subject and removes the background",
      "Download your image with a transparent background",
    ],
    faq: [
      {
        question: "What image formats can I use?",
        answer: "JPEG, PNG, and WebP. Maximum file size is 8 MB.",
      },
      {
        question: "Is the transparent background tool free?",
        answer: "Yes. Free to use with no signup or subscription.",
      },
      {
        question: "How long does processing take?",
        answer: "Typically a few seconds, depending on image size.",
      },
    ],
  },
  {
    slug: "remove-white-background-from-image",
    category: "format",
    title: "Remove White Background from Image | Free Online Tool",
    description:
      "Remove white background from images. Free AI tool to make white backgrounds transparent. Perfect for logos, products, and graphics.",
    heading: "Remove White Background from Image",
    intro:
      "Convert images with white backgrounds into transparent PNGs. Ideal for logos, product shots, and graphics that need a clean cutout.",
    howItWorks: [
      "Upload your image with a white background (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the white background",
      "Download a transparent PNG",
    ],
    faq: [
      {
        question: "Does it work on other background colors?",
        answer: "Yes. The tool removes any background—white, colored, or photographic.",
      },
      {
        question: "Is the white background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
      {
        question: "Will my images be stored?",
        answer: "No. Images are processed in memory and deleted immediately.",
      },
    ],
  },
  {
    slug: "remove-background-from-headshot",
    category: "people",
    title: "Remove Background from Headshot | Free Online Tool",
    description:
      "Remove background from headshots and portraits. Free AI tool for professional photos. Ideal for LinkedIn, resumes, and author bios.",
    heading: "Remove Background from Headshot",
    intro:
      "Clean up portrait and headshot photos by removing distracting backgrounds. Perfect for professional profiles, author pages, and team photos.",
    howItWorks: [
      "Upload your headshot (JPEG, PNG, or WebP, max 8 MB)",
      "AI detects the subject and removes the background",
      "Download a transparent PNG or add a new background",
    ],
    faq: [
      {
        question: "What lighting works best for headshots?",
        answer: "Clear, even lighting produces the cleanest results. Avoid harsh shadows for best edge detection.",
      },
      {
        question: "Can I use this for professional branding?",
        answer: "Yes. The output is suitable for LinkedIn, websites, and professional materials.",
      },
      {
        question: "Is the headshot background remover free?",
        answer: "Yes. Free to use with no signup required.",
      },
    ],
  },
  {
    slug: "remove-background-from-pet-photo",
    category: "people",
    title: "Remove Background from Pet Photo | Free Online Tool",
    description:
      "Remove background from pet photos and animal pictures. Free AI tool for clean cutouts. Great for prints, cards, and social posts.",
    heading: "Remove Background from Pet Photo",
    intro:
      "Create clean cutouts of your pets. Whether for holiday cards, social media, or personal prints, remove backgrounds from pet and animal photos in seconds.",
    howItWorks: [
      "Upload your pet photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI identifies the animal and removes the background",
      "Download your pet cutout as a transparent PNG",
    ],
    faq: [
      {
        question: "Does it work with multiple pets in one photo?",
        answer: "Yes. The AI can handle group shots, though a single clear subject often yields the best result.",
      },
      {
        question: "What types of animals does it support?",
        answer: "Dogs, cats, and most common pets work well. The AI is trained on a wide range of subjects.",
      },
      {
        question: "Will my pet photos be stored?",
        answer: "No. Images are processed in memory and deleted immediately.",
      },
    ],
  },
  {
    slug: "remove-background-for-ecommerce",
    category: "ecommerce",
    title: "Remove Background for E-commerce | Free Product Photo Tool",
    description:
      "Remove backgrounds for e-commerce product listings. Free AI tool for online stores. Clean, consistent product photos without hiring a photographer.",
    heading: "Remove Background for E-commerce",
    intro:
      "Give your product listings a professional look. Remove backgrounds to create consistent, clean images that work across any site or marketplace.",
    howItWorks: [
      "Upload your product image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background for a clean product cutout",
      "Download and use in your store listings",
    ],
    faq: [
      {
        question: "Is this suitable for marketplace requirements?",
        answer: "Yes. Many marketplaces recommend or require white or transparent backgrounds. This tool helps you meet those standards.",
      },
      {
        question: "Can I batch process multiple products?",
        answer: "Upload one image at a time. For multiple products, process each separately—each takes only a few seconds.",
      },
      {
        question: "Is the e-commerce background remover free?",
        answer: "Yes. Free to use with no signup or subscription.",
      },
    ],
  },
  {
    slug: "remove-background-for-amazon-listings",
    category: "ecommerce",
    title: "Remove Background for Amazon Listings | Free Tool",
    description:
      "Remove background for Amazon product photos. Meet marketplace requirements with clean white or transparent backgrounds. Free, no signup.",
    heading: "Remove Background for Amazon Listings",
    intro:
      "Amazon recommends pure white or transparent backgrounds for main product images. Use this tool to create compliant photos quickly.",
    howItWorks: [
      "Upload your Amazon product photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and add a white background in your editor if required",
    ],
    faq: [
      {
        question: "What are Amazon's background requirements?",
        answer: "Amazon recommends pure white (RGB 255,255,255) backgrounds for main images. This tool gives you a transparent PNG—add white in any editor.",
      },
      {
        question: "Can I use this for Amazon FBA?",
        answer: "Yes. The output works for FBA and seller central listings.",
      },
      {
        question: "Is this tool free for Amazon sellers?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-etsy",
    category: "ecommerce",
    title: "Remove Background for Etsy Listings | Free Seller Tool",
    description:
      "Remove background for Etsy product photos. Free AI tool for handmade, vintage, and craft sellers. Clean cutouts that make listings stand out.",
    heading: "Remove Background for Etsy Listings",
    intro:
      "Etsy sellers often need clean product cutouts. Remove backgrounds from handmade items, vintage finds, or craft photos for professional-looking listings.",
    howItWorks: [
      "Upload your Etsy product photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and upload to your Etsy listing",
    ],
    faq: [
      {
        question: "Does it work for handmade and craft items?",
        answer: "Yes. The AI handles a variety of product types, including handmade goods and crafts.",
      },
      {
        question: "What image size should I use for Etsy?",
        answer: "Etsy recommends at least 2000px on the shortest side. Use a high-quality source image for best results.",
      },
      {
        question: "Is the Etsy background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "erase-background-from-image",
    category: "general",
    title: "Erase Background from Image | Free Online Tool",
    description:
      "Erase background from images online. Free AI tool to cleanly remove backgrounds. No editing skills needed. Get results in seconds.",
    heading: "Erase Background from Image",
    intro:
      "Erase unwanted backgrounds with a few clicks. Upload your image and let AI do the work—no complex selection tools or manual editing required.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI erases the background automatically",
      "Download your image with a transparent background",
    ],
    faq: [
      {
        question: "How accurate is the background erasure?",
        answer: "The AI handles most subjects well, including people, products, and objects. Fine details like hair may vary.",
      },
      {
        question: "Can I undo or edit the result?",
        answer: "Download the PNG and open it in any image editor if you need to refine edges or add a new background.",
      },
      {
        question: "Is the background eraser free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "cut-out-subject-from-photo",
    category: "general",
    title: "Cut Out Subject from Photo | Free Online Tool",
    description:
      "Cut out subject from photos online. Free AI tool to isolate people, objects, and products. Get clean cutouts for composites and designs.",
    heading: "Cut Out Subject from Photo",
    intro:
      "Isolate your subject from the rest of the image. Create clean cutouts for composites, collages, or designs—no manual selection required.",
    howItWorks: [
      "Upload your photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI identifies and cuts out the main subject",
      "Download the cutout as a transparent PNG",
    ],
    faq: [
      {
        question: "What subjects work best for cutting out?",
        answer: "People, products, animals, and clearly defined objects typically work well. The AI adapts to various subjects.",
      },
      {
        question: "Can I use the cutout in Photoshop or other editors?",
        answer: "Yes. The transparent PNG can be imported into any design software.",
      },
      {
        question: "Is the cutout tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-jewelry",
    category: "ecommerce",
    title: "Remove Background from Jewelry Photo | Free Tool",
    description:
      "Remove background from jewelry photos. Free AI tool for rings, necklaces, and accessories. Clean product shots for stores and catalogs.",
    heading: "Remove Background from Jewelry Photo",
    intro:
      "Jewelry photos often need clean backgrounds for catalogs and stores. Remove backgrounds from rings, necklaces, bracelets, and accessories.",
    howItWorks: [
      "Upload your jewelry photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a transparent PNG for your catalog or site",
    ],
    faq: [
      {
        question: "Does it work for small items like rings?",
        answer: "Yes. Use a high-resolution close-up for best results with small jewelry pieces.",
      },
      {
        question: "What background works best for jewelry?",
        answer: "Neutral, non-busy backgrounds give the AI a clear edge to detect. You can add any background after processing.",
      },
      {
        question: "Is the jewelry background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-food-photo",
    category: "ecommerce",
    title: "Remove Background from Food Photo | Free Online Tool",
    description:
      "Remove background from food photos. Free AI tool for menus, blogs, and recipe sites. Clean food cutouts in seconds.",
    heading: "Remove Background from Food Photo",
    intro:
      "Create clean food cutouts for menus, recipes, blogs, or social posts. Remove backgrounds from dishes, ingredients, and culinary photos.",
    howItWorks: [
      "Upload your food photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI detects the food and removes the background",
      "Download your food cutout as a transparent PNG",
    ],
    faq: [
      {
        question: "Does it work with plated dishes and flatlays?",
        answer: "Yes. The AI handles various food presentations, from plated meals to ingredient shots.",
      },
      {
        question: "Can I use this for restaurant menus?",
        answer: "Yes. Transparent food cutouts work well for menu design and marketing materials.",
      },
      {
        question: "Is the food photo background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-social-media",
    category: "people",
    title: "Remove Background for Social Media | Free Tool",
    description:
      "Remove background for social media posts. Free AI tool for Instagram, Facebook, TikTok. Create eye-catching content with clean cutouts.",
    heading: "Remove Background for Social Media",
    intro:
      "Stand out on social media with clean cutouts. Remove backgrounds from photos for Instagram, Facebook, TikTok, and more.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and use in your social posts or stories",
    ],
    faq: [
      {
        question: "What social platforms is this suited for?",
        answer: "Instagram, Facebook, TikTok, Pinterest, and any platform that accepts PNG images.",
      },
      {
        question: "Can I create stickers or overlays?",
        answer: "Yes. Transparent PNGs work well for stickers, overlays, and creative social content.",
      },
      {
        question: "Is this tool free for social media creators?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-linkedin",
    category: "people",
    title: "Remove Background for LinkedIn Photo | Free Tool",
    description:
      "Remove background for LinkedIn profile photos. Free AI tool for professional headshots. Clean, polished look for your profile.",
    heading: "Remove Background for LinkedIn Photo",
    intro:
      "A clean headshot makes your LinkedIn profile more professional. Remove distracting backgrounds from your profile photo.",
    howItWorks: [
      "Upload your LinkedIn photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and upload to your LinkedIn profile",
    ],
    faq: [
      {
        question: "What's the recommended size for LinkedIn photos?",
        answer: "LinkedIn recommends 400x400 pixels minimum. Use a high-quality source; you can resize after processing.",
      },
      {
        question: "Should I add a new background or leave it transparent?",
        answer: "LinkedIn supports transparent PNGs for some uses, but a plain or professional background often works best for profile photos.",
      },
      {
        question: "Is the LinkedIn photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "create-transparent-background",
    category: "general",
    title: "Create Transparent Background | Free Online Tool",
    description:
      "Create transparent background for any image. Free AI tool to remove backgrounds and export as PNG. No design skills needed.",
    heading: "Create Transparent Background",
    intro:
      "Turn photos and graphics into images with transparent backgrounds. Useful for design projects, presentations, and web content.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download with a transparent background",
    ],
    faq: [
      {
        question: "What file format is the output?",
        answer: "PNG with transparency. PNG supports transparent pixels; JPEG does not.",
      },
      {
        question: "Can I use the result in presentations?",
        answer: "Yes. Transparent PNGs work in PowerPoint, Google Slides, Keynote, and similar tools.",
      },
      {
        question: "Is this tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "extract-subject-from-image",
    category: "general",
    title: "Extract Subject from Image | Free Online Tool",
    description:
      "Extract subject from images online. Free AI tool to separate foreground from background. Clean extractions for design and compositing.",
    heading: "Extract Subject from Image",
    intro:
      "Extract people, objects, or products from their backgrounds. Get clean, separate layers for compositing, design, or reuse.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI extracts the main subject from the background",
      "Download the subject as a transparent PNG",
    ],
    faq: [
      {
        question: "How does extraction differ from simple background removal?",
        answer: "Both achieve a transparent-background result. Extraction emphasizes isolating the subject cleanly for reuse elsewhere.",
      },
      {
        question: "Can I extract multiple subjects?",
        answer: "The AI focuses on the primary subject. For multiple distinct subjects, process separately or use an editor for fine-tuning.",
      },
      {
        question: "Is the subject extraction tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-jpg",
    category: "format",
    title: "Remove Background from JPG | Free Online Tool",
    description:
      "Remove background from JPG images. Free AI tool. Convert JPG to transparent PNG. No conversion software needed.",
    heading: "Remove Background from JPG",
    intro:
      "JPG files don't support transparency. Use this tool to remove the background and get a transparent PNG—no separate conversion step.",
    howItWorks: [
      "Upload your JPG image (max 8 MB)",
      "AI removes the background",
      "Download as a transparent PNG",
    ],
    faq: [
      {
        question: "Why does the output come out as PNG?",
        answer: "JPG cannot store transparency. PNG supports transparent pixels, so the result is always PNG.",
      },
      {
        question: "Will the quality be preserved?",
        answer: "The tool preserves image quality. PNG is lossless for the areas that remain.",
      },
      {
        question: "Is the JPG background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-png",
    category: "format",
    title: "Remove Background from PNG | Free Online Tool",
    description:
      "Remove background from PNG images. Free AI tool. Clean cutouts from PNG photos and graphics. Works with existing transparent areas.",
    heading: "Remove Background from PNG",
    intro:
      "Remove or replace backgrounds from PNG files. Works with both opaque and already-transparent PNGs. Get a clean cutout in seconds.",
    howItWorks: [
      "Upload your PNG image (max 8 MB)",
      "AI detects the subject and removes the background",
      "Download your updated PNG with transparency",
    ],
    faq: [
      {
        question: "Can I process PNGs that already have transparency?",
        answer: "Yes. The tool can refine or replace existing transparent areas.",
      },
      {
        question: "Does it work with PNG screenshots?",
        answer: "Yes. Screenshots, UI elements, and graphics can be processed.",
      },
      {
        question: "Is the PNG background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "convert-image-to-transparent-background",
    category: "format",
    title: "Convert Image to Transparent Background | Free Tool",
    description:
      "Convert image to transparent background. Free AI tool. Turn any photo into a transparent PNG. No software to install.",
    heading: "Convert Image to Transparent Background",
    intro:
      "Convert photos and images to a format with a transparent background. Ideal when you need to place a subject on a new background or in a design.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download the converted transparent PNG",
    ],
    faq: [
      {
        question: "What's the difference between this and background removal?",
        answer: "They're the same process—removing the background creates a transparent result. 'Convert' emphasizes the output format change.",
      },
      {
        question: "Can I convert multiple images?",
        answer: "Process one at a time. Each conversion takes only a few seconds.",
      },
      {
        question: "Is the conversion tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-fashion-photo",
    category: "creative",
    title: "Remove Background from Fashion Photo | Free Tool",
    description:
      "Remove background from fashion and clothing photos. Free AI tool for lookbooks, catalogs, and e-commerce. Clean apparel cutouts.",
    heading: "Remove Background from Fashion Photo",
    intro:
      "Fashion and clothing brands need clean product shots. Remove backgrounds from apparel, accessories, and lookbook images.",
    howItWorks: [
      "Upload your fashion photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a clean cutout for your catalog or site",
    ],
    faq: [
      {
        question: "Does it work with models wearing the clothes?",
        answer: "Yes. The AI can isolate people and clothing. For clothing-only cutouts, mannequin or flat-lay shots often work best.",
      },
      {
        question: "Can I use this for lookbooks?",
        answer: "Yes. Clean cutouts work well for lookbooks, catalogs, and fashion marketing.",
      },
      {
        question: "Is the fashion photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-real-estate-photo",
    category: "creative",
    title: "Remove Background from Real Estate Photo | Free Tool",
    description:
      "Remove background from real estate photos. Free AI tool for property images, furniture, and staging. Clean cutouts for listings.",
    heading: "Remove Background from Real Estate Photo",
    intro:
      "Create clean cutouts for property listings, virtual staging, or marketing. Remove backgrounds from real estate photos, furniture, and property elements.",
    howItWorks: [
      "Upload your real estate photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download for use in listings or staging",
    ],
    faq: [
      {
        question: "Can I remove people from property photos?",
        answer: "The tool removes the background around the main subject. For removing people specifically, the subject would need to be isolated—results depend on the scene.",
      },
      {
        question: "Is this useful for virtual staging?",
        answer: "Yes. Transparent cutouts of furniture or decor can support staging workflows.",
      },
      {
        question: "Is the real estate tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-print",
    category: "creative",
    title: "Remove Background for Print | Free Tool",
    description:
      "Remove background for print projects. Free AI tool for flyers, posters, and brochures. High-quality cutouts ready for print.",
    heading: "Remove Background for Print",
    intro:
      "Print projects often need clean cutouts. Remove backgrounds for flyers, posters, brochures, business cards, and other printed materials.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and use in your print design software",
    ],
    faq: [
      {
        question: "What resolution should I use for print?",
        answer: "Use the highest quality source available. For print, 300 DPI is typically recommended; start with a large, sharp image.",
      },
      {
        question: "Can I use the PNG in InDesign or Illustrator?",
        answer: "Yes. Transparent PNGs import cleanly into InDesign, Illustrator, and similar software.",
      },
      {
        question: "Is the print background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-web-design",
    category: "creative",
    title: "Remove Background for Web Design | Free Tool",
    description:
      "Remove background for web design projects. Free AI tool for hero images, graphics, and UI elements. Transparent assets for websites.",
    heading: "Remove Background for Web Design",
    intro:
      "Web designers need transparent assets for hero sections, graphics, and overlays. Remove backgrounds quickly for any web project.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and add to your site or design file",
    ],
    faq: [
      {
        question: "What's the best format for web?",
        answer: "PNG works well for graphics with transparency. For photos without transparency, WebP or JPEG may offer smaller file sizes.",
      },
      {
        question: "Can I use this with Figma or Sketch?",
        answer: "Yes. Transparent PNGs can be imported into Figma, Sketch, and other design tools.",
      },
      {
        question: "Is the web design tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-resume",
    category: "people",
    title: "Remove Background for Resume Photo | Free Tool",
    description:
      "Remove background for resume and CV photos. Free AI tool for professional headshots. Clean, polished look for job applications.",
    heading: "Remove Background for Resume Photo",
    intro:
      "A professional photo can strengthen your resume. Remove distracting backgrounds from your headshot for a clean, application-ready look.",
    howItWorks: [
      "Upload your resume photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and add to your resume or CV",
    ],
    faq: [
      {
        question: "Should I include a photo on my resume?",
        answer: "It depends on your region and industry. In some countries and fields, a professional headshot is standard.",
      },
      {
        question: "What background color works best for resume photos?",
        answer: "Neutral colors like white, light gray, or soft blue are often preferred for a professional look.",
      },
      {
        question: "Is the resume photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "isolate-subject-from-background",
    category: "general",
    title: "Isolate Subject from Background | Free Online Tool",
    description:
      "Isolate subject from background online. Free AI tool to separate foreground from background. Clean isolations for design and compositing.",
    heading: "Isolate Subject from Background",
    intro:
      "Isolate people, products, or objects from their backgrounds. Get a clean foreground layer for compositing, design, or creative projects.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI isolates the subject from the background",
      "Download the isolated subject as a transparent PNG",
    ],
    faq: [
      {
        question: "How is isolation different from background removal?",
        answer: "Both produce a transparent-background image. Isolation emphasizes clean separation of the subject for reuse.",
      },
      {
        question: "Can I isolate complex subjects like hair?",
        answer: "The AI handles hair and fine details reasonably well. Results may vary; you can refine in an editor if needed.",
      },
      {
        question: "Is the isolation tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "strip-background-from-photo",
    category: "general",
    title: "Strip Background from Photo | Free Online Tool",
    description:
      "Strip background from photos online. Free AI tool to remove backgrounds quickly. Get transparent PNGs in seconds.",
    heading: "Strip Background from Photo",
    intro:
      "Strip away unwanted backgrounds with minimal effort. Upload your photo and get a clean, transparent result—no manual masking needed.",
    howItWorks: [
      "Upload your photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI strips the background",
      "Download your photo with a transparent background",
    ],
    faq: [
      {
        question: "What types of photos work best?",
        answer: "Clear subjects with decent contrast against the background typically give the best results.",
      },
      {
        question: "Can I strip backgrounds from old photos?",
        answer: "Yes. Scanned or digitized photos can be processed, though quality depends on the source.",
      },
      {
        question: "Is the background stripping tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "clear-background-from-image",
    category: "general",
    title: "Clear Background from Image | Free Online Tool",
    description:
      "Clear background from images online. Free AI tool to remove backgrounds. Clean, professional results in seconds.",
    heading: "Clear Background from Image",
    intro:
      "Clear distracting or unwanted backgrounds from your images. Get a clean slate for adding new backgrounds or using the subject alone.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI clears the background",
      "Download with a transparent background",
    ],
    faq: [
      {
        question: "What does 'clear' mean in this context?",
        answer: "Clearing the background removes it, leaving a transparent area. You can then add a new background or use the subject on its own.",
      },
      {
        question: "Will my image quality be reduced?",
        answer: "No. The tool preserves the quality of the subject. The output is a high-quality PNG.",
      },
      {
        question: "Is the background clearer free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-vehicle-photo",
    category: "ecommerce",
    title: "Remove Background from Vehicle Photo | Free Tool",
    description:
      "Remove background from vehicle and car photos. Free AI tool for dealerships, listings, and ads. Clean car cutouts in seconds.",
    heading: "Remove Background from Vehicle Photo",
    intro:
      "Car dealers, sellers, and marketers need clean vehicle images. Remove backgrounds from car, truck, and motorcycle photos.",
    howItWorks: [
      "Upload your vehicle photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a clean cutout for listings or marketing",
    ],
    faq: [
      {
        question: "Does it work for motorcycles and bikes?",
        answer: "Yes. The AI handles cars, trucks, motorcycles, and similar vehicles.",
      },
      {
        question: "What's the best angle for vehicle photos?",
        answer: "Side or three-quarter views with the full vehicle visible tend to work well.",
      },
      {
        question: "Is the vehicle photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-electronics",
    category: "ecommerce",
    title: "Remove Background from Electronics Photo | Free Tool",
    description:
      "Remove background from electronics and tech product photos. Free AI tool for phones, laptops, and gadgets. Clean cutouts for stores.",
    heading: "Remove Background from Electronics Photo",
    intro:
      "Tech products need clean product shots. Remove backgrounds from phones, laptops, tablets, and other electronics for catalogs and listings.",
    howItWorks: [
      "Upload your electronics photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a transparent PNG for your catalog",
    ],
    faq: [
      {
        question: "Does it work with screens and reflective surfaces?",
        answer: "The AI handles various materials. Highly reflective surfaces can be tricky; a matte or diffused setup may help.",
      },
      {
        question: "Can I use this for tech reviews?",
        answer: "Yes. Clean cutouts work well for reviews, comparison posts, and tech content.",
      },
      {
        question: "Is the electronics photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "png-background-remover",
    category: "format",
    title: "PNG Background Remover | Free Online Tool",
    description:
      "PNG background remover online. Free AI tool to remove backgrounds from PNG images. Get transparent PNGs in seconds.",
    heading: "PNG Background Remover",
    intro:
      "Remove backgrounds from PNG files. Whether your PNG has an opaque or existing transparent background, get a clean result quickly.",
    howItWorks: [
      "Upload your PNG (max 8 MB)",
      "AI removes the background",
      "Download your PNG with transparency",
    ],
    faq: [
      {
        question: "Why use a PNG background remover?",
        answer: "PNG supports transparency. Removing the background lets you place the subject on any background or use it in designs.",
      },
      {
        question: "Can I process PNG screenshots?",
        answer: "Yes. Screenshots, UI elements, and graphics in PNG format can be processed.",
      },
      {
        question: "Is the PNG background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "jpeg-background-remover",
    category: "format",
    title: "JPEG Background Remover | Free Online Tool",
    description:
      "JPEG background remover online. Free AI tool to remove backgrounds from JPG/JPEG images. Convert to transparent PNG.",
    heading: "JPEG Background Remover",
    intro:
      "JPEG files can't store transparency. Remove the background and get a transparent PNG—the right format for cutouts and overlays.",
    howItWorks: [
      "Upload your JPEG (max 8 MB)",
      "AI removes the background",
      "Download as a transparent PNG",
    ],
    faq: [
      {
        question: "Why is the output PNG and not JPEG?",
        answer: "JPEG doesn't support transparency. PNG does, so the result is always PNG for transparent backgrounds.",
      },
      {
        question: "Will JPEG compression affect the result?",
        answer: "The tool works with the uploaded image. A higher-quality source JPEG generally yields better results.",
      },
      {
        question: "Is the JPEG background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "separate-foreground-from-background",
    category: "general",
    title: "Separate Foreground from Background | Free Tool",
    description:
      "Separate foreground from background online. Free AI tool to split subject and backdrop. Clean separation for compositing.",
    heading: "Separate Foreground from Background",
    intro:
      "Split your image into foreground and background. Get a clean foreground layer for compositing, design, or creative reuse.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI separates the foreground from the background",
      "Download the foreground as a transparent PNG",
    ],
    faq: [
      {
        question: "Do I get both foreground and background as separate files?",
        answer: "You receive the foreground as a transparent PNG. The background is removed; you can add a new one in an editor.",
      },
      {
        question: "Can I use this for green screen replacement?",
        answer: "Yes. A clean foreground cutout can be placed on any new background, similar to green screen workflows.",
      },
      {
        question: "Is the separation tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-webp",
    category: "format",
    title: "Remove Background from WebP | Free Online Tool",
    description:
      "Remove background from WebP images. Free AI tool. Convert WebP to transparent PNG. Works with WebP photos and graphics.",
    heading: "Remove Background from WebP",
    intro:
      "WebP is common on the web. Remove backgrounds from WebP files and get a transparent PNG for design or reuse.",
    howItWorks: [
      "Upload your WebP (max 8 MB)",
      "AI removes the background",
      "Download as a transparent PNG",
    ],
    faq: [
      {
        question: "Does WebP support transparency?",
        answer: "WebP can support transparency, but PNG is more widely used for transparent cutouts. The tool outputs PNG for compatibility.",
      },
      {
        question: "Can I process WebP from websites?",
        answer: "Yes. WebP images from any source can be uploaded and processed.",
      },
      {
        question: "Is the WebP background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "transparent-png-maker",
    category: "general",
    title: "Transparent PNG Maker | Free Online Tool",
    description:
      "Transparent PNG maker online. Free AI tool to create transparent PNGs from any image. No design experience needed.",
    heading: "Transparent PNG Maker",
    intro:
      "Create transparent PNGs from photos and graphics. Upload any image and get a PNG with the background removed.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download your new transparent PNG",
    ],
    faq: [
      {
        question: "What can I use transparent PNGs for?",
        answer: "Designs, websites, presentations, social media, print—anywhere you need a subject without its original background.",
      },
      {
        question: "Do I need design software?",
        answer: "No. This tool creates the transparent PNG for you. Use any editor if you need further changes.",
      },
      {
        question: "Is the transparent PNG maker free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "image-background-eraser",
    category: "general",
    title: "Image Background Eraser | Free Online Tool",
    description:
      "Image background eraser online. Free AI tool to erase backgrounds from photos. Clean, automatic results in seconds.",
    heading: "Image Background Eraser",
    intro:
      "Erase backgrounds from images with a few clicks. No manual erasing or selection tools—AI does the work for you.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI erases the background",
      "Download with a transparent background",
    ],
    faq: [
      {
        question: "How does this differ from a manual eraser?",
        answer: "Manual erasers require hand-drawing around the subject. This tool uses AI to detect and remove the background automatically.",
      },
      {
        question: "Can I erase only part of the background?",
        answer: "The tool removes the full background around the subject. For partial edits, use an image editor after download.",
      },
      {
        question: "Is the image background eraser free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-portrait",
    category: "people",
    title: "Remove Background from Portrait | Free Online Tool",
    description:
      "Remove background from portrait photos. Free AI tool for headshots and portraits. Clean cutouts for profiles and art.",
    heading: "Remove Background from Portrait",
    intro:
      "Portrait photographers and subjects often need clean cutouts. Remove backgrounds from headshots and portrait photos.",
    howItWorks: [
      "Upload your portrait (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a clean portrait cutout",
    ],
    faq: [
      {
        question: "Does it work with studio portraits?",
        answer: "Yes. Studio shots with clear subject-background separation often produce excellent results.",
      },
      {
        question: "Can I use this for fine art prints?",
        answer: "Yes. Transparent portrait cutouts can be composited into new backgrounds for creative or commercial use.",
      },
      {
        question: "Is the portrait background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-object",
    category: "general",
    title: "Remove Background from Object | Free Online Tool",
    description:
      "Remove background from object photos. Free AI tool for products, items, and still lifes. Clean cutouts for catalogs and designs.",
    heading: "Remove Background from Object",
    intro:
      "Objects and products need clean cutouts for catalogs, designs, and listings. Remove backgrounds from any object photo.",
    howItWorks: [
      "Upload your object photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI detects the object and removes the background",
      "Download a clean cutout",
    ],
    faq: [
      {
        question: "What types of objects work best?",
        answer: "Single, clearly defined objects with good contrast against the background typically work well.",
      },
      {
        question: "Can I process multiple objects in one image?",
        answer: "The AI focuses on the main subject. For multiple distinct objects, consider separate crops or process individually.",
      },
      {
        question: "Is the object background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-ebay",
    category: "ecommerce",
    title: "Remove Background for eBay Listings | Free Tool",
    description:
      "Remove background for eBay product photos. Free AI tool for sellers. Clean, professional images that meet marketplace standards.",
    heading: "Remove Background for eBay Listings",
    intro:
      "eBay sellers benefit from clean product photos. Remove backgrounds to create professional images for your listings.",
    howItWorks: [
      "Upload your eBay product photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and add to your listing",
    ],
    faq: [
      {
        question: "What does eBay recommend for product images?",
        answer: "eBay suggests clear, well-lit photos. Clean backgrounds (white or transparent) often improve listing appearance.",
      },
      {
        question: "Can I use this for vintage or collectible items?",
        answer: "Yes. The tool works with a wide range of product types.",
      },
      {
        question: "Is the eBay background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-for-shopify",
    category: "ecommerce",
    title: "Remove Background for Shopify Store | Free Tool",
    description:
      "Remove background for Shopify product photos. Free AI tool for store owners. Consistent, professional product images.",
    heading: "Remove Background for Shopify Store",
    intro:
      "Shopify store owners need consistent product imagery. Remove backgrounds for a clean, professional look across your catalog.",
    howItWorks: [
      "Upload your Shopify product photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download and upload to your Shopify product",
    ],
    faq: [
      {
        question: "What image specs does Shopify recommend?",
        answer: "Shopify suggests at least 2048x2048 pixels for best display. Use high-quality source images.",
      },
      {
        question: "Can I use transparent backgrounds on Shopify?",
        answer: "Yes. Shopify supports PNG with transparency for product images.",
      },
      {
        question: "Is the Shopify background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "free-online-background-remover",
    category: "general",
    title: "Free Online Background Remover | No Signup",
    description:
      "Free online background remover. No signup, no watermark. Remove image backgrounds in seconds. Works in your browser.",
    heading: "Free Online Background Remover",
    intro:
      "Remove backgrounds from images without signing up or installing software. Use the tool directly in your browser—fast and simple.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background automatically",
      "Download your transparent PNG",
    ],
    faq: [
      {
        question: "Is there a watermark on the output?",
        answer: "No. The output is clean with no watermarks or branding.",
      },
      {
        question: "Do I need to create an account?",
        answer: "No. The tool works without signup or registration.",
      },
      {
        question: "Is it really free?",
        answer: "Yes. Free to use with no hidden fees or subscriptions.",
      },
    ],
  },
  {
    slug: "ai-background-removal-online",
    category: "general",
    title: "AI Background Removal Online | Free Tool",
    description:
      "AI background removal online. Free tool powered by machine learning. Accurate, automatic background removal in seconds.",
    heading: "AI Background Removal Online",
    intro:
      "AI-powered background removal runs in your browser. Upload an image and let machine learning detect the subject and remove the rest.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI identifies the subject and removes the background",
      "Download your result",
    ],
    faq: [
      {
        question: "How does AI background removal work?",
        answer: "The AI is trained to recognize subjects like people, products, and objects, then separate them from the background.",
      },
      {
        question: "Is it more accurate than manual tools?",
        answer: "AI can be faster and often matches or exceeds manual quality for many image types.",
      },
      {
        question: "Is the AI background remover free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "remove-background-from-furniture-photo",
    category: "ecommerce",
    title: "Remove Background from Furniture Photo | Free Tool",
    description:
      "Remove background from furniture photos. Free AI tool for interior design, staging, and catalogs. Clean cutouts for sofas, tables, and decor.",
    heading: "Remove Background from Furniture Photo",
    intro:
      "Interior designers, stagers, and furniture sellers need clean product shots. Remove backgrounds from furniture and decor photos.",
    howItWorks: [
      "Upload your furniture photo (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download a clean cutout for catalogs or design",
    ],
    faq: [
      {
        question: "Does it work with large furniture pieces?",
        answer: "Yes. The AI handles sofas, tables, chairs, and other furniture. A clear, full view of the piece works best.",
      },
      {
        question: "Can I use this for virtual staging?",
        answer: "Yes. Transparent furniture cutouts can support staging and design presentations.",
      },
      {
        question: "Is the furniture photo tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
  {
    slug: "bulk-background-removal-tool",
    category: "general",
    title: "Background Removal Tool | Free Online",
    description:
      "Background removal tool for images. Free online, no signup. Process images one at a time. Fast, accurate AI removal in seconds.",
    heading: "Background Removal Tool",
    intro:
      "A simple background removal tool for any image. Upload, process, and download—no software, account, or design skills required.",
    howItWorks: [
      "Upload your image (JPEG, PNG, or WebP, max 8 MB)",
      "AI removes the background",
      "Download your transparent PNG",
    ],
    faq: [
      {
        question: "How many images can I process?",
        answer: "Process one image at a time. Each takes only a few seconds, so you can handle multiple images quickly.",
      },
      {
        question: "Is there a file size limit?",
        answer: "Maximum 8 MB per image. Use standard formats: JPEG, PNG, or WebP.",
      },
      {
        question: "Is this tool free?",
        answer: "Yes. Free to use with no signup.",
      },
    ],
  },
];

export function getPageBySlug(slug: string): SEOPageConfig | undefined {
  return seoPages.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return seoPages.map((p) => p.slug);
}
