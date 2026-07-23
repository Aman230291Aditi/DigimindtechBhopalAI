'use client'
// import Button from "@/components/ui/button";
import Image from "next/image";
import { motion } from "motion/react";
import React from "react";

const SectionRightImage = () => {
  return (
    <section className="w-full min-h-screen relative overflow-hidden bg-black">
      <div className="absolute inset-0 w-full h-full">
        <Image
          alt="background"
          src="https://cdn.sanity.io/images/rjtqmwfu/web3-prod/d59ed9db0ddb73f0ea4faac7947f9e84265e6be5-2880x1680.jpg?auto=format&fit=max&q=90&w=1440"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      
      <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full">
        <div className="relative w-full h-full">
          <Image
            alt="Right Image"
            src="https://cdn.sanity.io/images/rjtqmwfu/web3-prod/485c110e5e139511521b507a2731dff188ad00a5-1440x1416.png?auto=format&fit=max&q=90&w=720"
            fill
            className="object-contain object-right"
            sizes="(max-width: 1024px) 0px, 50vw"
          />
        </div>
      </div>
      
      <div className="relative z-20 mx-auto px-3 sm:px-3 lg:px-4 xl:px-10 h-full min-h-screen flex flex-col justify-between py-2 sm:py-12 md:py-16">
        <div className=" ">
          <Image
            alt="logo"
            src="https://cdn.sanity.io/images/rjtqmwfu/web3-prod/b792ea088f96bc9520e6d71223eff2b00b42632e-160x33.svg"
            width={120}
            height={30}
            className="sm:w-35"
            priority
          />
        </div>
        
        <motion.div
          className="max-w-md lg:max-w-lg xl:max-w-xl text-white my-auto mb-4 sm:mb-5 md:mb-5 lg:mb-5"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <motion.h3
            className="text-4xl sm:text-2xl lg:text-5xl leading-[120%] tracking-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            The turnkey AI platform that helps your work flow
          </motion.h3>

          <motion.p
            className="text-base sm:text-lg lg:text-xl mt-4 sm:mt-6 text-gray-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            From scattered tools to seamless action — North brings everything
            together so your work just works.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 sm:mt-8"
          >
            {/* <Button 
              text="Go North" 
              className="bg-white! text-black! sm:text-lg"
            /> */}
          </motion.div>
        </motion.div>
        
        <div className="hidden lg:block" />
      </div>
    </section>
  );
};

export default SectionRightImage;