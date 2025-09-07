# Flowchart keranjang
```mermaid
flowchart TB
a[/keranjang/]
A[/count  = 0/]
B[/totalAll = 0/]
decis1@{shape: diam, label: 'isiKeranjang[count] !== undefinded'}
C@{shape : rect, label: 'totalAll +=isiKerajang[count].subTotal'}
D[count++]
decis2@{shape: diam, label: 'Apakah anda ingin melakukan pesanan( Y: yes / No: no)?'}
F@{shape: rect, label: 'isiHistory = [...isiHistory], ...isiKeranjang'}
G@{shape: lean-r, label: 'menuUtama( )'}


decis3@{shape: diam, label: 'isiKeranjang[0] === undefined'}
H[/keranjang masih kosong/]
I[totalAll]
A--->B--->decis1--true-->C--->D-->decis1
decis1--false-->decis2
decis2--yes-->F--->I--->G
decis2--no-->G
a--->decis3--true-->H--->G
decis3--false-->A
```