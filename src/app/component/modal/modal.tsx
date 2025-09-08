import { IoMdSend } from "react-icons/io"; 
import React, { useState } from "react";
import { BiMessageSquareDetail } from "react-icons/bi";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineClose } from 'react-icons/ai';
import { Button, Input } from "antd";
import TextArea from "antd/es/input/TextArea";

export default function Modal() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="relative inline-block">
            {/* Bouton flottant */}
            <button
                onClick={() => setIsOpen(true)}
                className="items-center flex bg-[#fafafa] text-maintso px-5 py-4 rounded-lg cursor-pointer shadow-sm hover:bg-zinc-500 hover:text-white transition duration-200"
            >
                <BiMessageSquareDetail className="lg:text-[3.5vh] opacity-70" />
                <p className="hidden lg:block md:block font-bold ml-1 opacity-70">Message</p>
            </button>

            {/* Modal avec animation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        transition={{ duration: 0.4, ease: "anticipate" }}
                        className="absolute bottom-full mb-2 ml-[-35vh] w-[550%] lg:w-[60vh] h-[700%] lg:h-[36vh] lg:ml-[-62vh] lg:mb-[-8.5vh] md:ml-[-57vh] md:w-[55vh] md:h-[25vh] md:mb-[-5vh] bg-white rounded-lg shadow-lg dark:bg-maintyfond"
                    >
                        {/* Header */}
                        <div className="bg-maintso text-white p-3 flex justify-between items-center opacity-70">
                            <span className="font-semibold">Messages</span>
                            <button onClick={() => setIsOpen(false)}>
                                <AiOutlineClose className="lg:text-[130%]" />
                            </button>
                        </div>

                        {/* Contenu */}
                        <div className="p-4 space-y-1">
                            <div className="grid grid-cols-1 lg:grid-cols-2 lg:space-x-2 md:grid-cols-2 md:space-x-2 md:mb-2">
                                <div> <p className="font-bold text-[12px] dark:text-white transition duration-500">Nom</p><Input placeholder="nom" className="border-none bg-[#efefef] dark:bg-mainty dark:border-none dark:text-white"/></div>
                                <div> <p className="font-bold text-[12px] dark:text-white">Email</p><Input placeholder="example@gmail.com" className="border-none bg-[#efefef] dark:bg-mainty dark:border-none dark:text-white transition duration-500"/></div>
                            </div>  
                            <p className="font-bold text-[12px] dark:text-white">Message</p>
                             <TextArea
                                placeholder="Votre message..."
                                className="hidden md:block border-none bg-[#efefef] lg:block dark:bg-mainty dark:border-none dark:text-white transition duration-500"
                            />

                            <TextArea
                                placeholder="Votre message..."
                                autoSize={{ minRows: 4, maxRows: 5}}
                                className="lg:hidden md:hidden border-none bg-[#efefef] dark:bg-mainty dark:border-none dark:text-white mb-1 transition duration-500"
                            />
                            <Button className="float-right flex items-center space-x-1 bg-maintso text-white dark:border-none md:mb-[-2vh]">
                                <IoMdSend /><span className="font-semibold">Envoyer</span>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}