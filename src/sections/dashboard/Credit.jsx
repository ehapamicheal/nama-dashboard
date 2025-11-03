"use client";

import { creditData } from '@/Data';
import Image from 'next/image';
import { IoIosArrowForward, IoMdArrowForward } from "react-icons/io";
import { banksLogo } from '@/Data';
import { motion } from "framer-motion";
import { zoomCard, textVariant } from '@/animations';


const Credit = () => {


  return (
    <section className="w-full">
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariant}
            className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5">

            {/*========== LEFT SIDE ==========*/}
            <div className="grid md:grid-cols-2 order-2 lg:order-1 gap-5">
               {creditData.map((item, idx) => (
                    <motion.article
                     variants={zoomCard}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        custom={idx}
                     className="border overflow-hidden space-y-7 border-gray-3 relative hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-10 md:px-10" key={item.id}>
                        <h2 className="text-xl xl:text-[26px] text-black1 font-semibold font-sora leading-tight tracking-[-2%]">{item.title}</h2>

                        <p className="text-sm font-normal font-sora leading-[145%] text-gray-2">{item.subTitle}</p>

                        <button className="flex items-center gap-4 group cursor-pointer" type="button">
                            <p className="text-gray-2 group-hover:text-primary/70 font-normal font-sora text-sm leading-[145%] tracking-[-0.5%]">{item.tasks}</p>
                            <IoIosArrowForward className="text-primary text-xl" />
                        </button>

                        <img className="object-cover absolute bottom-0 right-0 hidden ms:flex" src={item.image} alt={item.title} />
                    
                    </motion.article>
               ))}
            </div>

            {/*========== RIGHT SIDE ==========*/}
            <div
                className="h-full order-1 lg:order-2">

                <div className="flex h-full flex-col items-center justify-center px-3 rounded-[20px] py-6 bg-linear-to-r from-primary via-secondary to-secondary">
                    <div                        
                     className="relative overflow-hidden w-[281px] h-[302px]">
                        <Image 
                         src="/images/img1.png" 
                         fill 
                         priority
                         alt="man smiling" 
                         sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>

                    <div
                     className="space-y-3 mt-5 flex flex-col justify-center items-center">
                        <button className="flex justify-center items-center gap-3" type="button">
                           <h2 className="text-xl md:text-[26px] font-semibold font-sora leading-[114%] text-white">Credit Radar</h2>
                           <IoMdArrowForward className="text-white text-xl" />
                        </button>

                        <p className="text-xs text-white font-normal font-sora leading-4 tracking-[-2%] text-center">Have 360 degree view of your customer credit history and log credit facilities for realtime monitoring.</p>
                    </div>

                    <div
                     className="flex items-center flex-col md:flex-row gap-3 bg-green-300 mt-5 rounded-3xl py-2.5 px-4">
                        <p className="text-sm text-secondary font-normal font-sora leading-[114%]">Join 50+ Institutions</p>

                         <div className="flex items-center -space-x-2">
                            {banksLogo.map((item) => (
                                <div
                                    key={item.id}
                                    className="w-7 h-7 rounded-full bg-white flex justify-center items-center relative overflow-hidden border-2 border-white shadow-sm"
                                >
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={item.image}
                                            fill
                                            alt={`bank logo ${item.id}`}
                                            className="object-contain"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    </section>
  )
}

export default Credit;