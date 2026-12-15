import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ButtonBackHome() {
  return (
    <div className="flex w-full items-center justify-between">
      <Link
        href={"/"}
        className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} /> <span>Back to home</span>
      </Link>
    </div>
  );
}
