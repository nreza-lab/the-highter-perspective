import NavHeader from '@/components/NavHeader';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <>
      <NavHeader />
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-[28px] font-[800] font-headline mb-8">About Me</h1>
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
          <div className="flex-shrink-0">
            <Image
              src="https://placehold.co/400x400.png"
              data-ai-hint="person portrait"
              alt="A portrait of the site owner"
              width={200}
              height={200}
              className="w-32 h-32 md:w-40 md:h-40 object-cover"
            />
          </div>
          <div className="space-y-4 text-[16px] font-[300] text-foreground/90">
            <p>
              Hi, I'm Nreza. Welcome to my personal space on the web. This site is a curated collection of my work, thoughts, and explorations.
            </p>
            <p>
              I am a passionate creator with a focus on clean design, user-centric experiences, and impactful storytelling. My work spans across various mediums, from digital design to creative coding.
            </p>
            <p>
              This website is built with a minimalist philosophy, reflecting my belief in the power of simplicity. Every element is intentionally placed to ensure clarity and focus on the content. Feel free to explore my projects and get in touch.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
