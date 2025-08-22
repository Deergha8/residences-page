import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white py-10 px-6 border-t border-yellow-500">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-6">
        <p className="text-lg tracking-wide text-gray-300 uppercase">Marketed By</p>

        <h2 className="text-3xl font-extrabold tracking-wider bg-gradient-to-r from-[#CD9C31] to-[#DACD74] bg-clip-text text-transparent">
          SOMANI REALTORS
        </h2>
        <p className="text-sm text-gray-400 italic">Home for All</p>

        <div className="text-sm text-gray-400 leading-6">
          <p>
            WB RERA:{" "}
            <span className="text-yellow-400 font-medium">
              RA/KOL/2023/000001
            </span>
          </p>
          <a
            href="https://rera.wb.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-yellow-400 transition"
          >
            rera.wb.gov.in
          </a>
        </div>

        <div className="text-3xl font-bold bg-gradient-to-r from-[#CD9C31] to-[#DACD74] bg-clip-text text-transparent tracking-wide">
          90517 40000
        </div>
      </div>

      <div className="mt-6 border-t border-gray-700 pt-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Somani Realtors. All Rights Reserved.
      </div>
    </footer>
  );
}
