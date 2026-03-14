export type ProcessingType =
  | "remove-background"
  | "change-background-color"
  | "blur"
  | "compress"
  | "shadow"
  | "replace-background"
  | "upscale";

export interface ToolConfig {
  id: string;
  name: string;
  description: string;
  route: string;
  seoCategory: string;
  processingType: ProcessingType;
  /** Whether this tool is implemented and usable */
  enabled: boolean;
}

export const tools: ToolConfig[] = [
  {
    id: "remove-background",
    name: "Background Remover",
    description: "Remove image backgrounds with AI. Get transparent PNGs in seconds.",
    route: "remove-background",
    seoCategory: "background-removal",
    processingType: "remove-background",
    enabled: true,
  },
  {
    id: "change-background-color",
    name: "Background Color Changer",
    description: "Remove background and apply a solid color. Download as PNG (transparent) or JPG.",
    route: "change-background-color",
    seoCategory: "background-editing",
    processingType: "change-background-color",
    enabled: true,
  },
  {
    id: "blur-background",
    name: "Background Blur",
    description: "Blur backgrounds while keeping the subject sharp. Adjust blur strength with real-time preview.",
    route: "blur-background",
    seoCategory: "background-editing",
    processingType: "blur",
    enabled: true,
  },
  {
    id: "compress-image",
    name: "Image Compressor",
    description: "Compress images client-side. Adjust quality, see file size reduction, download optimized version.",
    route: "compress-image",
    seoCategory: "optimization",
    processingType: "compress",
    enabled: false,
  },
  {
    id: "replace-background",
    name: "Background Replacement",
    description: "Replace background with preset scenes or custom image. Adjust scale and position.",
    route: "replace-background",
    seoCategory: "background-editing",
    processingType: "replace-background",
    enabled: true,
  },
  {
    id: "upscale-image",
    name: "Image Upscaler",
    description: "Upscale images 2x. Before/after comparison. Download high-res.",
    route: "upscale-image",
    seoCategory: "optimization",
    processingType: "upscale",
    enabled: false,
  },
  {
    id: "add-shadow-to-image",
    name: "Add Shadow to Image",
    description: "Add drop shadow beneath foreground. Adjust intensity, blur, and offset. Client-side.",
    route: "add-shadow-to-image",
    seoCategory: "background-editing",
    processingType: "shadow",
    enabled: true,
  },
];

export const enabledTools = tools.filter((t) => t.enabled);

export function getToolByRoute(route: string): ToolConfig | undefined {
  return tools.find((t) => t.route === route);
}

export function getToolByProcessingType(
  processingType: ProcessingType
): ToolConfig | undefined {
  return tools.find((t) => t.processingType === processingType);
}

export const defaultProcessingType: ProcessingType = "remove-background";
