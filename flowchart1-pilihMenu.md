## Flowchat pilih menu

```mermaid
flowchart TB

A@{shape: lean-r, label: 'isiKeranjang = [ ]'}

B[inputProduk]
C@{shape: rect, label: "menuDipilih = [{...datarMenu[inputPorduk]},{quantity: pcs},...{ subTotal : daftarMenu[inputPoduk].harga * pcs}]"}
c1{inputProduk <= 1 && inputProduk >=10}
D@{shape: diam, label: "isiKeranjang[count] !== undefined"}

E[/count = 0/]
F[/flag = false/]
G@{shape: diam, label: "isiKeranjang[0] !== undefined"}

H@{shape: diam, label : "menuDipilihi[0].menu === isiKerangjang[count].menu"}
I@{shape:lean-r ,label: "isiKeranjang[0].memu === menuDipilih[0]"}
J[flag = true]
K[count++]
L{flag === false}
N@{shape: rect, label: 'isiKeranjang =[...isikeranjang, ...menuDipilih]'}

M@{shape: rect, label: 'isikeranjang =[...isiKeranjang, ...menuDipilih]'}
O{mau berapa pcs}
P{mau tambah menu lagi?}
W@{shape: lean-r, label: menuUtama()}
Z@{shape: rect, label: "isiKeranjang = [ ]"}

A--->B--->c1--true-->C--->G--true-->E--->F--->D--true-->H--true-->I--->J--->K
H--false-->N
G--false-->N
K--->D
D--false-->N
c1--false-->B
N--->P--yes-->B
P--No-->Z--->W
```