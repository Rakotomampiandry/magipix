import React from "react";

export default function Qualite({ label1, label2, lable3 }){
    return(
        <div className="flex space-x-1 pr-1 lg:justify-center md:justify-center">
            <div className="bg-emerald-200 text-emerald-700 px-6 py-2 rounded-2xl text-[12px] mt-2 lg:px-9 lg:py-4">{label1}</div>
            <div className="bg-blue-200 text-blue-700 px-6 py-2 rounded-2xl mt-2 text-[12px] lg:px-9 lg:py-4">{label2}</div>
            <div className="bg-yellow-200 text-yellow-700 px-6 py-2 rounded-2xl text-[12px] mt-2 lg:px-9 lg:py-4">{lable3}</div>
        </div>
    )
}