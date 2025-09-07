# History
```mermaid
flowchart TB
A@{shape: lean-r ,label: 'history( )'}
decis1@{shape: diam, label: 'isiHistory[0] === undifined'}
B[/isi History masih kosong/]
C[/totalAll = O/]
D[/count = 0/]
decis2@{shape: diam , label: 'isiHistoty[count] !== undefined'}
E@{shape: rect, label: 'totalAll += isiHistori[count].subtotal'}
F[count++]
G[/totalAll/]
Z@{shape: lean-r, label: 'menuUtama()'}
A--->decis1--false-->C--->D--->decis2--true-->E-->F--->decis2--false-->G
decis1--true-->B--->Z
decis1--false-->G--->Z


```