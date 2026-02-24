const operators = {
    "+": "plus",
    "-": "minus",
    "*": "asterisk",
    "/": "slash",
    "(": "lparen",
    ")": "rparen"
};

curToken = {}
peekToken = {}

const input = "1 + 2 * 3";
const tokens = (input.match(/\d+|[+*-/()]/g) || []).reverse().map(e =>
    /^\d+$/.test(e) ? { kind: "int", literal: e } :
        { kind: operators[e], literal: e }
);

{
    val = parseExpr(0)
    console.log("input:", input)
    console.log("final:", val)
}

function parseExpr(precedence) {
    advanceToken()
    left = parsePrefixExpr()
    while (tokens.length >= 1 && precedence < getPrecedence(peekToken)) {
        advanceToken()
        left = parseInfixExpr(left)
    }
    return left
}

function parsePrefixExpr() {
    switch (curToken.kind) {
        case "int":
            return parseInt(curToken.literal)
        case "minus":
            right = parseExpr(10) // prefix precedence
            right = -right
            return right
        case "lparen":
            expr = parseExpr(0)  // lowest precedence
            if (peekToken.kind != "rparen") {
                console.log("bad expr")
                process.exit(1)
            }
            advanceToken()          // eat rparen
            return expr
        default:
            break
    }
    // panic
}

function parseInfixExpr(left) {
    val = 0
    prec = getPrecedence(curToken)
    console.log(`cur:${curToken.literal}, peek:${peekToken.literal}, left:${left}, prec:${prec}`);

    switch (curToken.kind) {
        case "plus":
            right = parseExpr(prec)
            val = left + right
            break;
        case "asterisk":
            right = parseExpr(prec)
            val = left * right
            break;
        default:
            break;
    }
    return val
}




function advanceToken() {
    curToken = tokens.pop()
    peekToken = tokens.at(-1)
}

function getPrecedence(token) {
    if (token.kind == "plus" || token.kind == "minus") { return 2 }
    if (token.kind == "asterisk" || token.kind == "slash") { return 3 }

    return 0 // lowest
}
