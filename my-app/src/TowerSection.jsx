import React from "react";

export default function TowerSection() {
  return (
    <section className="w-full bg-[#0F172A] text-center px-4">
      <h3 className="text-4xl text-yellow-600 font-semibold mb-6">Tower 6</h3>

      <div className="w-full max-w-5xl mx-auto">
        <img
          src="../src/assets/tower6img.png"
          alt="Tower 6"
          className="w-full rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
