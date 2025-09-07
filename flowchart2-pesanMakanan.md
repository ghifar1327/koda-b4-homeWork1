## Flowchart pesan makanan
```mermaid
flowchart TB
A([Start])
Z((End))
a[/menuUtama/]
b{input = 1}
c{input = 2}
d{input = 3}
e{input = 4}
a1[/Lihat Menu/]
b1[/keranjang/]
c1[/History/]
d1[/Exit/]

a2{pilih menu}
b2{pembayaran}
b2--menbayar-->c1
b2--tidak membayar-->a
A--->a--->b--false-->c--false-->d--false-->e
b--true-->a1
c--true-->b1
d--true-->c1-->d1
e--true-->d1--->Z
e--false-->a

a1--->a2--pesan-->b1--->b2
a2--tudak pesan-->a

```