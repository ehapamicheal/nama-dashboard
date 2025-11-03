"use client";

import { IoIosArrowForward } from "react-icons/io";
import Image from "next/image";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { textVariant } from '@/animations';
import { FiAlertCircle } from "react-icons/fi";
import { IoArrowForwardCircleOutline } from "react-icons/io5";


const containerVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.5,
            duration: 0.5,
            ease: "easeOut",
        },
    },
}



const CreditOverview = () => {
  
  // Data for the gauge chart - 4 equal color segments
  const data = [
    { name: 'Orange', value: 75 },
    { name: 'Purple', value: 20 },
    { name: 'Yellow', value: 20 },
    { name: 'Green', value: 25 }
  ];
  
  // Color segments for the gauge
  const COLORS = ['#FF8C00', '#A855F7', '#FFB703', '#22C55E'];


    return (
        <section className="w-full mt-8 pb-4">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={textVariant}
                className="">
                <p className="text-sm text-gray-2 font-normal leading-[145%] tracking-[-2%] font-sora mb-4">
                    <span className="text-primary">Credit Data</span> Last updated 2 days ago at 10:35pm
                </p>

                {/*========== MAIN CONTENT ==========*/}
                <div className="flex flex-col xl:flex-row gap-5">
                    {/*========== LEFT SIDE ==========*/}
                    <div className="flex flex-col items-center justify-center xl:w-[20%] text-center border border-gray-3 p-6 duration-700 transition-transform  hover:shadow-secondary/20 rounded-xl bg-gray-4 shadow-sm">
                        {/* chart */}
                        <div className="relative w-48 h-40">
                            <ResponsiveContainer width="100%" height={160}>
                                    <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        startAngle={180}
                                        endAngle={0}
                                        innerRadius="70%"
                                        outerRadius="80%"
                                        paddingAngle={2}
                                        dataKey="value"
                                        stroke="none"
                                        cornerRadius={10}
                                    >
                                        {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                        ))}
                                    </Pie>
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="absolute inset-0 left-1/2 top-8 -translate-x-1/2 space-y-4 flex flex-col items-center justify-center">
                                    <span className="font-bold text-2xl md:text-3xl text-black1 font-sora">821</span>
                                    <p className="text-base md:text-lg text-black font-semibold font-sora whitespace-nowrap leading-tight">Credit Score</p>
                                </div>
                        </div>
                                
                        <div className="space-y-1 -mt-4">
                            <p className="text-xs font-normal font-sora leading-tight text-gray-6">Confidence Level: 85%</p>
                            
                            <div className="w-full h-1.5 bg-red-2/15 rounded-full overflow-hidden">
                                <div className="h-full bg-linear-to-r from-[#FF3E3E] via-[#FFB703] to-green-1 rounded-full w-[85%]"></div>
                            </div>
                        </div>
                                                  
                    </div>

                    {/*========== RIGHT SIDE ==========*/}                  
                    <div className="grid xl:w-[80%] md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-3 border border-gray-3 rounded-xl bg-gray-4 px-3 md:pl-2 md:pr-4 backdrop-blur-[8%] shadow">
                        
                        {/*========== ESTIMATED LIMIT ==========*/}
                        <div className="space-y-3 flex flex-col xl:border-r border-gray-200 py-5 px-3">
                            <h4 className="font-semibold font-sora text-black1 text-lg md:text-xl leading-relaxed">Estimated Limit</h4>
                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Confidence level:</p>
                                <span className="text-sm font-normal font-sora text-green-1 leading-tight">85%</span>
                            </div>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Estimated limit:</p>
                                <span className="text-sm font-sora font-normal text-black1 leading-tight">₦2,000,000.00</span>
                            </div>
                            
                            <div className="flex justify-between items-center gap-2">
                                <div className="">
                                    <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Repayment status</p>
                                    <p className="text-sm text-gray-2 font-sora font-normal leading-normal">(last 12 months)</p>
                                </div>

                                <span className="text-sm font-normal font-sora text-green-1 leading-tight">95%</span>
                            </div>
                        </div>
                        
                        {/*========== LOAN HISTORY ==========*/}
                        <div className="space-y-3 flex flex-col xl:border-r border-gray-200 py-5 px-3">
                            <h4 className="font-semibold font-sora text-black1 text-lg md:text-xl leading-relaxed">Loan History</h4>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Auto Finance</p>

                                <div className="">
                                    <p className="flex items-center justify-center text-xs bg-green-1/20 w-fit py-0.5 px-2 rounded-[10px] font-semibold font-sora text-green-2 leading-[145%]">Active</p>
                                    <span className="text-[10px] font-normal font-sora leading-tight text-black1">60% paid</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Land Loan:</p>

                                <div className="">
                                    <p className="flex items-center justify-center text-xs bg-green-1/20 w-fit py-0.5 px-2 rounded-[10px] font-semibold font-sora text-green-2 leading-[145%]">Active</p>
                                    <span className="text-[10px] font-normal font-sora leading-tight text-black1">80% paid</span>
                                </div>
                            </div>

                            <div className="mt-2">
                                <button className="flex items-center gap-3 cursor-pointer group" type="button">
                                    <p className="text-primary font-sora group-hover:text-primary/70">View More</p>
                                    <IoIosArrowForward className="text-primary text-lg group-hover:text-primary/70" />
                                </button>
                            </div>
                        </div>

                        {/*========== INSIGHTS ==========*/}
                        <div className="flex flex-col px-3 space-y-3 py-5">
                            <h4 className="font-semibold font-sora text-black1 text-lg md:text-xl leading-relaxed">Insights</h4>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">New loan risk level:</p>

                                <div className="">
                                    <p className="flex items-center justify-center text-xs bg-warning-1/20 w-fit py-0.5 px-2 rounded-[10px] font-semibold font-sora text-warning-1 leading-[145%]"> Moderate</p>
                                </div>
                            </div>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">DTI Ratio:</p>
                                <span className="text-sm font-normal font-sora text-red-2 leading-tight">40%</span>
                            </div>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Risk Level:</p>
                                <span className="text-sm font-normal font-sora text-warning-1 leading-tight">Medium</span>
                            </div>

                            <div className="flex justify-between items-center gap-2">
                                <p className="text-sm text-gray-2 font-sora font-normal leading-normal">Credit Utilisation:</p>
                                <span className="text-sm font-normal font-sora text-warning-1 leading-tight">60%</span>
                            </div>

                            <div className="mt-2">
                                <button className="flex items-center gap-3 cursor-pointer group" type="button">
                                    <p className="text-primary font-sora group-hover:text-primary/70">View More</p>
                                    <IoIosArrowForward className="text-primary text-lg group-hover:text-primary/70" />
                                </button>
                            </div>
                        </div>

                        {/*========== AI SUGGESTIONS ==========*/}
                        <div className="flex flex-col space-y-3 bg-pink-50/40 border border-pink-200 rounded-[10px] my-5 p-3">
                            <div className="flex items-center gap-1">
                                <Image src="/svgs/star.svg" alt="star logo" height={24} width={24} />
                                <h4 className="text-sm md:text-base font-sora font-normal bg-linear-to-r from-[#FF6A32] via-secondary to-secondary bg-clip-text text-transparent">AI Suggestion</h4>
                            </div>

                            <p className="text-sm md:text-base font-normal font-sora leading-relaxed">
                                The company demonstrates strong profitability, liquidity, and solvency. Cash flows are stable, and growth is consistent year-over-year.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/*========== KEY METRICS ==========*/}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariant} 
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-4 px-6 md:px-8 lg:w-[796px] border border-gray-3 shadow-sm hover:shadow-md transition-shadow rounded-xl"
                >

                <div className="space-y-3 py-4 lg:border-r lg:border-gray-3 lg:pr-6">
                    <h3 className="text-sm font-normal font-sora leading-[145%] text-gray-2">No of applications</h3>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-xl md:text-2xl font-bold font-sora text-black1 leading-tight">15</p>
                        <IoArrowForwardCircleOutline className="text-primary text-xl" />
                    </div>
                </div>

                <div className="space-y-3 py-4 lg:border-r lg:border-gray-3 lg:pr-6">
                    <h3 className="text-sm font-normal font-sora leading-[145%] text-gray-2">Deals Approved</h3>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-xl md:text-2xl font-bold font-sora text-black1 leading-tight">3</p>
                        <IoArrowForwardCircleOutline className="text-primary text-xl" />
                    </div>
                </div>

                <div className="space-y-3 py-4 lg:border-r lg:border-gray-3 lg:pr-6">
                    <h3 className="text-sm font-normal font-sora leading-[145%] text-gray-2">Credit Worthiness</h3>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-xl md:text-2xl font-bold font-sora text-black1 leading-tight">12</p>
                        <IoArrowForwardCircleOutline className="text-primary text-xl" />
                    </div>
                </div>

                <div className="space-y-3 py-4">
                    <h3 className="text-sm font-normal font-sora leading-[145%] text-gray-2">Missed or late payment</h3>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-xl md:text-2xl font-bold font-sora text-black1 leading-tight">3 dues</p>
                        <FiAlertCircle className="text-black1 text-2xl" />
                    </div>
                </div>
            </motion.div>
        
        </section>
    );
};

export default CreditOverview;