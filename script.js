

function giaiptbac2(a,b,c){
    var a, b, c;
    if (a == 0) {
        if (b == 0) {
            if (c == 0) {
                console.log("Phuong trinh co vo so nghiem");
            }
            else {
                console.log("Phuong trinh vo nghiem");
            }
        }
    }
    else {
        if (Math.pow(b, 2) - 4 * a * c >= 0) {
            if (Math.pow(b, 2) - 4 * a * c == 0) {
                var x = -b / (2 * a);
            return console.log("Phuong trinh co nghiem kep: " + x);
            }
        }
        else {
            var x1 = (-b + Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
            var x2 = (-b - Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
            console.log("Phuong trinh co 2 nghiem phan biet: " + x1 + " va " + x2);
        }
        else {
            console.log("Phuong trinh vo nghiem");
        }
    }
}