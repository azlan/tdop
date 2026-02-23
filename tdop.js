const operators = {
    "+": "plus",
    "*": "asterisk",
    "(": "lparen",
    ")": "rparen"
};

const input = "1 * 2 + 3";
const tokens = (input.match(/\d+|[+*()]/g) || []).reverse().map(e =>
    /^\d+$/.test(e) ? { kind: "int", literal: e } :
        { kind: operators[e], literal: e }
);

curToken = {}
peekToken = {}

nextToken()
val = parseExpr(0)
console.log("final:", val)

function parseExpr(precedence) {
    console.log("expr: curToken", curToken)
    left = parsePrefixExpr()
    console.log("expr: prefix", left, typeof (left))

    while (tokens.length >= 1 && precedence < getPrecedence(peekToken)) {
        console.log("expr: left val:", left, "prec", precedence, getPrecedence(peekToken))
        nextToken()
        left = parseInfixExpr(left)
    }
    return left
}

function parsePrefixExpr() {
    switch (curToken.kind) {
        case "int":
            return parseInt(curToken.literal)
        case "minus":
            nextToken()
            right = parseExpr(10) // high precedence
            right = -right
            return right
        default:
            break
    }
    // panic
}

function parseInfixExpr(left) {
    val = 0
    tok = curToken
    nextToken()
    // console.log("  infix: tok.kind", tok.kind);

    switch (tok.kind) {
        case "plus":
            console.log("  infix: plus left", left)
            right = parseExpr(getPrecedence(tok))
            console.log("  infix: plus right", right)
            val = left + right
            console.log("  infix: sum", val)
            break;
        case "asterisk":
            right = parseExpr(getPrecedence(tok))
            val = left * right
            break;
        default:
            break;
    }
    return val

}

function nextToken() {
    curToken = tokens.pop()
    peekToken = tokens.at(-1)
}

function getPrecedence(token) {
    if (token.kind == "plus" || token.kind == "minus") { return 2 }
    if (token.kind == "asterisk" || token.kind == "slash") { return 3 }

    return 0 // lowest
}
