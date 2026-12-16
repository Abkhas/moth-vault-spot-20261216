// Plate epithets — the curator's hand names every one of the 648 plates.
const A = ['Widow','Comet','Emperor','Ghost','Velvet','Cinder','Harvest','Amber','Sable','Ivory','Copper','Juniper','Opal','Raven','Saffron','Umbra','Vesper','Willow','Yarrow','Zephyr','Alder','Briar','Cobalt','Dusk'];
const B = ['Lacewing','Moonmoth','Deathshead','Silkmoth','Atlas','Luna','Io','Polyphemus','Cecropia','Promethea','Hummingbird','Clearwing','Tiger','Ermine','Peppered','Garden','Poplar','Puss','Buff','Drinker','Oak','Eggar','Emperor','Hawk'];
export const plateName = (plate) => `The ${A[(plate * 7) % 24]} ${B[(plate * 11 + 3) % 24]}`;
