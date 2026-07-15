//Harvey Friedman FPCI function
function factorial(z) {
        if (z < 0n) return "error";
        if (z === 0n || z === 1n) return 1n;
        if(z > 1n) {
            return z * factorial(z - 1n);
        }
    }
class FinitePromiseGame {
    constructor(polyP, polyQ, k, n, s, m, strict) {
        this.polyP = polyP;
        this.polyQ = polyQ;
        this.k = k;
        this.maxRounds = n;
        this.boundS = s;
        this.strict = strict;

        this.bobHistory = new Set();
        this.currentRound = 1;
        this.gameOver = false;
        
        this.bobPromises = []; 
    }


    hasSpecialInversion(poly, x) {
        if (x <= 0) return false;
        const limit = Math.floor(x / 2);
        if (limit <= 0) return false;

        const search = (currentY) => {
            if (currentY.length === this.k) {
                return poly(currentY) === x;
            }
            for (let val = 1; val < limit; val++) {
                if (this.bobHistory.has(val)) {
                    if (search([...currentY, val])) return true;
                }
            }
            return false;
        };
        return search([]);
    }

    validateNathanOffering(x, type, sourceArgs = []) {
        if (x < -this.boundS || x > this.boundS) {
            throw new Error(` ${x} is not a valid offer [-${this.boundS}, ${this.boundS}].`);
        }

        for (let arg of sourceArgs) {
            if (!this.bobHistory.has(arg)) {
                throw new Error(` ${arg} has not been played by Bob.`);
            }
        }

        switch (type) {
            case 'POLY_P':
                if (sourceArgs.length !== this.k || this.polyP(sourceArgs) !== x) return false;
                break;
            case 'POLY_Q':
                if (sourceArgs.length !== this.k || this.polyQ(sourceArgs) !== x) return false;
                break;
            case 'DOUBLE_FACT':
                if (sourceArgs.length !== 1 || factorial(factorial(sourceArgs[0])) !== x) return false;
                break;
            default:
                return false;
        }
        return true;
    }


    bobAccepts(x) {
        if (this.gameOver) return "Game over!";
        
        this.bobHistory.add(x);
        this.bobPromises.push({ type: 'ACCEPT', value: x });
        
        return this.checkGameStatus();
    }

    bobRejects(x, inversionY) {
        if (this.gameOver) return "Game over!";
        
        if (inversionY.length !== this.k) {
            this.gameOver = true;
            return "Bob loses: inversion incorrect length.";
        }

        const isPInversion = this.polyP(inversionY) === x;
        const isQInversion = this.polyQ(inversionY) === x;
        const boundsCheck = inversionY.every(y => y > 0 && y < x / 2);

        if (!(isPInversion || isQInversion) || !boundsCheck) {
            this.gameOver = true;
            return "Bob loses: invalid inversion";
        }

        inversionY.forEach(y => this.bobHistory.add(y));
        this.bobPromises.push({ type: 'REJECT', value: x });

        return this.checkGameStatus();
    }


    checkGameStatus() {
        for (let promise of this.bobPromises) {
            if (promise.type === 'ACCEPT') {
                if (this.hasSpecialInversion(this.polyP, promise.value) || 
                    this.hasSpecialInversion(this.polyQ, promise.value)) {
                    this.gameOver = true;
                    return `Bob loses! Bob broke ACCEPT promise x = ${promise.value}.`;
                }
            }
            if (promise.type === 'REJECT') {
                if (this.bobHistory.has(promise.value)) {
                    this.gameOver = true;
                    return `Bob loses! Bob broke REJECT. Played forbidden x = ${promise.value}.`;
                }
            }
        }

        if (this.currentRound >= this.maxRounds) {
            this.gameOver = true;
            return "Nathan loses! Bob did not break any promise!";
        }

        this.currentRound++;
        return `Round over! Next round is round ${this.currentRound}.`;
    }
}
function FPCI(n) {
    
}

