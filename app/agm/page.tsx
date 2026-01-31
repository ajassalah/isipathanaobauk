import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';

export default function AGMPage() {
  const agendaItems = [
    { title: "President's Address", description: "Strategic review of the association's achievements and future roadmap." },
    { title: "Financial Audit Report", description: "Presentation of the audited financial statements for the current term." },
    { title: "Project Milestones", description: "In-depth review of infrastructure and educational initiatives completed." },
    { title: "Election of Office Bearers", description: "The democratic process of electing leaders for the 2024/2025 term." },
    { title: "Member Motions", description: "Open floor for member-submitted business and general discussions." }
  ];

  const keyDocuments = [
    { title: "Nomination Form", type: "PDF Pack", link: "/nomination-forms", icon: "🗳️" },
    { title: "Annual Report 2023", type: "Digital PDF", link: "/agm/reports", icon: "📊" },
    { title: "Meeting Minutes 2022", type: "Record", link: "/agm/minutes", icon: "📝" }
  ];

  return (
    <div className="bg-white">
      <PageHeader 
        title="AGM 2024/2025" 
        breadcrumbs={[{ label: 'AGM 2024/2025' }]} 
      />

      {/* Stats/Highlight Section */}
      <section className="relative -mt-16 z-10">
        <div className="container-custom">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-8 group">
                 <div className="w-20 h-20 bg-[var(--primary-blue)] rounded-3xl flex items-center justify-center text-3xl shadow-lg group-hover:rotate-12 transition-transform">📅</div>
                 <div className="text-center md:text-left">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Official Date</p>
                    <p className="text-3xl font-black text-[var(--primary-blue)]">To Be Announced</p>
                    <p className="text-sm font-bold text-gray-500 mt-2 italic">March - April 2026 Tentative</p>
                 </div>
              </div>
              <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-8 group">
                 <div className="w-20 h-20 bg-[var(--accent-gold)] rounded-3xl flex items-center justify-center text-3xl shadow-lg group-hover:-rotate-12 transition-transform">📍</div>
                 <div className="text-center md:text-left">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Assembly Venue</p>
                    <p className="text-3xl font-black text-[var(--primary-blue)] italic">College Main Hall</p>
                    <p className="text-sm font-bold text-gray-500 mt-2">Isipathana College, Colombo 05</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Main Content Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Agenda Side */}
            <div className="lg:col-span-7">
               <h2 className="text-4xl font-black text-[var(--primary-blue)] mb-2 uppercase tracking-tight">The Assembly Agenda</h2>
               <p className="text-gray-500 font-bold mb-12">The structured proceedings for the Annual General Meeting as per the OBA Constitution.</p>
               
               <div className="space-y-6">
                  {agendaItems.map((item, idx) => (
                    <div key={idx} className="bg-[var(--gray-50)] p-8 rounded-[2.5rem] border border-transparent hover:border-[var(--accent-gold)] hover:bg-white transition-all group flex gap-6 items-start">
                       <span className="text-5xl font-black text-[var(--gray-200)] group-hover:text-[var(--accent-gold)] transition-colors leading-none">{idx + 1}</span>
                       <div>
                          <h3 className="text-2xl font-black text-[var(--primary-blue)] mb-2 italic uppercase">{item.title}</h3>
                          <p className="text-gray-500 font-bold leading-relaxed">{item.description}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Nomination/Docs Side */}
            <div className="lg:col-span-5 space-y-8">
               
               {/* Nomination Banner */}
               <div className="bg-[var(--primary-blue)] p-12 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 border border-white/10"></div>
                  <h3 className="text-2xl font-black mb-4 uppercase text-[var(--accent-gold)]">Nominations are Open</h3>
                  <p className="text-gray-300 font-medium mb-8 leading-relaxed">
                    Qualified active members are invited to submit nominations for Executive Committee positions for the 2024/2025 term.
                  </p>
                  <Link href="/nomination-forms" className="block w-full py-5 bg-[var(--accent-gold)] text-[var(--primary-blue)] text-center font-black rounded-2xl hover:bg-white transition-all shadow-xl">
                    DOWNLOAD NOMINATION PACKET
                  </Link>
                  <p className="text-center text-[10px] uppercase font-black tracking-widest mt-6 opacity-40">Closing Date: TBA</p>
               </div>

               {/* Resource Hub */}
               <div className="p-10 bg-white rounded-[3rem] shadow-sm">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-8 border-b border-[var(--gray-100)] pb-4">Required Assembly Resources</h4>
                  <div className="space-y-6">
                     {keyDocuments.map((doc, idx) => (
                       <Link key={idx} href={doc.link} className="flex items-center justify-between group p-2 rounded-2xl hover:bg-[var(--gray-50)] transition-colors">
                          <div className="flex items-center gap-4">
                             <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{doc.icon}</span>
                             <div>
                                <p className="text-lg font-black text-[var(--primary-blue)]">{doc.title}</p>
                                <p className="text-xs font-bold text-gray-400 uppercase">{doc.type}</p>
                             </div>
                          </div>
                          <span className="text-[var(--accent-gold-dark)] font-black text-xl group-hover:translate-x-2 transition-transform">→</span>
                       </Link>
                     ))}
                  </div>
               </div>

            </div>

          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-[var(--gray-50)] border-t border-[var(--gray-200)] text-center">
         <div className="container-custom">
            <h2 className="text-3xl md:text-5xl font-black text-[var(--primary-blue)] mb-6 tracking-tighter italic uppercase">"Strive with Determination"</h2>
            <p className="text-gray-400 font-bold max-w-xl mx-auto mb-12">Building a future where every Pathanian contributes to the legacy of our great institution.</p>
            <div className="flex justify-center flex-wrap gap-4">
               <Link href="/membership" className="px-10 py-5 bg-[var(--primary-blue)] text-white font-black rounded-3xl hover:bg-[var(--primary-blue-dark)] transition-all shadow-xl">
                  RENEW MEMBERSHIP
               </Link>
               <Link href="/contact" className="px-10 py-5 bg-white text-[var(--primary-blue)] font-black rounded-3xl hover:bg-[var(--gray-50)] transition-all">
                  INQUIRY DESK
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
