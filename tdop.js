let input = "1 +  2 *  3"

tokens = input.split("").filter((v, index, arr) => {
    if (v == ' ' || v == '\t' || v == '\n' || v == '\r') { return false }
    return true
}).reverse();

z = []
for (const e of tokens) {
    if (isDigit(e)) { z.push({ kind: "int", literal: e }) }
    if (e == "+") { z.push({ kind: "plus", literal: e }) }
    if (e == "*") { z.push({ kind: "asterisk", literal: e }) }
}

console.log(z)
function parseExpr(precedence) {
    curToken = eatToken()
    peekToken = peekToken()
}

function parsePrefixExpr(precedence) {

}

function parseInfixExpr(precedence, left) {

}

function eatToken(tokens) {
    return tokens.pop()
}

function peekToken(tokens) {
    return tokens.at(-1)
}

function isDigit(char) {
    const code = char.charCodeAt(0);
    return code >= 48 && code <= 57;
}
