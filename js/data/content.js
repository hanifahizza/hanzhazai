const L = (id, en) => ({ id, en });
const DATA = {
 cv:"assets/documents/CV_Nur_Hanifah_Izzati.pdf", photo:"assets/images/profile/profil.jpeg",
 marquee:"Web Developer . Visual & Content Designer . Data & Reporting . Information Systems .",
 education:[
  {institution:"Universitas Negeri Surabaya",logo:"assets/images/education/unesa.png",program:L("Pendidikan Teknologi Informasi","Information Technology Education"),degree:L("Sarjana / S1","Bachelor's Degree / S1"),period:L("2024 – sekarang","2024 – present")}
 ],
 languages:[
  {flag:"assets/images/flags/idn.jpg",name:L("Bahasa Indonesia","Indonesian"),level:L("Penutur Asli","Native"),progress:null},
  {flag:"assets/images/flags/eng.jpg",name:"English",level:L("Menengah Atas","Upper Intermediate"),progress:null},
  {flag:"assets/images/flags/kor.jpg",name:L("한국어 (Korean)","한국어 (Korean)"),level:L("Menengah","Intermediate"),progress:null},
  {flag:"assets/images/flags/ch.jpg",name:L("中文 (Chinese/Mandarin)","中文 (Chinese/Mandarin)"),level:L("Pemula","Beginner"),progress:null}
 ],
 gallery:Array.from({length:8},(_,i)=>`assets/images/galeri${i+1}.jpg`),
 experience:[
  ["Badan Pengawasan Keuangan dan Pembangunan (BPKP)","IT Intern — Web App Approval Draft Laporan · 2026",[L("Mendukung pengembangan aplikasi web untuk digitalisasi pengajuan dan persetujuan dokumen.","Supported a web app that digitizes document submission and approval."),L("Membantu perancangan antarmuka aplikasi.","Helped design the application interface."),L("Menguji fungsionalitas dan memeriksa kesesuaian data.","Tested functionality and checked data consistency."),L("Mengidentifikasi kesalahan dan mendokumentasikan hasil pengujian.","Identified bugs and documented test results."),L("Berkolaborasi dalam pengembangan dan evaluasi sistem.","Collaborated on system development and evaluation.")]],
  ["PT Adi Pratama Metal Industri","Web Developer · 2026",[L("Mengembangkan website perusahaan dengan HTML, CSS, JavaScript, dan konsep OOP.","Built the company website with HTML, CSS, JavaScript, and OOP."),L("Mengoptimalkan performa dan responsivitas.","Optimized performance and responsiveness."),L("Mengelola Google Search Console dan SEO teknis.","Managed Google Search Console and technical SEO."),L("Melakukan deployment, konfigurasi domain, dan SSL.","Handled deployment, domain setup, and SSL.")]]],
 skills:[["code",L("Keahlian Teknis","Technical Skills"),["HTML","CSS","JavaScript","Microsoft Word","Microsoft Excel","Microsoft PowerPoint","Unity","MySQL"]],
  ["palette",L("Desain & Kreatif","Design & Creative"),["Canva",L("Desain Grafis","Graphic Design"),L("Desain Konten Visual","Visual Content Design"),L("Desain Tata Letak Website","Website Layout Design")]],
  ["users",L("Keahlian Profesional","Professional Skills"),[L("Pengelolaan Data","Data Management"),L("Analisis Data","Data Analysis"),L("Administrasi","Administration"),L("Dokumentasi","Documentation"),L("Pemecahan Masalah","Problem Solving"),L("Komunikasi","Communication"),L("Kolaborasi Tim","Team Collaboration"),L("Ketelitian","Attention to Detail")]]],
 awards:[["Samsung Solve for Tomorrow Indonesia",L("Semifinalis Top 40 dari 309 peserta","Top 40 Semifinalist of 309 participants")],["ITS Futuristic Idea",L("Finalis 2022","Finalist 2022")],["Citizen Journalism Essay",L("Juara Harapan II 2023","2nd Runner-up 2023")]],
 certificates:[{title:"AWS Cloud Practitioner Essentials",by:"AWS Skill Builder",year:2026,image:"assets/images/certificates/aws-cloud-practitioner-essentials.jpg"},{title:L("Pelatihan Menulis Esai Ilmiah","Scientific Essay Writing Training"),by:"Science Hunter Indonesia (SHI)",year:2022,image:"assets/images/certificates/scientific-essay-writing-training.jpg"}]
};
