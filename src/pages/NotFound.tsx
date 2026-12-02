import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Layout>
      <SeoHead
        title="Page Not Found | Pawar Technology Services"
        description="The requested page on Pawar Technology Services could not be found."
        path={location.pathname}
        noIndex
      />
      <section className="bg-obsidian-cinema relative flex min-h-[78vh] items-center justify-center overflow-x-clip px-5 pt-28 pb-20 text-white">
        <AmbientCyanField />
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
        <RevealBlock className="relative z-10 w-full max-w-xl">
        <div className="pts-glass-dark overflow-hidden rounded-2xl border border-[#1E3A5F] text-center shadow-[0_28px_72px_rgba(2,6,14,0.75)]">
          <div className="pts-hairline-cyan h-[2px] w-full" />
          <div className="p-8 sm:p-10">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525]">
              <Compass className="h-6 w-6 text-[#35E6FF]" />
            </div>

            <p className="pts-eyebrow text-[#00D9FF] tabular-nums">
              Error 404
            </p>

            <h1 className="pts-page-title mt-2 text-white">
              Page{" "}
              <span className="font-editorial italic font-normal text-[#35E6FF]">
                Not Found
              </span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#C7D2DE]">
              The page you requested (
              <span className="font-mono text-xs text-[#35E6FF]">
                {location.pathname}
              </span>
              ) does not exist or has moved.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/" className="pts-btn-cyan">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
              <Link to="/services" className="pts-btn-secondary-dark">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        </RevealBlock>
      </section>
    </Layout>
  );
};

export default NotFound;
