import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Tilt3DCard } from "@/components/ui/InteractiveEffects";

export default function FacilityCard({
    image,
    title,
    description,
    overlay = false,
    defaultActive = false,
    href,
}: {
    image: string;
    title: string;
    description: string;
    overlay?: boolean;
    defaultActive?: boolean;
    href: string;
}) {
    return (
        <Tilt3DCard maxTilt={5} className="w-full h-[300px] md:h-[350px] rounded-3xl">
        <Link href={href} className="relative block w-full h-full overflow-hidden group rounded-3xl shadow-xl transition-shadow duration-300 hover:shadow-2xl">

            {/* Image */}
            <ImageReveal className="relative w-full h-full">
                <Image
                    src={image}
                    alt={title || "facility"}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            </ImageReveal>

            {overlay && (
                <div
                    className={`
            absolute inset-0 bg-black/60 
            flex flex-col justify-end items-center 
            text-center px-6 pb-10
            transition-transform duration-500
            ${defaultActive
                            ? "translate-y-0"
                            : "translate-y-full group-hover:translate-y-0"
                        }
          `}
                >
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase mb-4">
                        {title}
                    </h3>

                    <p className="text-gray-200 text-sm max-w-md">
                        {description}
                    </p>
                </div>
            )}
        </Link>
        </Tilt3DCard>
    );
}
