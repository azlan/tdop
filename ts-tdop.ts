type OperatorSymbol = "+" | "-" | "*" | "/" | "(" | ")";

type TokenKind =
    | "int"
    | "plus"
    | "minus"
    | "asterisk"
    | "slash"
    | "lparen"
    | "rparen";

interface IntToken {
    kind: "int";
    literal: string;
}

interface OpToken {
    kind: Exclude<TokenKind, "int">;
    literal: OperatorSymbol;
}

type Token = IntToken | OpToken;

const operators: Record<OperatorSymbol, OpToken["kind"]> = {
    "+": "plus",
    "-": "minus",
    "*": "asterisk",
    "/": "slash",
    "(": "lparen",
    ")": "rparen"
};

const input: string = "-(2 + 1) * -3";

const tokens: Token[] = (
    input.match(/\d+|[+*-/()]/g) ?? []
)
    .reverse()
    .map<Token>((e) =>
        /^\d+$/.test(e)
            ? { kind: "int", literal: e }
            : { kind: operators[e as OperatorSymbol], literal: e as OperatorSymbol }
    );

let curToken: Token | undefined;
let peekToken: Token | undefined;

const val = parseExpr(0);

console.log("input:", input);
console.log("final:", val);

function parseExpr(precedence: number): number {
    nextToken();

    if (!curToken) throw new Error("Unexpected end of input");

    let left: number = parsePrefixExpr();

    while (
        tokens.length >= 1 &&
        peekToken &&
        precedence < getPrecedence(peekToken)
    ) {
        nextToken();
        left = parseInfixExpr(left);
    }

    return left;
}

function parsePrefixExpr(): number {
    if (!curToken) throw new Error("Missing token");

    switch (curToken.kind) {
        case "int":
            return Number(curToken.literal);

        case "minus": {
            const right = parseExpr(10);
            return -right;
        }

        case "lparen": {
            const expr = parseExpr(0);

            if (!peekToken || peekToken.kind !== "rparen") {
                throw new Error("Missing closing parenthesis");
            }

            nextToken(); // consume rparen
            return expr;
        }

        default:
            throw new Error(`Unexpected prefix token: ${curToken.kind}`);
    }
}

function parseInfixExpr(left: number): number {
    if (!curToken) throw new Error("Missing operator");

    const prec = getPrecedence(curToken);

    switch (curToken.kind) {
        case "plus": {
            const right = parseExpr(prec);
            return left + right;
        }

        case "minus": {
            const right = parseExpr(prec);
            return left - right;
        }

        case "asterisk": {
            const right = parseExpr(prec);
            return left * right;
        }

        case "slash": {
            const right = parseExpr(prec);
            return left / right;
        }

        default:
            throw new Error(`Invalid infix operator: ${curToken.kind}`);
    }
}

function nextToken(): void {
    curToken = tokens.pop();
    peekToken = tokens.at(-1);
}

function getPrecedence(token: Token): number {
    switch (token.kind) {
        case "plus":
        case "minus":
            return 2;

        case "asterisk":
        case "slash":
            return 3;

        default:
            return 0;
    }
}
