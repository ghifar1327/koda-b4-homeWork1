const redline = require("node:readline");
const rl = redline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function menu() {
  console.log("1. Beef Shawarma Roll                    = Rp 36.000");
  console.log("2. Chiken shawarma roll                  = Rp 30.500");
  console.log("3. 1 ekor ayama nasi mandhi ( 4 orang )  = Rp 143.000");
  console.log("4. 1/2 ekor ayam nasi mandhi ( 2 orang ) = Rp 77.000");
  console.log("5. 1/4 ekor ayam nasi mandhi ( 1 orang ) = Rp 37.000");
  console.log("6. 1 ekor ayam nasi kasbah ( 4 orang )   = Rp 143.000");
  console.log("7. 1/2 ekor ayam nasi kasbah ( 2 orang ) = Rp 75.000");
  console.log("8. 1/4 ekor ayam nasi kasbah ( 1 orang ) = Rp 37.000");
  console.log("9. Garlic mayo large                     = Rp 24.000");
  console.log("10. Garlic mayo small                    = Rp 6000");
  pilihMenu();
}

let daftarMenu = [
  { menu: "Beef Shawarma Roll", harga: 36000 },
  { menu: "Chiken sawarma roll", harga: 30500 },
  { menu: "1 ekor ayama nasi mandhi ( 4 orang )", harga: 143000 },
  { menu: "1/2 ekor ayam nasi mandhi ( 2 orang )", harga: 77000 },
  { menu: "1/4 ekor ayam nasi mandhi ( 1 orang )", harga: 37000 },
  { menu: "1 ekor ayam nasi kasbah ( 4 orang )", harga: 143000 },
  { menu: "1/2 ekor ayam nasi kasbah ( 2 orang )", harga: 75000 },
  { menu: "1/4 ekor ayam nasi kasbah ( 1 orang )", harga: 37000 },
  { menu: "Garlic mayo large", harga: 24000 },
  { menu: "Garlic mayo small", harga: 6000 },
];

function menuUtama() {
  console.log("Selamat datang di Emado's, Silahkan pilih menu: ");
  console.log("1. Lihat Menu");
  console.log("2. Lihat Keranjang");
  console.log("3. Lihat History");
  console.log("4. EXIT");
  rl.question("Masukan Angka yang ingin dipilih: ", (input) => {
    input = parseInt(input);
    switch (input) {
      case 1:
        menu();
        break;
      case 2:
        console.clear();
        keranjang();
        break;
      case 3:
        history();
        break;
      case 4:
        console.log("Datang kembali");
        rl.close();
        break;
      default:
        rl.question(
          "*Input tudak sesuai tekan Enter untuk menginput ulang ",
          () => {
            console.clear();
            menuUtama();
          }
        );
    }
  });
}
let isiKeranjang = [];
let isiHistory = [];
function pilihMenu() {
  rl.question("\nSilahkan pilih menu: ", (inputProdukRaw) => {
    const inputProdukNum = parseInt(inputProdukRaw);
    const inputProduk = isNaN(inputProdukNum) ? -1 : inputProdukNum - 1;

    if (inputProduk < 0 || inputProduk >= daftarMenu.length) {
      console.log("\n*Input tidak sesuai. Tekan Enter untuk mengulangi.*");
      return rl.question("", () => {
        console.clear();
        menu()
        pilihMenu();
      });
    }

    console.log(`${daftarMenu[inputProduk].menu} = Rp ${daftarMenu[inputProduk].harga}`);

    rl.question("\nMau berapa Pcs? ", (pcsRaw) => {
      // menu()
      const pcs = parseInt(pcsRaw);
      if (isNaN(pcs) || pcs <= 0) {
        console.log("\n*Jumlah tidak valid. Tekan Enter untuk mengulangi.*");
        return rl.question("", () => {
          console.clear();
          pilihMenu();
        });
      }

      const menuObj = {
        menu: daftarMenu[inputProduk].menu,
        harga: daftarMenu[inputProduk].harga,
        quantity: pcs,
        subTotal: daftarMenu[inputProduk].harga * pcs,
      };

      if (isiKeranjang.length === 0) {
        isiKeranjang[0] = menuObj;
      } else {
        let found = false;
        let j = 0;
        while (j < isiKeranjang.length) {
          if (isiKeranjang[j].menu === menuObj.menu) {
            isiKeranjang[j].quantity = isiKeranjang[j].quantity + menuObj.quantity;
            isiKeranjang[j].subTotal = isiKeranjang[j].harga * isiKeranjang[j].quantity;
            found = true;
            break;
          }
          j++;
        }
        if (!found) {
          isiKeranjang[isiKeranjang.length] = menuObj;
        }
      }

      console.log("\n*Menu berhasil ditambah ke dalam keranjang*\n");

      rl.question("\nMau tambah menu lagi (Y: yes / N: no)? ", (jawab) => {
        if (jawab === "y" || jawab === "Y") {
          console.clear();
          menu()
        } else if (jawab === "n" || jawab === "N") {
          console.clear();
          menuUtama();
        } else {
          console.log("\n*Input tidak sesuai, ulang pilihan menu.*");
          pilihMenu();
        }
      });
    });
  });
}

let keranjang = () => {
  console.log("\n--- Daftar Keranjang ---\n");
  if (isiKeranjang.length === 0) {
    rl.question(
      "\n Keranjang masih kosong \nTekan Enter untuk kembali...",
      () => {
        console.clear();
        menuUtama();
      }
    );
  } else {
let totalAll = 0;
let i = 0;
while (i < isiKeranjang.length) {
  totalAll += isiKeranjang[i].subTotal;
  console.log(
    `${i + 1}. ${isiKeranjang[i].menu}, Harga: ${isiKeranjang[i].harga}, Jumlah: ${isiKeranjang[i].quantity}, Subtotal: ${isiKeranjang[i].subTotal}`
  );
  i++;
}


    console.log(`\n------------------------`);
    console.log(`Total pesanan: ${totalAll}`);
    console.log(`Pilihan: (Y = pesan, N = batal, H = hapus item)`);

    rl.question("\nMasukan pilihan: ", (input) => {
      switch (input) {
        case "y":
        case "Y":
        isiHistory = [...isiHistory, ...isiKeranjang];
          isiKeranjang = [];
          rl.question(
            "\nHore!.. Pesanan berhasil\nTekan Enter untuk kembali...",
            () => {
              console.clear();
              menuUtama();
            }
          );
          break;

        case "n":
        case "N":
          console.clear();
          menuUtama();
          break;

        case "h":
        case "H":
          rl.question("\nMasukan nomor item yang ingin dihapus: ", (no) => {
            no = parseInt(no) - 1;
            if (no >= 0 && no < isiKeranjang.length) {
              console.log(
                `\n*${isiKeranjang[no].menu} berhasil dihapus dari keranjang*`
              );
              let newKeranjang = [];
              for (let i = 0; i < isiKeranjang.length; i++) {
                if (i !== no) {
                  newKeranjang = [...newKeranjang, isiKeranjang[i]];
                }
              }
              isiKeranjang = newKeranjang;
            } else {
              console.log("\n*Nomor tidak valid*");
            }
            setTimeout(() => {
              console.clear();
              keranjang();
            }, 1000);
          });
          break;

        default:
          rl.question("Input tidak sesuai, tekan Enter untuk ulang...", () => {
            console.clear();
            keranjang();
          });
          break;
      }
    });
  }
};

const history = () => {
  console.log(" --- History Pemesanan --- \n");
  if (isiHistory[0] === undefined) {
    rl.question("\n *History Pemesanan masih kosong*\n", (input) => {
      console.clear();
      menuUtama();
    });
  } else {
    let totalAll = 0;
    let count = 0;
    while (isiHistory[count] !== undefined) {
      totalAll += isiHistory[count].subTotal;
      console.log(
        ` ${count + 1}. ${isiHistory[count].menu}, Harga: ${
          isiHistory[count].harga
        }, Jumlah: ${isiHistory[count].quantity}, Subtotal: ${
          isiHistory[count].subTotal
        }`
      );
      count++;
    }
    console.log(`\n Total pesanan: ${totalAll}`);
    console.log(`\n--------------------------\n \ntekan Enter untuk keluar`);

    rl.question(" ", () => {
      console.clear();
      menuUtama();
    });
  }
};

menuUtama();
