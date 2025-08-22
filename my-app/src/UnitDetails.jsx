import React from "react";

export default function UnitDetails() {
  return (
    <section className="w-full bg-[#0F172A] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Table */}
        <div className="overflow-x-auto rounded-2xl shadow-lg border border-yellow-400">
          <table className="w-full border-collapse">
            <thead className="bg-[#1E293B]">
              <tr>
                {[
                  "Apartment Type",
                  "Unit Type",
                  "Area BU (Approx.)",
                  "Floor Category (A)\n2nd - 4th Floor",
                  "Floor Category (B)\n5th - 8th Floor",
                  "Floor Category (C)\n9th - 13th Floor",
                ].map((heading, idx) => (
                  <th
                    key={idx}
                    className="py-4 px-6 text-left text-transparent bg-clip-text bg-gradient-to-r from-[#CD9C31] to-[#DACD74] text-lg font-semibold"
                  >
                    {heading.split("\n").map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {
                  type: "Flat-A",
                  unit: "3BHK+2T",
                  area: "960–1020",
                  a: "0.92–0.96",
                  b: "0.93–1.00",
                  c: "0.95–1.05",
                },
                {
                  type: "Flat-B",
                  unit: "3BHK+3T",
                  area: "1070–1270",
                  a: "1.04–1.26",
                  b: "1.06–1.28",
                  c: "1.08–1.30",
                },
                {
                  type: "Flat-C",
                  unit: "4BHK+3T",
                  area: "1400–1570",
                  a: "1.39–1.56",
                  b: "1.42–1.60",
                  c: "1.45–1.62",
                },
              ].map((flat, idx) => (
                <tr
                  key={idx}
                  className={`${
                    idx % 2 === 0 ? "bg-[#1E293B]" : "bg-[#0F172A]"
                  } hover:bg-[#334155] transition`}
                >
                  <td className="py-4 px-6 border-b border-gray-700">{flat.type}</td>
                  <td className="py-4 px-6 border-b border-gray-700">{flat.unit}</td>
                  <td className="py-4 px-6 border-b border-gray-700">{flat.area}</td>
                  <td className="py-4 px-6 border-b border-gray-700">{flat.a}</td>
                  <td className="py-4 px-6 border-b border-gray-700">{flat.b}</td>
                  <td className="py-4 px-6 border-b border-gray-700">{flat.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Terms & Conditions */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#CD9C31] to-[#DACD74] mb-4">
            Terms & Conditions to be added with the EOI:
          </h3>
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>The Present EOI is nontransferable, and shall be applicable only for the Present Project.</li>
            <li>The EOI shall become definitive only after the completion of the process of Final Allotment.</li>
            <li>Complete details of the Applicant along with address proof and Pan Card copy along with the booking token amount should be immediately provided.</li>
            <li>Price Range only consists of Apartment Cost.</li>
            <li>Car Parking, GST, Legal Charges, Maintenance, Sinking Fund & Registration & Stamp Duty will be applicable.</li>
            <li>Actual cost of the apartment will be disclosed at the time of application only.</li>
            <li>Upon receiving the intimation of Launch, applicant needs to come within 3 days and select the specific apartment based on current availability.</li>
            <li>Post 3 days the token will not be valid and 100% refund will be done.</li>
            <li>The agreement of the Booked Unit to be executed & registered within 15 working days from the date of Allotment.</li>
            <li>Refund of the Token Amount against Cancellation will be within 30 working days. Incase EOI is cancelled after attending the Allotment event, the refund will be done within 30 working days, (the refund will be without any interest thereon).</li>
            <li>Applicant need to send cancellation request on customercare@merlinprojects.com.</li>
            <li>In case of non-allotment, the cancellation amount shall be limited only to the extent of the token amount paid & application fees if applicable.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
