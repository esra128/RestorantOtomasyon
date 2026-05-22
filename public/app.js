async function personeller(){

const veri=
await fetch("/personeller")

const sonuc=
await veri.json()

let html=""

sonuc.forEach(x=>{

html += `

<div class="kart">

<h2>${x.Ad}</h2>

<p>
Görev:
${x.Gorev}
</p>

<p>
Kullanıcı:
${x.Kullanici}
</p>

<button onclick="personelSil(${x.ID})">

Sil

</button>

</div>

`

})

document.getElementById(
"sonuc"
).innerHTML=html

}



async function personelSil(id){

await fetch(
"/personel-sil/"+id,
{
method:"DELETE"
}
)

personeller()

}



async function rezervasyonlar(){

const veri=
await fetch(
"/rezervasyonlar"
)

const sonuc=
await veri.json()

let html=""

sonuc.forEach(x=>{

html+=`

<div class="kart">

<h2>
${x.MusteriAdi}
</h2>

<p>
Masa:
${x.MasaNo}
</p>

<p>
${x.Tarih}
</p>

</div>

`

})

document.getElementById(
"sonuc"
).innerHTML=html

}