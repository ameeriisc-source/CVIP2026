import React from "react";

export default function CVIP2026Site() {
  const importantDates = [
    { label: "Paper Submission Deadline", date: "March 15, 2026" },
    { label: "Notification of Acceptance", date: "April 20, 2026" },
    { label: "Camera Ready", date: "May 10, 2026" },
    { label: "Conference Dates", date: "June 12-14, 2026" },
  ];

  const organizers = [
    { role: "General Chair", name: "Prof. A. Example" },
    { role: "Program Chair", name: "Dr. B. Example" },
    { role: "Local Organizing Chair", name: "Dr. C. Example" },
  ];

  const committee = [
    "Dr. X (Institute A)",
    "Dr. Y (Institute B)",
    "Dr. Z (Institute C)",
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased scroll-smooth">
      {/* NAV */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">CV</div>
            <div>
              <h1 className="text-lg font-semibold">CVIP 2026</h1>
              <p className="text-xs text-slate-500">Computer Vision and Image Processing Conference</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#dates" className="hover:text-indigo-600">Important Dates</a>
            <a href="#cfp" className="hover:text-indigo-600">Call for Papers</a>
            <a href="#registration" className="hover:text-indigo-600">Registration</a>
            <a href="#committee" className="hover:text-indigo-600">Committee</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#register" className="hidden sm:inline-block bg-indigo-600 text-white px-4 py-2 rounded-md text-sm">Register</a>
            <button className="p-2 rounded-md border border-slate-200 md:hidden" aria-label="menu">☰</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="bg-gradient-to-r from-indigo-50 to-pink-50 py-16 scroll-mt-24" id="home">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-extrabold leading-tight">CVIP 2026 — International Conference on Computer Vision & Image Processing</h2>
              <p className="mt-4 text-lg text-slate-600">Join researchers, practitioners and students to discuss the latest advances in computer vision, imaging and related areas.</p>

              <div className="mt-6 flex gap-3 items-center">
                <a href="#cfp" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-md font-medium">Call for Papers</a>
                <a href="#register" className="inline-block px-5 py-3 border border-indigo-600 rounded-md text-indigo-600">Registration</a>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-xs text-slate-500">Conference Dates</div>
                  <div className="font-semibold">June 12-14, 2026</div>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="font-semibold">National Institute of Technology, Calicut</div>
                </div>
              </div>
            </div>

            <div className="order-first md:order-last">
              <div className="rounded-xl overflow-hidden shadow-lg bg-white">
                <img src="/conference-hero-placeholder.jpg" alt="Conference" className="w-full h-72 object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-24">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold">About CVIP 2026</h3>
              <p className="mt-4 text-slate-700">CVIP 2026 brings together leading researchers working on all aspects of computer vision and image processing — from foundational algorithms and learning methods to real-world applications in healthcare, agriculture, remote sensing and more.</p>

              <h4 className="mt-6 text-lg font-semibold">Topics of interest</h4>
              <ul className="mt-3 list-disc list-inside text-slate-700">
                <li>Deep learning for vision</li>
                <li>Medical and biomedical imaging</li>
                <li>Image restoration and enhancement</li>
                <li>Remote sensing and aerial imagery</li>
                <li>3D reconstruction and scene understanding</li>
              </ul>
            </div>

            <aside className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#cfp" className="hover:text-indigo-600">Call for Papers (PDF)</a></li>
                <li><a href="#dates" className="hover:text-indigo-600">Important Dates</a></li>
                <li><a href="#registration" className="hover:text-indigo-600">Registration</a></li>
                <li><a href="#contact" className="hover:text-indigo-600">Contact Organizers</a></li>
              </ul>
            </aside>
          </div>
        </section>

        {/* IMPORTANT DATES */}
        <section id="dates" className="bg-white py-12 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Important Dates</h3>
            <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {importantDates.map((d) => (
                <div key={d.label} className="p-4 bg-gray-50 rounded-lg border border-slate-100">
                  <div className="text-sm text-slate-500">{d.label}</div>
                  <div className="mt-2 font-medium">{d.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CALL FOR PAPERS */}
        <section id="cfp" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-24">
          <h3 className="text-2xl font-bold">Call for Papers</h3>
          <p className="mt-4 text-slate-700">We invite original contributions describing novel research results. Submissions should follow the conference formatting guidelines (PDF) and will be peer-reviewed.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Submission Guidelines</h4>
              <ul className="mt-3 list-disc list-inside text-slate-700 text-sm">
                <li>Regular papers: up to 8 pages (excluding references)</li>
                <li>Short papers: up to 4 pages</li>
                <li>Submit via the conference portal (link coming soon)</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Contact for submissions</h4>
              <p className="text-sm text-slate-700">For any queries about submissions, write to <a href="mailto:cfp@cvip2026.example">cfp@cvip2026.example</a>.</p>
            </div>
          </div>
        </section>

        {/* REGISTRATION */}
        <section id="registration" className="bg-indigo-50 py-12 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Registration</h3>
            <p className="mt-3 text-slate-700">Registration details, fees and student discounts will be available here. Early bird registration is encouraged.</p>

            <div id="register" className="mt-6 grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="font-semibold">Registration Fees</h4>
                <ul className="mt-3 text-sm text-slate-700">
                  <li>Regular (Academic): INR 8,000</li>
                  <li>Industry: INR 12,000</li>
                  <li>Student (with ID): INR 4,000</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-semibold">How to Register</h4>
                  <p className="mt-2 text-sm text-slate-700">Register online through the portal. Payment options will include card and bank transfer.</p>
                </div>
                <div className="mt-4">
                  <a className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md" href="#">Go to registration portal</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMMITTEE */}
        <section id="committee" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-24">
          <h3 className="text-2xl font-bold">Organizers & Committee</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {organizers.map((o) => (
              <div key={o.name} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center font-semibold">{o.name.split(" ")[1] ? o.name.split(" ")[1][0] : o.name[0]}</div>
                <div className="mt-3 font-semibold">{o.name}</div>
                <div className="text-sm text-slate-500">{o.role}</div>
              </div>
            ))}

            <div className="md:col-span-3 bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Program Committee (selected)</h4>
              <ul className="mt-3 text-sm text-slate-700 list-disc list-inside">
                {committee.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SPONSORS */}
        <section className="bg-white py-12 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Sponsors</h3>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
              <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center">Sponsor 1</div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center">Sponsor 2</div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center">Sponsor 3</div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center">Sponsor 4</div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-24">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="mt-3 text-slate-700">For enquiries about CVIP 2026, please get in touch with the local organizing committee.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">General Enquiries</h4>
              <p className="mt-2 text-sm">Email: <a href="mailto:info@cvip2026.example">info@cvip2026.example</a></p>
              <p className="mt-1 text-sm">Phone: +91 12345 67890</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Venue</h4>
              <p className="mt-2 text-sm">National Institute of Technology, Calicut — Address line here.</p>
              <a className="mt-3 inline-block text-sm underline" href="#">View map and directions</a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="font-bold">CVIP 2026</div>
              <div className="text-sm text-slate-300 mt-1">© 2026 CVIP Conference. All rights reserved.</div>
            </div>

            <div className="text-sm text-slate-300">Designed by the Local Organizers • <a href="#" className="underline">Privacy</a></div>
          </div>
        </footer>
      </main>
    </div>
  );
}
