"use client";
import { useEnquiry } from "./EnquiryProvider";

export default function EnquiryButton({ children, className, item }: { children: React.ReactNode; className?: string; item?: string }) {
  const { open } = useEnquiry();
  return <button type="button" onClick={() => open(item)} className={className}>{children}</button>;
}
