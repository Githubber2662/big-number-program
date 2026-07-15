function factorial(n) {
    if(n < 0n) {
        return "error";
    }
    if(n === 0n || n === 1n) {
        return 1n;
    }
    if(n > 1n) {
        return factorial(n - 1n) * n;
    }
}
class BigArray {
    constructor() {
        this.data = Object.create(null); // No prototype overhead
        this.length = 0n; // Use BigInt for tracking size
    }
    push(value) {
        this.data[this.length.toString()] = value;
        this.length = this.length + 1n;
    }
    get(index) {
        return this.data[index.toString()];
    }
    pop() {
        this.data[(this.length - 1n).toString()] = null;
        this.length = this.length - 1n;
        
    }
    remove(index) {
        var i = index;
        if(0n <= index && index < this.length) {
            for(i = index; i < this.length - 1n; i = i + 1n) {
                this.data[i.toString()] = this.data[(i + 1n).toString()];
                this.data[(i + 1n).toString()] = null;
             }
        }
    }
}
function poly(x) {
    var i = 1n;
    var y = x["0n"]
    for(i = 1n; i < x.length; i = i + 1n) {
        y = y + x[i.toString()];
    }
    return y;
}
function isInv(P, x) {
    var i = 0n;
    for(i = 0n; i < P.length; i = i + 1n) {
        if(P[i.toString()] < 0n || (P[i.toString()] % 2n == 0n ? P[i.toString()] >= x / 2n : P[i.toString()] > x / 2n)) {
            return false;
        }
    }
    var q = poly(P);
    if(q === x) {
        return true;
    else {
        return false;
    }
}
function G(P, Q, n, s) {
    var i = 0n;
    var Wojtek = new BigArray();
    for(i = 0n; i < n; i = i + 1n) {
        
    }
}
