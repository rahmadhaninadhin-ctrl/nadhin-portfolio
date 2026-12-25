
const proyek = [
  {
    nomor: "01",
    nama: "SmartPhone Lab",
    kategori: "Web Development · Sistem Cerdas",
    deskripsi:
      "Website untuk mengolah data smartphone dan memperkirakan harga berdasarkan spesifikasi yang dimasukkan. Dibuat menggunakan Django dengan model prediksi dari Scikit-learn.",
    teknologi: ["Python", "Django", "Pandas", "NumPy", "Scikit-learn"],
    status: "Dalam Pengembangan",
    tautan: [
      {
        nama: "Lihat Demo",
        url: "https://nadhinrahmadhani.pythonanywhere.com",
      },
      {
        nama: "Lihat GitHub",
        url: "https://github.com/rahmadhaninadhin-ctrl/prediksi-harga-smartphone",
      },
    ],
  },
  {
    nomor: "02",
    nama: "NdanGas",
    kategori: "UI/UX Design · Proyek Kelompok",
    deskripsi:
      "Merancang tampilan dan prototipe aplikasi transportasi online NdanGas menggunakan Figma. Proses perancangan meliputi pembuatan wireframe, desain antarmuka, dan alur pemesanan aplikasi.",
    teknologi: ["Figma", "Wireframe", "UI/UX", "Prototipe"],
    status: "Dalam Penyempurnaan",
    tautan: [
      {
        nama: "Lihat Case Study",
        url: "https://ndan-gas.vercel.app",
      },
      {
        nama: "Lihat Prototype",
        url: "https://www.figma.com/proto/qttuZOiFPCAXXFi2JMIbfD/Prototype-NdanGas",
      },
    ],
  },
  {
    nomor: "03",
    nama: "CatatRapi",
    kategori: "Dokumentasi · Proyek Kelompok",
    deskripsi:
      "Menyusun manual book untuk aplikasi CatatRapi yang berisi penjelasan fitur dan panduan penggunaan aplikasi, mulai dari proses login hingga penggunaan fitur pengelolaan keuangan.",
    teknologi: ["Microsoft Word", "Canva", "Dokumentasi"],
    status: "Selesai",
    tautan: [
      {
        nama: "Lihat Manual Book",
        url: "https://drive.google.com/drive/folders/1rtyMC0PUj1NvwZp-7fz7fMaCbT_JzhK6?usp=sharing",
      },
    ],
  },
];

const keahlian = [
  {
    kategori: "Programming & Web Development",
    daftar: ["Python", "JavaScript", "HTML", "CSS", "Django", "Next.js"],
  },
  {
    kategori: "Design",
    daftar: ["Figma", "Canva"],
  },
  {
    kategori: "Development Tools",
    daftar: ["Visual Studio Code", "Git", "GitHub"],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">
          NADHIN<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">Tentang</a>
          <a href="#skills">Keahlian</a>
          <a href="#projects">Proyek</a>
          <a href="#contact">Kontak</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">PORTFOLIO · INFORMATION TECHNOLOGY</p>

          <h1>
            Halo, saya <span>Nadhin.</span>
            <br />
            Mahasiswa Teknologi Informasi.
          </h1>

          <p className="hero-description">
            Saya tertarik pada pengembangan web, pemrograman, dan desain
            antarmuka. Saat ini saya terus belajar dan mengembangkan
            kemampuan melalui berbagai proyek.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Lihat Proyek
            </a>
            <a href="#contact" className="button-secondary">
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="hero-note">
          <span>01 / 03</span>
          <p>Learning, building, and growing.</p>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>Tentang Saya</h2>
        </div>

        <div className="about-content">
          <p>
            Saya Nadhin Ayudya Rahmadhani, mahasiswa D3 Teknologi Informasi
            di Politeknik Negeri Madiun. Saya memiliki ketertarikan pada
            bidang teknologi, khususnya pengembangan website dan pemrograman.
          </p>

          <p>
            Melalui perkuliahan dan proyek yang dikerjakan, saya terus
            mempelajari berbagai teknologi serta mengembangkan kemampuan
            dalam membangun aplikasi dan membuat solusi digital.
          </p>

          <p>
            Saya terbuka untuk mendapatkan pengalaman baru, belajar dari
            lingkungan kerja, dan mengembangkan kemampuan melalui kesempatan
            magang.
          </p>
        </div>
      </section>

      <section className="skills section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">WHAT I CAN DO</p>
          <h2>Keahlian</h2>
          <p className="section-description">
            Beberapa teknologi dan tools yang pernah saya gunakan dalam
            proses belajar maupun pengerjaan proyek.
          </p>
        </div>

        <div className="skills-grid">
          {keahlian.map((item) => (
            <div className="skill-card" key={item.kategori}>
              <h3>{item.kategori}</h3>

              <div className="skill-tags">
                {item.daftar.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">MY RECENT WORK</p>
          <h2>Proyek Pilihan</h2>
          <p className="section-description">
            Beberapa proyek yang pernah saya kerjakan selama proses
            perkuliahan dan pengembangan kemampuan.
          </p>
        </div>

        <div className="project-list">
          {proyek.map((item) => (
            <article className="project-item" key={item.nomor}>
              <div className="project-number">{item.nomor}</div>

              <div className="project-content">
                <p className="project-category">{item.kategori}</p>
                <h3>{item.nama}</h3>
                <p className="project-description">{item.deskripsi}</p>

                <div className="project-tags">
                  {item.teknologi.map((teknologi) => (
                    <span className="project-tag" key={teknologi}>
                      {teknologi}
                    </span>
                  ))}
                </div>

                <div className="project-status">{item.status}</div>

                {item.tautan.length > 0 && (
                  <div className="project-links">
                    {item.tautan.map((link) => (
                      <a
                        href={link.url}
                        key={link.nama}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.nama} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Mari Terhubung!</h2>
        </div>

        <p className="contact-description">
          Saya terbuka untuk kesempatan magang, kolaborasi, maupun
          kesempatan belajar dan berkembang bersama.
        </p>

        <div className="contact-links">
          <a href="mailto:rahmadhaninadhin@gmail.com">
            Email ↗
          </a>

          <a
            href="https://github.com/rahmadhaninadhin-ctrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.instagram.com/stayny.nad?dmpr=aXhpMXc3azI0NXYz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ↗
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Nadhin Ayudya Rahmadhani.</p>
        <p>Designed & built with care.</p>
      </footer>
    </main>
  );
}
