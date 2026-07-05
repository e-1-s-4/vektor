import OpenGraphImage, {
  contentType,
  size,
} from "@/app/opengraph-image";

export { contentType, size };

export default function TwitterImage() {
  return OpenGraphImage();
}
