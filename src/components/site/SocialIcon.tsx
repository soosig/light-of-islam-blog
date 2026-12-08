import { Facebook, Instagram, Linkedin, Send, Twitter, Youtube } from "lucide-react";

export function SocialIcon({
  label,
  className = "h-4 w-4",
}: {
  label: string;
  className?: string;
}) {
  switch (label) {
    case "YouTube":
      return <Youtube className={className} aria-hidden />;
    case "X":
      return <Twitter className={className} aria-hidden />;
    case "Instagram":
      return <Instagram className={className} aria-hidden />;
    case "LinkedIn":
      return <Linkedin className={className} aria-hidden />;
    case "Facebook":
      return <Facebook className={className} aria-hidden />;
    default:
      return <Send className={className} aria-hidden />;
  }
}
