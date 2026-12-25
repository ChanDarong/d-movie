import Image from "next/image";


export default function PageBanner({ title, subtitle, backgroundImage, bgColor = "bg-green-900", fromColor = "from-green-900" }: { title: string; subtitle?: string; backgroundImage?: string; bgColor?: string, fromColor?: string }) {
    return (
        <section className={`px-4 lg:px-10 xl:px-20 pt-20 md:pt-25 pb-10 ${bgColor} relative overflow-hidden`}>
            <div className="flex flex-col justify-end h-full relative z-3">
                <h1 className="text-[clamp(4rem,12vw,9rem)] font-plus-jakarta-sans font-bold text-white leading-none mb-2">{title}</h1>
                <p className="text-white text-xs sm:text-base w-full md:w-[60%] lg:w-[50%]">{subtitle}</p>
            </div>
            <div className={`absolute w-full h-full top-0 left-0 z-2 bg-gradient-to-r ${fromColor} via-transparent to-transparent`}></div>
            <div className='absolute left-[40%] h-full w-full bottom-0 z-1 overflow-hidden flex justify-end'>
                <div className={`absolute w-full h-full top-0 left-0 z-2 bg-gradient-to-r ${fromColor} via-transparent to-transparent`}></div>
                <Image 
                    src="/dhplix_collage_16x9.jpg" 
                    alt="Movie Hero" 
                    width={720} 
                    height={360}
                    className="object-cover w-full" 
                />
            </div>
        </section>
    )
}