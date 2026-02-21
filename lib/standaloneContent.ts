import { FILE_VALIDATION } from "./validation/fileValidation";

export const howItWorksContent = {
  title: "How AI Background Removal Works | Rmbg",
  description:
    "Learn how AI background removal works. From neural networks and semantic segmentation to transparent PNG output—a clear guide to the technology behind automatic background removal.",
  heading: "How AI Background Removal Works",
  intro:
    "AI background removal uses deep learning to identify the main subject in an image and separate it from the background. Here’s how the technology works and what to expect.",
  sections: [
    {
      heading: "What is AI background removal?",
      body: "AI background removal is a form of semantic segmentation—a computer vision task where a neural network labels each pixel as either foreground (subject) or background. Unlike manual tools that require you to trace edges or paint masks, the AI infers the subject automatically. It’s trained on millions of images to recognize people, products, animals, and objects, so it can produce clean cutouts in seconds without any user input.",
    },
    {
      heading: "The technology behind it",
      body: "The models use convolutional neural networks (CNNs) and, in some cases, transformer-based architectures. They learn to distinguish subjects from backgrounds by analyzing color, texture, depth cues, and object boundaries. During inference, the network outputs a mask that marks which pixels belong to the subject. This mask is then applied to create a transparent PNG, where background pixels are set to transparent and the subject remains intact.",
    },
    {
      heading: "Why AI instead of manual tools?",
      body: "Manual selection tools (like magic wand or pen tool) rely on contrast, color, or hand-drawn paths. They work well for simple backgrounds but struggle with complex scenes, fine details like hair, or low-contrast edges. AI models are trained on diverse data and can handle varied lighting, textures, and subjects. They’re also much faster: what might take minutes by hand often takes a few seconds with AI.",
    },
  ],
  steps: [
    "Upload your image in JPEG, PNG, or WebP format (max 8 MB). The tool accepts photos of people, products, objects, and more.",
    "The AI analyzes the image and produces a segmentation mask, identifying the main subject and separating it from the background.",
    "Background pixels are made transparent while the subject is preserved. Sharp edges and fine details are maintained where possible.",
    "Download your result as a transparent PNG. You can add a new background in any image editor or use the cutout as-is.",
  ],
} as const;

export const faqContent = {
  title: "FAQ – AI Background Removal | Rmbg",
  description:
    "Frequently asked questions about AI background removal. Formats, file size, privacy, processing time, and how the tool works.",
  heading: "Frequently Asked Questions",
  intro:
    "Common questions about our AI background removal tool—formats, privacy, quality, and more.",
  items: [
    {
      question: "How does AI background removal work?",
      answer:
        "AI background removal uses deep learning models trained to recognize subjects in images. The model segments the image into foreground (subject) and background, then outputs a transparent PNG where the background is removed. No manual selection or masking is required.",
    },
    {
      question: "What image formats are supported?",
      answer: "We support JPEG, PNG, and WebP. The output is always a PNG with transparency, since JPEG and WebP (in typical use) don't support transparency for cutouts.",
    },
    {
      question: "What is the file size limit?",
      answer: `Maximum file size is ${FILE_VALIDATION.maxSizeMb} MB per image. For best results, use clear, high-resolution images with a well-defined subject.`,
    },
    {
      question: "How long does processing take?",
      answer:
        "Usually a few seconds. Processing time depends on image size and server load. Larger images may take slightly longer.",
    },
    {
      question: "Are my images stored?",
      answer:
        "No. Images are processed in memory only and deleted immediately after the result is sent. We do not store, retain, or share your photos. See our Privacy Policy for details.",
    },
    {
      question: "Is the tool free?",
      answer:
        "Yes. Rmbg is free to use with no signup, watermark, or subscription. You can process images directly in your browser.",
    },
    {
      question: "What subjects work best?",
      answer:
        "People, products, pets, logos, and clearly defined objects typically work well. The AI handles a wide range of subjects. For best results, use images with good contrast between the subject and background.",
    },
    {
      question: "Can I use the result commercially?",
      answer:
        "Yes. You retain full rights to your images. The output can be used for personal or commercial projects—e-commerce, social media, print, web design, and more.",
    },
  ],
} as const;
