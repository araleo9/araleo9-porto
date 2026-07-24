const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    /* Ditambahkan relative, z-index (z-50) agar berada di lapisan teratas, 
       serta padding vertikal (py-8) agar memberikan jarak dari komponen atasnya */
    <footer className="relative z-50 w-full py-8 mt-10">
      <center>
        {/* Border diubah warnanya menggunakan opacity putih tipis agar menyala lembut di background gelap */}
        <hr className="my-3 border-white/10 sm:mx-auto lg:my-6 text-center w-[90%]" />
        
        {/* Warna teks diganti dari text-gray-500 menjadi text-gray-400/80 agar lebih terang dan terbaca */}
        <span className="block text-sm text-gray-400/80 text-center tracking-wide">
          © {currentYear}{" "}
          {/* Warna link diubah ke emerald/mint cerah agar selaras dengan tema hijau kamu */}
          <a href="https://araleo9.vercel.app/" className="text-emerald-400 hover:text-teal-300 hover:underline font-medium transition-colors">
            Laura™
          </a>
          . All Rights Reserved.
        </span>
      </center>
    </footer>
  );
};

export default Footer;