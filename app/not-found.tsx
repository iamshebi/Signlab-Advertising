import Link from "next/link";
import { PageHead } from "@/components/ui";

export default function NotFound() {
  return (
    <main>
      <PageHead label="Page not found" title="Off the grid." intro="This page doesn’t exist, but your next sign could. Let’s get you back on track." crumb={[]}>
        <Link href="/" className="btn b-red">Back to home</Link>
      </PageHead>
    </main>
  );
}
