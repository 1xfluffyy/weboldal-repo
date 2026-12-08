function vasarlas() {

    // Adatok beolvasása a weboldalról
    let italKod = document.getElementById("ital").value;
    let meret = document.getElementById("meret").value;
    let egyenleg = Number(document.getElementById("egyenleg").value);
    let ar = 0;
    let italNev = "";

    // Az ital alapárának meghatározása
    switch (italKod) {
        case "K1":
            italNev = "Espresso";
            ar = 450;
            break;

        case "K2":
            italNev = "Cappuccino";
            ar = 650;
            break;

        case "T1":
            italNev = "Zöld tea";
            ar = 400;
            break;

        default:
            document.getElementById("eredmeny").innerHTML =
                "Érvénytelen italkód!";
    }

    if (ar > 0) {

        // Méret alapján a felár meghatározása
        switch (meret) {
            case "S":
            case "kicsi":
                break;

            case "M":
            case "kozepes":
                ar += 150;
                break;

            case "L":
            case "nagy":
                ar += 300;
                break;

            default:
                console.log("Ismeretlen méret!");
        }

        // Fizetés ellenőrzése
        if (egyenleg >= ar) {
            egyenleg -= ar;

            document.getElementById("eredmeny").innerHTML =
                "Választott ital: " + italNev + "<br>" +
                "Fizetendő összeg: " + ar + " Ft<br>" +
                "Sikeres fizetés!<br>" +
                "Megmaradt egyenleg: " + egyenleg + " Ft";

            // Egyenleg frissítése
            document.getElementById("egyenleg").value = egyenleg;

        } else {
            document.getElementById("eredmeny").innerHTML =
                "Fizetendő összeg: " + ar + " Ft<br>" +
                "Nincs elég egyenleged!<br>" +
                "Hiányzó összeg: " + (ar - egyenleg) + " Ft";
        }
    }
}