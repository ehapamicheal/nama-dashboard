"use client";

import { motion } from 'framer-motion';
import { IoCheckmark, IoClose } from 'react-icons/io5';
import { scaleIn } from '@/animations';

const CreditAccountOverview = () => {

    const paymentData = [
    { year: 2021, months: [true, false, true, true, true, true, true, true, null, null, null, null] },
    { year: 2022, months: [true, true, true, true, true, true, true, true, true, true, true, true] },
    { year: 2023, months: [true, true, true, true, true, true, true, true, true, true, true, true] },
    { year: 2024, months: [true, true, true, true, true, true, true, true, true, true, true, true] },
    { year: 2025, months: [false, false, false, false, false, false, true, true, false, false, false, false] }
  ];

  const monthLabels = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

  const renderPaymentIndicator = (status) => {
    if (status === null) return <div className="w-8 h-8" />;
    
    return (
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        status ? 'bg-green-3' : 'bg-red-2/40'
      }`}>
        {status ? (
          <IoCheckmark className="text-sm text-white" />
        ) : (
          <IoClose className="text-sm text-red-1" />
        )}
      </div>
    );
  };

  return (
    <section className="w-full mt-6 pt-4">
      <motion.div
       variants={scaleIn}
       initial="hidden"
       whileInView="visible"
       viewport={{once: true, amount: 0.3}}
       className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/*========== LEFT SIDE ==========*/}
        <div
         className="space-y-6">
            {/* Overview Section */}
            <div className="border space-y-6 border-gray-3 hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-6 md:px-6">
                <h2 className="text-lg md:text-xl text-black font-semibold font-sora leading-tight">Overview</h2>
                <p className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">You've paid off 100% of the original amount.</p>

                {/*========== PROGRESS BAR ==========*/}
                <div className="flex gap-1 h-6 rounded overflow-hidden">
                    {Array.from({ length: 42 }).map((_, i) => {
                        // Calculate hue from 0 (red) to 120 (green)
                        const hue = (i / 41) * 120;
                        // Higher saturation and lightness for vibrant colors
                        const color = `hsl(${hue}, 100%, 50%)`;
                        
                        return (
                            <div
                                key={i}
                                className="flex-1 rounded-[100px]"
                                style={{ backgroundColor: color }}
                            />
                        );
                    })}
                </div>

                {/*========== BALANCE INFO ==========*/}
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-sm font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">Balance</p>
                        <div className="flex items-center gap-1">
                            <span className="text-sm font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">₦</span>
                            <p className="text-xl md:text-3xl font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">0</p>
                        </div>
                    </div>

                    <div className="">
                        <p className="text-sm font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">Highest Balance</p>
                        <div className="flex items-center gap-1">
                            <span className="text-sm font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">₦</span>
                            <p className="text-xl md:text-3xl font-normal font-sora leading-[145%] text-black tracking-[-0.5%]">49</p>
                        </div>
                    </div>
                </div>
            </div>

            {/*========== PAYMENT HISTORY ==========*/}
            <div className="border space-y-6 border-gray-3 hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-6 md:px-6">
                <h2 className="text-lg md:text-xl text-black font-semibold font-sora leading-tight">Payment History</h2>
                <p className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">You have made 95% of payments for this account on time.</p>

                <div className="overflow-x-auto 2xl:overflow-x-visible w-full">
                    <div className="min-w-max 2xl:min-w-0">
                        {/*========== MONTHLY HEADERS ==========*/}
                        <div className="flex items-center mb-2.5">
                            <div className="w-12 sm:w-16" />
                            {monthLabels.map((month, idx) => (
                                <div key={idx} className="w-10 sm:w-12 flex justify-center">
                                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">
                                        {month}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/*========== PAYMENT ROWS ==========*/}
                        {paymentData.map((row, idx) => (
                            <div key={idx} className="flex items-center mb-2.5">
                                <h3 className="w-12 sm:w-16 text-sm md:text-base text-black1 font-semibold font-sora leading-tight">{row.year}</h3>
                                {row.months.map((status, monthIdx) => (
                                    <div key={monthIdx} className="w-10 sm:w-12 flex justify-center">
                                        {renderPaymentIndicator(status)}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/*========== RIGHT SIDE ==========*/}
        <div className="space-y-5">
            {/*========== LAST PAYMENT ==========*/}
            <div className="border space-y-6 border-gray-3 hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-6 md:px-6">
                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Last payment</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">Oct 5, 2025</p>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Current payment status</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">As Agreed</p>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Worst payment status</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">None</p>
                </div>
            </div>

            {/*========== MONTHLY PAYMENT ==========*/}
            <div className="border space-y-6 border-gray-3 hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-6 md:px-6">
                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Monthly payment</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">None</p>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Opened</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">Jan 22, 2025</p>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Term</h3>
                    <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">None</p>
                </div>
            </div>

            {/*========== ACCOUNT DETAILS ==========*/}
            <div className="border space-y-5 border-gray-3 hover:-translate-y-2 duration-700 transition-transform hover:shadow-md hover:shadow-secondary/20 rounded-xl bg-white px-4 py-6 md:px-6">
                <h3 className="text-lg md:text-xl text-black1 font-semibold font-sora leading-tight">Account Details</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Account status</h3>
                        <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">Open</p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Type</h3>
                        <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">Open</p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Responsibility</h3>
                        <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">Individual</p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Remarks</h3>
                        <p className="text-sm md:text-base text-right text-black1 font-semibold font-sora leading-tight">Dispute resolved reported by grantor</p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm md:text-base text-gray-2 font-normal font-sora leading-tight">Times 30/60/90 days late</h3>
                        <p className="text-sm md:text-base text-black1 font-semibold font-sora leading-tight">00/00/00</p>
                    </div>
               
                </div>
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CreditAccountOverview;