import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "GST Certificate | OrthoPoint",
  description: "OrthoPoint GST Registration Certificate — GSTIN: 27AMKPM4700B1ZF",
};

export default function GstCertificatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <ShieldCheck className="h-4 w-4" />
            Government Registered
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">GST Certificate</h1>
          <p className="text-primary-foreground/80 text-sm md:text-base">
            GSTIN: <span className="font-semibold text-primary-foreground">27AMKPM4700B1ZF</span>
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back + Download */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <a
            href="/certificate/Gst.jpg"
            download="OrthoPoint_GST_Certificate.jpg"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            Download
          </a>
        </div>

        {/* Certificate Image */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="relative w-full" style={{ minHeight: "600px" }}>
            <Image
              src="/certificate/Gst.jpg"
              alt="OrthoPoint GST Registration Certificate"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          This is an official GST registration certificate issued by the Government of India.
        </p>
      </div>
    </div>
  );
}
