// src/app/iscriviti/page.tsx
import SignUpCard from "@/components/SignUpCard";

export default function IscrivitiPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center px-4">
      <div className="w-full max-w-2xl text-center">
        <h1 className="display text-3xl md:text-4xl font-bold mb-2">Iscriviti</h1>
        <div className="flex justify-center">
          <SignUpCard />
        </div>
      </div>
    </div>
  );
}
