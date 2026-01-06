import { MonitorCloud } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <div className="lg:flex px-5 items-center justify-between hidden text-muted-foreground mb-5">
        <div className="flex items-center gap-2">
          <MonitorCloud />
          <Link href="/">
            <h1 className="font-semibold">Malik Saas</h1>
          </Link>
        </div>
        <div className="flex items-center gap-4 ">
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
      <div className="flex lg:hidden items-center mx-4 justify-between text-muted-foreground mb-3">
        <div className="flex items-center justify-center gap-2">
          <MonitorCloud />
          <Link href="/">
            <h1 className="font-semibold">Malik Saas</h1>
          </Link>
        </div>
        <div className="flex items-center justify-between gap-4">
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </>
  );
};

export default Footer;
