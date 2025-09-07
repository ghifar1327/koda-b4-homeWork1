const redline = require("node:readline");
const rl = redline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function menu() {
  console.log("1. Beef Shawarma Roll                    = Rp 36.000");
  console.log("2. Chiken shawarma roll                  = Rp 30.500");
  console.log("3. 1 ekor ayama nasi mandhi ( 4 orang )  = Rp 149.000");
  console.log("4. 1/2 ekor ayam nasi mandhi ( 2 orang ) = Rp 77.000");
  console.log("5. 1/4 ekor ayam nasi mandhi ( 1 orang ) = Rp 37.000");
  console.log("6. 1 ekor ayam nasi kasbah ( 4 orang )   = Rp 149.000");
  console.log("7. 1/2 ekor ayam nasi kasbah ( 2 orang ) = Rp 77.000");
  console.log("8. 1/4 ekor ayam nasi kasbah ( 1 orang ) = Rp 37.000");
  console.log("9. Garlic mayo large                     = Rp 24.000");
  console.log("10. Garlic mayo small                    = Rp 6000");
  pilihMenu();
}

let daftarMenu = [
  { menu: "Beef Shawarma Roll", harga: 36000 },
  { menu: "Chiken sawarma roll", harga: 30500 },
  { menu: "1 ekor ayama nasi mandhi ( 4 orang )", harga: 149000 },
  { menu: "1/2 ekor ayam nasi mandhi ( 2 orang )", harga: 77000 },
  { menu: "1/4 ekor ayam nasi mandhi ( 1 orang )", harga: 53000 },
  { menu: "1 ekor ayam nasi kasbah ( 4 orang )", harga: 143000 },
  { menu: "1/2 ekor ayam nasi kasbah ( 2 orang )", harga: 75000 },
  { menu: "1/4 ekor ayam nasi kasbah ( 1 orang )", harga: 52000 },
  { menu: "Garlic mayo large", harga: 24500 },
  { menu: "Garlic mayo small", harga: 6500 },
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
  rl.question("\nSilahkan pilih menu: ", 
    (inputProduk) => {
    inputProduk = parseInt(inputProduk) -1;
    console.log(
      `${daftarMenu[inputProduk].menu} ${daftarMenu[inputProduk].harga}`
    );
    if (inputProduk >= 0 && inputProduk <= inputProduk) {
      rl.question("\nMau berapa Pcs? ", (pcs) => {

        let menuDipilih = [
          {
            ...daftarMenu[inputProduk],
            ...{ quantity: pcs },
            ...{ subTotal: daftarMenu[inputProduk].harga * pcs },
          },
        ];
        if (isiKeranjang[0] !== undefined) {
          let count = 0;
          let flag = false;
          while (isiKeranjang[count] !== undefined) {
            if (menuDipilih[0].menu === isiKeranjang[count].menu) {
              isiKeranjang[count] = menuDipilih[0];
              flag = true;
            }
            count++;
          }
          if (flag === false) {
            isiKeranjang = [...isiKeranjang, ...menuDipilih];
          }
        } else {
          isiKeranjang = [...isiKeranjang, ...menuDipilih];
        }
        console.log("\n *menu berhasil ditambah kedalam keranjang* \n");
        rl.question("\n Mau tambah menu lagi (Y: yes / N: no)? ", (input) => {
          switch (input) {
            case "Y":
            case "y":
              console.clear();
              menu();
              pilihMenu();
              break;
            case "N":
            case "n":
              console.clear();
              menuUtama();
              break;
            default:
              rl.question("*input tidak sesuai", (input) => {
                pilihMenu();
                console.clear();
              });
              break;
          }
        });
      });
    } else {
      rl.question("\n *input tidak sesuai*\n", (input) => {
        console.clear()
        pilihMenu();
      });
    }
  });
}

let keranjang = () => {
  console.log("\n--- Daftar Keranjang ---\n");
  if (isiKeranjang[0] === undefined) {
    rl.question("\n Keranjang masih kosong \n", (input) => {
      console.clear();
      menuUtama();
    });
  } else {
    let count = 0;
    let totalAll = 0;
    while (isiKeranjang[count] !== undefined) {
      totalAll += isiKeranjang[count].subTotal;
      console.log(
        `${count + 1}. ${isiKeranjang[count].menu}, Harga: ${
          isiKeranjang[count].harga
        }, Jumlah: ${isiKeranjang[count].quantity}, Subtotal: ${
          isiKeranjang[count].subTotal
        }`
      );
      count++;
    }
    console.log(`\n------------------------ \n`);
    console.log(`Total pesanan: ${totalAll}`);
    rl.question(
      "\nApakah anda ingin melakuakan pemepesanan( Y: yes / N: no )",
      (input) => {
        switch (input) {
          case "Y":
          case "y":
            isiHistory = [...isiHistory, ...isiKeranjang];
            rl.question(
              "\nHore!..  Pesanan berhasil\n \nTekan Enter unkuk keluar\n ",
              () => {
                console.clear();
                menuUtama();
              }
            );
            break;
          case "N":
          case "n":
            menuUtama();
            break;
          default:
            rl.question(
              "Input tudak sesuai tekan Enter untuk menginput ulang ",
              () => {
                console.clear();
                keranjang();
              }
            );
            break;
        }
      }
    );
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
    let totalAll= 0
    let count = 0;
    while (isiHistory[count] !== undefined) {
      totalAll += isiHistory[count].subTotal;
      console.table(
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
