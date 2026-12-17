import { PageCurtain } from "@/components/client";

// Each page eases in when you navigate to it, behind a curtain that lifts away.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageCurtain />
      <div className="page-in">{children}</div>
    </>
  );
}
