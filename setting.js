const chalk = require("chalk")
const fs = require("fs")

  global.ownerNumber = "6285319139879@s.whatsapp.net"
   global.kontakOwner = "6285319139879"
  global.botName = "ReyMa MD"
  global.ownerName = "UdinzzzzMan"
  global.foother = "By Udinzzzzman © 2023"
  global.judulGroup = "Udinzzzzman ofc"
  global.linkGroup = "Linknya"
  

 global.dana = "085319139879"
 global.ovo = "085319139879"
 global.gopay = "085319139879"
 global.saweria = "https://saweria.co/Ramaa1"
 
 global.packname = "Udin ©"
 global.author = "Botzz"
global.uangUser = "30000" // Setiap user mempunyai saldo Rp30.000 (saldo virtual bukan asli)
//TIDAK WAJIB DI GANTI 
  global.logoMenu = "./media/thumbnail.jpg"
  global.qrisNya = "./media/qris.jpg"
  
  
  
  
  
  const textSewa = `*SEWA BOT WHATSAPP MULAI HARI INI!*

Ingin aktivitas jualan lebih mudah? Atau ingin grup WhatsApp lebih rapi dan aman dari spam?
Sewa bot WhatsApp kami, cocok untuk penjual, komunitas, dan admin grup!

Harga Sewa:

Per Hari: Rp1.000

Per Minggu: Rp5.000

Per Bulan: Rp20.000


Keunggulan Bot WhatsApp Kami:

- Otomatis balas pesan pelanggan
- Bisa menampilkan list anda didalam group 
- Support berbagai format & perintah custom
- Fitur keamanan grup
- Auto hapus link group WhatsApp 
- Sambut member baru
- Online 24 jam non-stop

Minat sewa? Langsung hubungi admin sekarang juga!
Bot kami siap membantu bisnis & komunitas Anda jadi lebih praktis dan aman`

  
  
  
  
  
  //==================TIDAK PERLU DI EDIT=========================
let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(chalk.redBright(`Update'${__filename}'`))
	delete require.cache[file]
	require(file)
})
module.exports = { textSewa }a }