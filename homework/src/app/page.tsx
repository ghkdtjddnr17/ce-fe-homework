"use client";
import Image from "next/image";
import img1 from "@/assets/images/img_homework_1.png";
import img2 from "@/assets/images/img_homework_2.png";
import img3 from "@/assets/images/img_homework_3.png";
import img4 from "@/assets/images/img_homework_4.png";
import { useViewModeStore } from "@/store/viewModeStore";
import { useMemo } from "react";



const images = [
  { id: 1, src: img1 },
  { id: 2, src: img2 },
  { id: 3, src: img3 },
  { id: 4, src: img4 },
];
export default function Home() {
  const { viewMode } = useViewModeStore();

  const sorrtedImages = useMemo(() => {
    return viewMode === 'list' ? images : [...images].reverse()
  }, [viewMode])

  return (
    <div className="">
      <main className="flex-1 h-full bg-[--color-gray-25] px-8 py-6 overflow-y-auto">
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {sorrtedImages.map((img) => (
            <div
              key={img.id}
              className="relative overflow-hidden rounded-2xl bg-white border border-gray-100"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={`image${img.id}`}
                  fill
                  className="object-cover transition-transform duration-300"
                  sizes="100vw, 50vw"
                  priority
                />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
